import { useState } from 'react';
import { FAQS } from '../data/shanixData';

export default function FaqAccordion({ items = FAQS }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="accordion lg:mt-[1.125rem]" data-reveal>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q} className="accordion-item">
            <h3 className="accordion-header">
              <button
                type="button"
                className={`accordion-button${isOpen ? '' : ' collapsed'}`}
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              >
                {item.q}
              </button>
            </h3>
            {isOpen && (
              <div className="accordion-collapse">
                <div className="accordion-body">{item.a}</div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
