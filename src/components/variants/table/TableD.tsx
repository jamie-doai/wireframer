import type { TableColumn } from '../../ui/types'

type RowAction<T> = {
  label: string
  onClick: (row: T) => void
}

type TableDProps<T> = {
  columns: TableColumn<T>[]
  rows: T[]
  actions?: RowAction<T>[]
}

export function TableD<T extends Record<string, unknown>>({
  columns,
  rows,
  actions = [],
}: TableDProps<T>) {
  return (
    <table className="w-full border-collapse border border-gray-400">
      <thead>
        <tr className="bg-gray-100">
          {columns.map((col) => (
            <th
              key={String(col.key)}
              className="border border-gray-400 px-4 py-2 text-left text-sm font-medium text-gray-800"
            >
              {col.label}
            </th>
          ))}
          {actions.length > 0 && (
            <th className="border border-gray-400 px-4 py-2 text-right text-sm font-medium text-gray-800">
              Actions
            </th>
          )}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, idx) => (
          <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-100'}>
            {columns.map((col) => (
              <td
                key={String(col.key)}
                className="border border-gray-400 px-4 py-2 text-sm text-gray-800"
              >
                {String(row[col.key])}
              </td>
            ))}
            {actions.length > 0 && (
              <td className="border border-gray-400 px-4 py-2 text-right">
                <div className="flex justify-end gap-2">
                  {actions.map((action) => (
                    <button
                      key={action.label}
                      onClick={() => action.onClick(row)}
                      className="border border-gray-400 bg-white px-2 py-1 text-xs text-gray-800 hover:bg-gray-100"
                    >
                      {action.label}
                    </button>
                  ))}
                </div>
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export const meta = {
  category: 'table',
  label: 'Table with inline row actions',
}

export default TableD
