import { ReactNode, useEffect, useRef } from "react";

interface ResponsiveTableProps {
  children: ReactNode;
  className?: string;
}

/**
 * A regular table on tablet and desktop; on phones each row becomes a card
 * (see .responsive-table in theme.css). Column headings are copied onto the
 * cells so every value keeps its label, and explicit roles keep the table
 * readable to assistive tech once the cells stop being display: table-cell.
 */
export function ResponsiveTable({ children, className = "text-sm" }: ResponsiveTableProps) {
  const ref = useRef<HTMLTableElement>(null);

  // Runs after every render because rows change with filters and pagination.
  useEffect(() => {
    const table = ref.current;
    if (!table) return;
    const headers = Array.from(table.tHead?.rows[0]?.cells ?? []);
    headers.forEach((th) => th.setAttribute("role", "columnheader"));
    for (const section of [table.tHead, ...Array.from(table.tBodies)]) {
      section?.setAttribute("role", "rowgroup");
    }
    for (const row of Array.from(table.rows)) {
      row.setAttribute("role", "row");
      if (row.parentElement === table.tHead) continue;
      let column = 0;
      for (const cell of Array.from(row.cells)) {
        cell.setAttribute("role", "cell");
        if (cell.colSpan === 1) {
          cell.dataset.label = headers[column]?.textContent ?? "";
        }
        column += cell.colSpan;
      }
    }
  });

  return (
    <div className="overflow-x-auto">
      <table ref={ref} role="table" className={`responsive-table w-full ${className}`}>
        {children}
      </table>
    </div>
  );
}
