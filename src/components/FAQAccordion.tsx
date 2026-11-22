import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import type { Faq } from '../data/products'

interface FAQAccordionProps {
  items: Faq[]
  idPrefix?: string
}

export function FAQAccordion({ items, idPrefix = 'faq' }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="divide-y divide-black/5 overflow-hidden rounded-3xl border border-black/5 bg-white">
      {items.map((item, index) => {
        const open = openIndex === index
        const buttonId = `${idPrefix}-button-${index}`
        const panelId = `${idPrefix}-panel-${index}`
        return (
          <div key={item.q}>
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? null : index)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-pq-cream/70 sm:px-6"
              >
                <span className="text-sm font-extrabold sm:text-base">{item.q}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-pq-slate transition-transform duration-300 ${open ? 'rotate-180 text-pq-teal' : ''}`}
                  aria-hidden
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!open}
              className="px-5 pb-5 sm:px-6"
            >
              <p className="text-sm leading-relaxed text-pq-slate sm:text-[0.95rem]">{item.a}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
