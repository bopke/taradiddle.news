/**
 * Page numbers to show in the public pager: the first and last page, plus the
 * current page and its neighbours, with "gap" where pages are skipped. Keeps
 * the pager a fixed width however many pages the feed has.
 */
export function pagerItems(page: number, pageCount: number, siblings = 1): (number | "gap")[] {
  const keep = new Set([1, pageCount]);
  for (let p = page - siblings; p <= page + siblings; p++) {
    if (p >= 1 && p <= pageCount) keep.add(p);
  }
  const pages = [...keep].sort((a, b) => a - b);
  const items: (number | "gap")[] = [];
  for (const p of pages) {
    const prev = items[items.length - 1];
    if (typeof prev === "number" && p - prev === 2) items.push(prev + 1);
    else if (typeof prev === "number" && p - prev > 2) items.push("gap");
    items.push(p);
  }
  return items;
}
