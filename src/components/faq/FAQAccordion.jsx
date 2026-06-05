import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

function FAQAccordion({ items }) {
  const [openId, setOpenId] = useState(items[0]?.id)

  return (
    <div className="faq-accordion">
      {items.map((item) => {
        const isOpen = openId === item.id
        const panelId = `faq-panel-${item.id}`

        return (
          <article className="faq-item" key={item.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenId(isOpen ? null : item.id)}
            >
              <span>{item.question}</span>
              <ChevronDown aria-hidden="true" className={isOpen ? 'rotated' : ''} />
            </button>
            <div id={panelId} className={`faq-answer ${isOpen ? 'faq-answer-open' : ''}`}>
              <p>{item.answer}</p>
            </div>
          </article>
        )
      })}
    </div>
  )
}

export default FAQAccordion
