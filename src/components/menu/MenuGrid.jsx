import MenuCard from './MenuCard'

function MenuGrid({ items }) {
  return (
    <div className="menu-grid">
      {items.map((item) => (
        <MenuCard key={item.id} item={item} />
      ))}
    </div>
  )
}

export default MenuGrid
