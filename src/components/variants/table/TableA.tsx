import type { TableColumn } from '../../ui/types'

type TableAProps<T> = {
  columns: TableColumn<T>[]
  rows: T[]
}

export function TableA<T extends Record<string, any>>({ columns, rows }: TableAProps<T>) {
  return (
    <table className="w-full border-collapse border border-gray-400">
      <thead>
        <tr className="bg-gray-100">
          {columns.map((col) => (
            <th key={String(col.key)} className="border border-gray-400 px-4 py-2 text-left text-sm font-medium text-gray-800">
              {col.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, idx) => (
          <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-100'}>
            {columns.map((col) => (
              <td key={String(col.key)} className="border border-gray-400 px-4 py-2 text-sm text-gray-800">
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
  label: 'Simple striped rows table',
}

export default TableA
