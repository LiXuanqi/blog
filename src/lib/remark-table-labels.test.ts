import { describe, expect, it } from "vitest";
import { serialize } from "next-mdx-remote/serialize";
import remarkGfm from "remark-gfm";
import { remarkTableLabels } from "./remark-table-labels";

async function compileTable(source: string) {
  const result = await serialize(source, {
    mdxOptions: { remarkPlugins: [remarkGfm, remarkTableLabels] },
  });
  return result.compiledSource;
}

describe("mobile table labels", () => {
  it("uses descriptive first cells as titles and labels the remaining fields", async () => {
    const compiled = await compileTable(
      "| Tool | **What** I liked | 使用 `mise` |\n| --- | --- | --- |\n| [Bare Git repo](https://example.com) | This is a long explanation of the advantages of using this tool. | C |\n| 中文工具 | E | F |",
    );
    expect(compiled.match(/"data-label": "What I liked"/g)).toHaveLength(2);
    expect(compiled.match(/"data-label": "使用 mise"/g)).toHaveLength(2);
    expect(compiled).not.toContain('"data-label": "Tool"');
  });

  it("keeps the first label when the column contains numeric values", async () => {
    const compiled = await compileTable(
      "| Decimal | Description |\n| --- | --- |\n| 65 | A long explanation of the different ways to represent this value. |",
    );
    expect(compiled).toContain('"data-label": "Decimal"');
  });

  it("keeps numbers and complexity data in compact columns", async () => {
    const compiled = await compileTable(
      "| Decimal | Binary | Cost |\n| --- | --- | --- |\n| 65 | 01000001 | O(n log n) |",
    );
    expect(compiled).not.toContain("data-label");
  });

  it("detects long Chinese descriptions", async () => {
    const compiled = await compileTable(
      `| 方法 | 说明 |\n| --- | --- |\n| A | ${"中文".repeat(16)} |`,
    );
    expect(compiled).toContain('"data-label": "说明"');
  });

  it("keeps a table with missing column labels in its original layout", async () => {
    const compiled = await compileTable(
      "| Tool | |\n| --- | --- |\n| A | A long explanation that would otherwise use the stacked comparison layout. |",
    );
    expect(compiled).not.toContain("data-label");
  });
});
