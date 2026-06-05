import { Link } from 'react-router-dom'

function Logo() {
  return (
    <Link className="logo" to="/" aria-label="Haji Soto Home">
      <span className="logo-mark">HS</span>
      <span className="logo-text">Haji Soto</span>
    </Link>
  )
}

export default Logo
