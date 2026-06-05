import { Clock, MapPin, MessageCircle, ParkingCircle, ShoppingBag } from 'lucide-react'
import { contactInfo } from '../../data/contactInfo'
import { ctaLinks } from '../../data/ctaLinks'

const cards = [
  { icon: MapPin, title: 'Alamat Resto', value: contactInfo.address },
  { icon: Clock, title: 'Jam Operasional', value: contactInfo.openingHours },
  { icon: MessageCircle, title: 'Customer Service', value: contactInfo.displayPhone, href: ctaLinks.customerService },
  { icon: ParkingCircle, title: 'Parkir', value: contactInfo.parkingInfo },
  { icon: ShoppingBag, title: 'GoFood', value: 'Pesan online lewat GoFood', href: ctaLinks.gofood },
  { icon: ShoppingBag, title: 'GrabFood', value: 'Pesan online lewat GrabFood', href: ctaLinks.grabfood },
]

function ContactCard() {
  return (
    <div className="contact-card-grid">
      {cards.map((card) => (
        <article className="contact-card" key={card.title}>
          <div className="contact-card-icon">
            <card.icon aria-hidden="true" />
          </div>
          <div>
            <h2>{card.title}</h2>
            {card.href ? (
              <a href={card.href} target="_blank" rel="noreferrer">
                {card.value}
              </a>
            ) : (
              <p>{card.value}</p>
            )}
          </div>
        </article>
      ))}
    </div>
  )
}

export default ContactCard
