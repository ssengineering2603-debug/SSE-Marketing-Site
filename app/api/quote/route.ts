import { NextResponse } from "next/server";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { site } from "@/lib/site";
import { validateQuote } from "@/lib/validation";

export const runtime = "nodejs";

/** Largest body the form can legitimately send (all fields at max length). */
const MAX_BODY_BYTES = 128 * 1024;
/** Quote requests allowed per visitor in each window. */
const RATE_LIMIT = 10;
const RATE_WINDOW_MS = 10 * 60 * 1000;

/** Only accept posts made from this site's own pages. */
function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return request.headers.get("sec-fetch-site") !== "cross-site";
  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }

  if (!request.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json({ error: "Invalid request." }, { status: 415 });
  }

  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (declaredLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Request too large." }, { status: 413 });
  }

  const limit = rateLimit(`quote:${clientIp(request)}`, RATE_LIMIT, RATE_WINDOW_MS);
  if (!limit.ok) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a few minutes, or call or WhatsApp us." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  let payload: unknown;

  try {
    const body = await request.text();
    if (body.length > MAX_BODY_BYTES) {
      return NextResponse.json({ error: "Request too large." }, { status: 413 });
    }
    payload = JSON.parse(body);
  } catch {
    return NextResponse.json(
      { error: "Invalid request." },
      { status: 400 },
    );
  }

  const result = validateQuote(payload);

  if (!result.ok) {
    return NextResponse.json(
      {
        errors: result.errors,
        error: "Check the highlighted fields and try again.",
      },
      { status: 422 },
    );
  }

  const { website, items = [], ...fields } = result.data;

  if (website) {
    return NextResponse.json({ ok: true });
  }

  const quotePage = `${site.url}/quote`;
  const subject = items[0]?.name || fields.partNumber || fields.product || fields.machine || "General enquiry";
  const submission = {
    ...fields,
    ...Object.fromEntries(items.map((item, index) => [
      `Item ${index + 1}`, [item.name, item.details, `Quantity: ${item.quantity}`].filter(Boolean).join(" — "),
    ])),
    _subject: `Quote request — ${subject.replace(/[\r\n]+/g, " ")}`,
    _template: "table",
    _url: quotePage,
  };

  const publicFormId = process.env.QUOTE_PUBLIC_FORM_ID?.trim();
  if (publicFormId && request.headers.get("X-Quote-Delivery") === "browser") {
    return NextResponse.json({
      action: `https://formsubmit.co/${encodeURIComponent(publicFormId)}`,
      fields: submission,
    }, { headers: { "Cache-Control": "no-store" } });
  }

  const recipient = process.env.QUOTE_TO_EMAIL?.trim();
  if (!recipient) {
    return NextResponse.json(
      { error: "Email is not configured. Please call or WhatsApp us to send the request." },
      { status: 503 },
    );
  }

  try {
    const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(recipient)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: new URL(quotePage).origin,
        Referer: quotePage,
      },
      body: JSON.stringify(submission),
      signal: AbortSignal.timeout(15000),
    });
    // FormSubmit can return JSON with a text/html content type.
    const receipt = await response.json().catch(() => null);
    if (response.ok && (receipt?.success === true || receipt?.success === "true")) {
      return NextResponse.json({ ok: true });
    }
    if (response.ok && typeof receipt?.message === "string" && /needs activation/i.test(receipt.message)) {
      console.warn("FormSubmit recipient activation pending");
      return NextResponse.json(
        { error: "Email delivery is awaiting activation. For a quote now, please call or WhatsApp us." },
        { status: 503 },
      );
    }
    console.error("FormSubmit rejected the quote request", {
      status: response.status,
      contentType: response.headers.get("content-type"),
      challenge: response.headers.get("cf-mitigated"),
      hasReceipt: receipt !== null,
    });
  } catch (error) {
    const cause = error instanceof Error ? error.cause : undefined;
    console.error("FormSubmit connection failed", {
      name: error instanceof Error ? error.name : "Unknown",
      code: cause && typeof cause === "object" && "code" in cause ? cause.code : undefined,
    });
  }

  return NextResponse.json(
    {
      error:
        "Could not send the request. Please call or WhatsApp us and we will respond directly.",
    },
    { status: 502 },
  );
}
