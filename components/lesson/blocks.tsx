import type { Block } from "@/content/types";
import { Figure } from "../figures";
import { Rich } from "../rich";
import { Callout } from "../ui";

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="flex flex-col gap-5 text-base leading-7 text-muted">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "p":
            return (
              <p key={i}>
                <Rich text={b.text} />
              </p>
            );
          case "h":
            return (
              <h3 key={i} className="mt-4 text-lg font-semibold text-fg">
                <Rich text={b.text} />
              </h3>
            );
          case "list": {
            const Tag = b.ordered ? "ol" : "ul";
            return (
              <Tag
                key={i}
                className={`flex flex-col gap-2 pl-5 ${b.ordered ? "list-decimal" : "list-disc"} marker:text-subtle`}
              >
                {b.items.map((item, j) => (
                  <li key={j} className="pl-1">
                    <Rich text={item} />
                  </li>
                ))}
              </Tag>
            );
          }
          case "callout":
            return (
              <Callout key={i} tone={b.tone} title={b.title}>
                <Rich text={b.text} />
              </Callout>
            );
          case "figure":
            return (
              <div key={i} className="my-2 text-fg">
                <Figure id={b.id} caption={b.caption} />
              </div>
            );
          case "table":
            return (
              <div key={i} className="overflow-x-auto rounded-xl border border-border">
                <table className="w-full text-left text-sm">
                  <thead className="bg-surface text-fg">
                    <tr>
                      {b.head.map((h) => (
                        <th key={h} scope="col" className="px-4 py-2.5 font-medium">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((row, r) => (
                      <tr key={r} className="border-t border-border">
                        {row.map((cell, c) => (
                          <td key={c} className={`px-4 py-2.5 ${c === 0 ? "text-fg" : ""}`}>
                            <Rich text={cell} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
        }
      })}
    </div>
  );
}
