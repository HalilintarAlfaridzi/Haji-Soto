import { ShoppingBag } from 'lucide-react'
import Badge from '../common/Badge'
import Button from '../common/Button'
import { ctaLinks } from '../../data/ctaLinks'
import { formatPrice } from '../../utils/formatPrice'

function MenuCard({ item }) {
  return (
    <article className="menu-card">
      <div className="menu-card-image">
        <img src={item.image} alt={`${item.name} Haji Soto`} loading="lazy" />
      </div>
      <div className="menu-card-body">
        <div className="menu-card-meta">
          <Badge tone="gold">{item.label}</Badge>
          <span>{item.category}</span>
        </div>
        <h3>{item.name}</h3>
        <p>{item.description}</p>
        <div className="menu-card-footer">
          <strong>{formatPrice(item.price)}</strong>
          <div className="menu-order-actions">
            <Button href={ctaLinks.gofood} size="sm" variant="accent" icon={ShoppingBag}>
              GoFood
            </Button>
            <Button href={ctaLinks.grabfood} size="sm" variant="outline" icon={ShoppingBag}>
              GrabFood
            </Button>
          </div>
        </div>
      </div>
    </article>
  )
}

export default MenuCard
