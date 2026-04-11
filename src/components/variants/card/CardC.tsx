export const meta = {
  category: 'card',
  label: 'Stat card, large value + label + optional delta',
}

type CardCProps = {
  value: string
  label: string
  delta?: string
}

export function CardC({ value, label, delta }: CardCProps) {
  return (
    <div className="border border-gray-400 bg-gray-100 p-6 text-center">
      <p className="text-3xl font-medium text-gray-800">{value}</p>
      <p className="mt-2 text-sm text-gray-800">{label}</p>
      {delta && <p className="mt-1 text-xs text-gray-800">{delta}</p>}
    </div>
  )
}

export default CardC
