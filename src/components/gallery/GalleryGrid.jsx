function GalleryGrid({ items, onOpen }) {
  return (
    <div className="gallery-grid">
      {items.map((item) => (
        <button
          className={`gallery-card gallery-grid-card ${item.featured ? 'gallery-card-wide' : ''}`}
          key={item.id}
          type="button"
          onClick={() => onOpen(item)}
        >
          <img src={item.image} alt={item.alt} loading="lazy" />
          <div className="gallery-overlay">
            <span>{item.category}</span>
            <h3>{item.title}</h3>
          </div>
        </button>
      ))}
    </div>
  )
}

export default GalleryGrid
