function CategoryFilter({ categories, activeCategory, onChange }) {
  return (
    <div className="category-filter" role="tablist" aria-label="Filter kategori menu">
      {categories.map((category) => (
        <button
          key={category}
          className={activeCategory === category ? 'active' : ''}
          type="button"
          role="tab"
          aria-selected={activeCategory === category}
          onClick={() => onChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  )
}

export default CategoryFilter
