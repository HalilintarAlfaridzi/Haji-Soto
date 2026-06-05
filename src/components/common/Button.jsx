import { Link } from 'react-router-dom'

function isExternalHref(href = '') {
  return href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:')
}

function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  className = '',
  ...props
}) {
  const classNames = `btn btn-${variant} btn-${size} ${className}`.trim()
  const content = (
    <>
      {Icon ? <Icon aria-hidden="true" size={18} strokeWidth={2.2} /> : null}
      <span>{children}</span>
    </>
  )

  if (to) {
    return (
      <Link className={classNames} to={to} {...props}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a
        className={classNames}
        href={href}
        target={isExternalHref(href) ? '_blank' : undefined}
        rel={isExternalHref(href) ? 'noreferrer' : undefined}
        {...props}
      >
        {content}
      </a>
    )
  }

  return (
    <button className={classNames} type="button" {...props}>
      {content}
    </button>
  )
}

export default Button
