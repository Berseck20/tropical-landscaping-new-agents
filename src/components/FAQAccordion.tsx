import { useState } from 'react';
import type { FAQItem } from '../data/types';

interface FAQAccordionProps {
  items: FAQItem[];
}

export default function FAQAccordion({ items }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="flex flex-col gap-3" role="list">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const itemId = `faq-answer-${index}`;
        const buttonId = `faq-question-${index}`;

        return (
          <div
            key={index}
            className={`overflow-hidden rounded-xl border bg-surface transition-all duration-300 ${
              isOpen
                ? 'border-primary/20 shadow-md'
                : 'border-border hover:shadow-sm hover:border-border-dark/30'
            }`}
            role="listitem"
          >
            <button
              id={buttonId}
              onClick={() => toggleItem(index)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors duration-200 hover:bg-background/40 min-h-[44px]"
              aria-expanded={isOpen}
              aria-controls={itemId}
            >
              <span className="font-heading text-base font-semibold text-text-primary md:text-lg">
                {item.question}
              </span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`shrink-0 text-text-secondary transition-transform duration-300 ${
                  isOpen ? 'rotate-180 text-primary-light' : 'rotate-0'
                }`}
                aria-hidden="true"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
            {/* Grid-based smooth height animation — no max-h hack */}
            <div
              id={itemId}
              role="region"
              aria-labelledby={buttonId}
              className="grid transition-all duration-300 ease-in-out"
              style={{
                gridTemplateRows: isOpen ? '1fr' : '0fr',
              }}
            >
              <div className="overflow-hidden">
                <div className="px-6 pb-5 text-body-sm text-text-secondary leading-relaxed">
                  {item.answer}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
