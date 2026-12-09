import React from 'react'

export function ChartDataTable({ title, columns, rows }: { title: string; columns: string[]; rows: (string | number)[][] }) {
  return (
    <details className="mt-2 text-small">
      <summary className="cursor-pointer font-semibold text-forest">Data table</summary>
      <div className="overflow-x-auto">
        <table className="mt-2 w-full text-left tabular-nums">
          <caption className="sr-only">{title}</caption>
          <thead><tr>{columns.map((column) => <th key={column} scope="col" className="p-1">{column}</th>)}</tr></thead>
          <tbody>{rows.map(([label, ...values]) => (
            <tr key={label} className="border-t border-stone">
              <th scope="row" className="p-1 font-medium">{label}</th>
              {values.map((value, index) => <td key={index} className="p-1">{value}</td>)}
            </tr>
          ))}</tbody>
        </table>
      </div>
    </details>
  )
}
