import Image from "next/image";
import { useRef, useState, type Dispatch, type SetStateAction } from "react";
import { CheckIcon, SearchIcon } from "@/components/ui/Icons";

export type CatalogueOption = {
  slug: string;
  name: string;
  number: string;
  fitment: string;
  category: string;
  image?: string;
};

export type QuoteLine = {
  key: string;
  slug: string;
  description: string;
  quantity: string;
};

export function QuoteItems({ items, setItems, catalogue, error }: {
  items: QuoteLine[];
  setItems: Dispatch<SetStateAction<QuoteLine[]>>;
  catalogue: CatalogueOption[];
  error?: string;
}) {
  const [search, setSearch] = useState("");
  const [browsing, setBrowsing] = useState(items.length === 0);
  const nextId = useRef(0);
  const searchInput = useRef<HTMLInputElement>(null);
  const tokens = search.trim().toLowerCase().split(/\s+/);
  const matches = catalogue.filter(part => {
    const text = [part.name, part.number, part.fitment, part.category].join(" ").toLowerCase();
    return tokens.every(word => text.includes(word));
  });

  function addPart(slug = "") {
    const key = slug || `custom-${++nextId.current}`;
    setItems(current => [...current, { key, slug, description: "", quantity: "1" }]);
    setBrowsing(false);
    setSearch("");
    searchInput.current?.setCustomValidity("");
    requestAnimationFrame(() => document.getElementById(`line-${key}-${slug ? "qty" : "description"}`)?.focus());
  }

  function editPart(key: string, patch: Partial<Pick<QuoteLine, "quantity" | "description">>) {
    setItems(current => current.map(line => line.key === key ? { ...line, ...patch } : line));
  }

  return (
    <section id="quote-items" tabIndex={-1} aria-labelledby="parts-heading" className="card-surface overflow-hidden">
      <div className="flex items-center justify-between gap-4 bg-navy px-5 py-4 text-white sm:px-7">
        <h2 id="parts-heading" className="display heading-subsection">Parts to quote</h2>
        <span aria-live="polite" className="shrink-0 text-sm text-on-dark">{items.length} selected</span>
      </div>
      <div className="p-5 sm:p-7">
        {items.length > 0 && (
          <ul aria-label="Selected parts" className="mb-5 divide-y divide-line border-b border-line">
            {items.map((line, index) => {
              const part = catalogue.find(option => option.slug === line.slug);
              const title = part?.name ?? "Custom part";
              return (
                <li key={line.key} className="pb-4 pt-4 first:pt-0">
                  <div className="flex items-start gap-3">
                    {part?.image && <Image src={part.image} alt="" height={56} width={56} className="h-14 w-14 shrink-0 rounded-lg bg-cream object-contain" />}
                    <div className="min-w-0 flex-1">
                      <p className="font-bold leading-snug">{title}</p>
                      {part && <p className="mt-1 break-words text-sm text-muted">{[part.fitment, part.number].filter(Boolean).join(" · ")}</p>}
                    </div>
                    <button type="button" aria-label={`Remove ${title}, item ${index + 1}`} className="min-h-8 text-sm font-semibold text-muted underline hover:text-navy"
                      onClick={() => { setItems(current => current.filter(item => item.key !== line.key)); if (items.length === 1) setBrowsing(true); }}>
                      Remove
                    </button>
                  </div>
                  {!part && (
                    <label className="mt-3 block text-sm font-semibold" htmlFor={`line-${line.key}-description`}>
                      Describe the custom part
                      <textarea id={`line-${line.key}-description`} required maxLength={500} rows={2}
                        placeholder="Part name or number, dimensions and any changes you need"
                        value={line.description} onChange={event => editPart(line.key, { description: event.target.value })}
                        className="form-control mt-1.5 w-full resize-y py-2 font-normal" />
                    </label>
                  )}
                  <label className="mt-3 flex items-center gap-3 text-sm font-semibold" htmlFor={`line-${line.key}-qty`}>
                    Quantity<span className="sr-only"> for {title}</span>
                    <input id={`line-${line.key}-qty`} required maxLength={40} value={line.quantity}
                      onChange={event => editPart(line.key, { quantity: event.target.value })} placeholder="e.g. 2 sets"
                      className="form-control h-11 w-28 font-normal" />
                  </label>
                </li>
              );
            })}
          </ul>
        )}
        <div className="flex flex-wrap items-center gap-2">
          {browsing ? (
            <label htmlFor="quote-search" className="mr-auto font-bold">Search the catalogue</label>
          ) : (
            <button type="button" aria-controls="quote-picker" onClick={() => {
              setBrowsing(true);
              requestAnimationFrame(() => document.getElementById("quote-search")?.focus());
            }} className="rounded-full bg-navy px-4 py-2.5 text-sm font-semibold text-white">
              Add from catalogue
            </button>
          )}
          <button type="button" onClick={() => addPart()} disabled={items.length >= 50}
            className="rounded-full border border-control px-4 py-2.5 text-sm font-semibold hover:bg-cream disabled:opacity-50">
            + Custom part
          </button>
        </div>
        {items.length >= 50 && <p className="mt-3 text-sm text-muted">You can include up to 50 parts per quote.</p>}
        <div id="quote-picker" hidden={!browsing} className="mt-3">
          <div className="relative">
            <SearchIcon size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input ref={searchInput} id="quote-search" type="search"
              placeholder="Part name, number or machine" value={search}
              onChange={event => {
                setSearch(event.target.value);
                event.target.setCustomValidity(event.target.value.trim() ? "Select a matching part or clear this search." : "");
              }}
              onKeyDown={event => { if (event.key === "Enter") event.preventDefault(); }}
              className="form-control h-12 w-full pl-10" />
          </div>
          {matches.length ? (
            <ul aria-label="Matching catalogue parts" className="mt-2 max-h-56 overflow-y-auto overscroll-contain rounded-lg border border-line divide-y divide-line">
              {matches.map(part => {
                const selected = items.some(line => line.slug === part.slug);
                return (
                  <li key={part.slug}>
                    <button type="button" disabled={selected || items.length >= 50} onClick={() => addPart(part.slug)}
                      className="flex w-full items-center gap-3 p-3 text-left hover:bg-cream focus-visible:bg-cream disabled:text-muted">
                      {part.image && <Image src={part.image} alt="" width={48} height={48} className="h-12 w-12 shrink-0 rounded bg-cream object-contain" />}
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-bold">{part.name}</span>
                        <span className="mt-0.5 block text-xs leading-relaxed text-muted">{[part.fitment, part.number].filter(Boolean).join(" · ")}</span>
                      </span>
                      {selected ? <><CheckIcon /><span className="sr-only">Selected</span></> :
                        <span aria-hidden="true" className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-cream font-bold text-accent-dark">+</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : <p role="status" className="mt-3 text-sm text-muted">No matching parts. Try another search or add a custom part.</p>}
        </div>
        {error && <p role="alert" className="mt-3 text-sm text-error">{error}</p>}
      </div>
    </section>
  );
}
