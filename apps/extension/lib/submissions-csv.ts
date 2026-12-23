import type { Submission } from "./submissions";

function csvCell(value: string) {
  // Spreadsheet apps can evaluate formulas even inside quoted fields.
  const safe = /^[\s\uFEFF]*[=+@\-＝＋＠－]|^[\t\r\n]/u.test(value) ? `'${value}` : value;
  return `"${safe.replaceAll('"', '""')}"`;
}

export async function exportSubmissions(records: Submission[]) {
  const header = ["Bid reference", "Bid ID", "Submitted at (UTC)", "Employee", "Organization"];
  const parts = ["\uFEFF", header.map(csvCell).join(","), "\r\n"];
  // Yield between batches so large histories don't monopolize the page's main thread.
  const batchSize = 500;
  for (let start = 0; start < records.length; start += batchSize) {
    if (start) await new Promise<void>((resolve) => window.setTimeout(resolve, 0));
    const rows = records
      .slice(start, start + batchSize)
      .map((record) =>
        [
          record.referenceNumber,
          record.bidId ?? "",
          new Date(record.submittedAt).toISOString(),
          record.name ?? "",
          record.organization ?? "",
        ]
          .map(csvCell)
          .join(","),
      );
    parts.push(rows.join("\r\n"), "\r\n");
  }
  const url = URL.createObjectURL(new Blob(parts, { type: "text/csv;charset=utf-8" }));
  try {
    const link = document.createElement("a");
    link.href = url;
    link.download = "tenderlayer-submissions.csv";
    link.click();
  } finally {
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}
