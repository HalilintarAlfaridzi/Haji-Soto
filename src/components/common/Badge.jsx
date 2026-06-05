function Badge({ children, tone = 'light' }) {
  return <span className={`badge badge-${tone}`}>{children}</span>
}

export default Badge
