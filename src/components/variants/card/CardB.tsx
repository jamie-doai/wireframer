import { Link } from 'react-router-dom'
import { ProtoImage } from '../../ui/ProtoImage'

export const meta = {
  category: 'card',
  label: 'Horizontal, image left, content right',
}

type CardBProps = {
  title: string
  description: string
  image?: { seed: string; width: number; height: number }
  cta?: { label: string; href: string }
}

export function CardB({ title, description, image, cta }: CardBProps) {
  return (
    <div className="flex border border-gray-400 bg-white">
      {image && <ProtoImage seed={image.seed} width={image.width} height={image.height} />}
      <div className="p-6">
        <h3 className="font-medium text-gray-800">{title}</h3>
        <p className="mt-2 text-sm text-gray-800">{description}</p>
        {cta && (
          <Link to={cta.href} className="mt-4 inline-block text-sm text-gray-800 underline">
            {cta.label}
          </Link>
        )}
      </div>
    </div>
  )
}

export default CardB
