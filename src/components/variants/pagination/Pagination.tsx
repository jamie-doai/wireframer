import { Button } from '../../ui/Button'

type PaginationProps = {
  page: number
  total: number
  perPage: number
  onPageChange: (page: number) => void
}

export function Pagination({ page, total, perPage, onPageChange }: PaginationProps) {
  const totalPages = Math.ceil(total / perPage)

  return (
    <div className="flex items-center justify-center gap-2">
      <Button
        variant="secondary"
        size="sm"
        onClick={() => onPageChange(Math.max(1, page - 1))}
        disabled={page === 1}
      >
        Prev
      </Button>
      {Array.from({ length: totalPages }).map((_, i) => (
        <button
          key={i + 1}
          onClick={() => onPageChange(i + 1)}
          className={`h-8 w-8 border ${
            page === i + 1
              ? 'border-gray-400 bg-gray-900 text-white'
              : 'border-gray-400 bg-white text-gray-800 hover:bg-gray-100'
          }`}
        >
          {i + 1}
        </button>
      ))}
      <Button
        variant="secondary"
        size="sm"
        onClick={() => onPageChange(Math.min(totalPages, page + 1))}
        disabled={page === totalPages}
      >
        Next
      </Button>
    </div>
  )
}

export const meta = {
  category: 'pagination',
  label: 'Page navigation with prev/next',
}

export default Pagination
