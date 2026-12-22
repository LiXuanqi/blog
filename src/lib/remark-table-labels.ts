interface MarkdownNode {
  type: string;
  value?: string;
  alt?: string;
  children?: MarkdownNode[];
  data?: { hProperties?: Record<string, unknown> };
}

function labelText(node: MarkdownNode): string {
  return node.value ?? node.alt ?? node.children?.map(labelText).join("") ?? "";
}

// Derive mobile labels from GFM headers without duplicating their links or IDs.
export function remarkTableLabels() {
  function visit(node: MarkdownNode) {
    if (node.type !== "table") {
      node.children?.forEach(visit);
      return;
    }
    const [header, ...rows] = node.children ?? [];
    const labels = header?.children?.map(labelText);
    if (!labels?.length || labels.some((label) => !label.trim())) return;

    // Preserve column comparisons for compact reference data. Count wide
    // characters twice so Chinese explanations stack at a similar width.
    const hasProse = rows.some((row) =>
      row.children?.some(
        (cell) =>
          labelText(cell).replace(
            /[\p{Script=Han}\p{Script=Hangul}\p{Script=Katakana}\p{Script=Hiragana}]/gu,
            "xx",
          ).length > 60,
      ),
    );
    if (!hasProse) return;

    // Short names already serve as row titles. Keep the label for values,
    // mixed columns and prose, where the column heading supplies context.
    const namedRows = rows.every((row) => {
      const first = row.children?.[0];
      const title = first && labelText(first).trim();
      return title && title.length <= 40 && /^\p{L}/u.test(title);
    });

    for (const row of rows) {
      row.children?.forEach((cell, index) => {
        if (!labels[index] || (index === 0 && namedRows)) return;
        cell.data ??= {};
        cell.data.hProperties ??= {};
        cell.data.hProperties["data-label"] = labels[index];
      });
    }
  }
  return visit;
}
