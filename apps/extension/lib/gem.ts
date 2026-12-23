export const verificationWindowMs = 30 * 60_000;

export function getGemPage(url: string) {
  const { origin, pathname } = new URL(url);
  if (origin !== "https://bidplus.gem.gov.in") return null;
  const match = /^\/bidding\/sellerbid\/(sellerVerify|biddetail)\/(\d+)\/?$/.exec(pathname);
  return match ? { view: match[1], bidId: match[2]! } : null;
}

export const gemReference = /^GEM\/\d{4}\/B\/\d+$/i;

function text(element: Element) {
  return element.textContent?.trim().replace(/\s+/g, " ") ?? "";
}

export function readReference(doc: Document) {
  for (const header of doc.querySelectorAll(".block_bid_no")) {
    const reference = /Bid Number:\s*(GEM\/\d{4}\/B\/\d+)\b/i.exec(text(header))?.[1];
    if (reference) return reference.toUpperCase();
  }
}

function readParticipationStatus(doc: Document, referenceNumber: string) {
  for (const table of doc.querySelectorAll("table")) {
    const headers = Array.from(table.querySelectorAll("thead th"), (cell) => text(cell).toLowerCase());
    const bid = headers.indexOf("bid number");
    const status = headers.indexOf("participation status");
    if (bid < 0 || status < 0) continue;

    for (const row of table.querySelectorAll("tbody tr")) {
      const cells = row.querySelectorAll(":scope > td");
      const reference = cells[bid];
      const value = cells[status];
      if (reference && value && text(reference).toUpperCase() === referenceNumber) {
        return text(value).toLowerCase();
      }
    }
  }
}

export function readConfirmation(doc: Document) {
  const panels = doc.querySelectorAll(".success-bid");
  if (!panels.length) return;
  const reference = readReference(doc);
  if (!reference) return;
  const status = readParticipationStatus(doc, reference);
  if (status !== undefined && status !== "participated") return;
  for (const panel of panels) {
    const lines = Array.from(panel.querySelectorAll(".bid-ref-dt h4"), text);
    const referenceNumber = lines
      .find((line) => /^Bid No:/i.test(line))
      ?.replace(/^Bid No:\s*/i, "")
      .toUpperCase();
    if (referenceNumber !== reference) continue;

    const heading = panel.querySelector("h2");
    const title = heading ? text(heading) : "";
    // A matching row can confirm a renamed heading, but never override an explicit rejection.
    if (/\b(not participated|withdrawn|failed|rejected|pending)\b/i.test(title)) continue;
    if (!/^Bid Participation Participated$/i.test(title) && status !== "participated") continue;

    const timestamp = lines.find((line) => /^Participated on:/i.test(line))?.replace(/^Participated on:\s*/i, "");
    if (!timestamp || !/^\d{4}-\d\d-\d\d \d\d:\d\d:\d\d$/.test(timestamp)) continue;
    // GeM displays local Indian time without an offset.
    return { referenceNumber, submittedAt: timestamp.replace(" ", "T") + "+05:30" };
  }
}
