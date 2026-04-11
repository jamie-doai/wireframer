import type { TableColumn } from '../../ui/types'

type TableCProps<T> = {
  columns: TableColumn<T>[]
  rows: T[]
}

export function TableC<T extends Record<string, any>>({ columns, rows }: TableCProps<T>) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {rows.map((row, idx) => (
        <div key={idx} className="border border-gray-400 bg-white p-4">
          {columns.map((col) => (
            <div key={String(col.key)} className="mb-3 last:mb-0">
              <p className="text-xs font-medium text-gray-600">{col.label}</p>
              <p className="mt-1 text-sm text-gray-800">{String(row[col.key])}</p>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

export const meta = {
  category: 'table',
  label: 'Card grid layout for table data',
}

export default TableC
