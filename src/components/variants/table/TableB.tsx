import type { TableColumn } from '../../ui/types'

type TableBProps<T> = {
  columns: TableColumn<T>[]
  rows: T[]
}

export function TableB<T extends Record<string, any>>({ columns, rows }: TableBProps<T>) {
  return (
    <table className="w-full">
      <thead>
        <tr className="border-b border-gray-400">
          {columns.map((col) => (
            <th key={String(col.key)} className="px-4 py-3 text-left text-xs font-medium text-gray-600">
              {col.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, idx) => (
          <tr key={idx} className="border-b border-gray-400 hover:bg-gray-100">
            {columns.map((col) => (
              <td key={String(col.key)} className="px-4 py-3 text-sm text-gray-800">
                {String(row[col.key])}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export const meta = {
  category: 'table',
  label: 'Minimal table, no borders',
}

export default TableB
