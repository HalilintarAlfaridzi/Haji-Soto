import { contactInfo } from './contactInfo'

const defaultMessage = encodeURIComponent(
  'Halo Haji Soto, saya mau bertanya dengan Customer Service.',
)

export const ctaLinks = {
  customerService: `https://wa.me/${contactInfo.phone}?text=${defaultMessage}`,
  gofood: '#gofood',
  grabfood: '#grabfood',
  maps: contactInfo.mapDirectionUrl,
}
