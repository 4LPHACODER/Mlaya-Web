import React from 'react'
import { homeFaq as faqItems } from '../../shared/data/faq'
import { Accordion } from '../../shared/components/ui/Accordion'
import { TextLink } from '../../shared/components/ui/TextLink'

export function FaqPreview() {
  return (
    <section aria-labelledby="faq-title" className="section-y bg-surface">
      <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <h2 id="faq-title" className="text-h2 text-forest-dark">
            Frequently asked questions.
          </h2>
          <p className="mt-4 text-muted">Answers drawn from the official user manual.</p>
          <TextLink to="/help/faq" arrow className="mt-[calc(1.5rem-9px)] -mb-[9px] py-[9px]">
            See all questions
          </TextLink>
        </div>
        <div className="lg:col-span-8">
          <Accordion
            defaultOpen={0}
            items={faqItems.map((f) => ({
              question: f.question,
              answer: (
                <>
                  <p>{f.answer}</p>
                  {f.link && (
                    <TextLink to={f.link.to} arrow className="mt-3 text-small">
                      {f.link.label}
                    </TextLink>
                  )}
                </>
              ),
            }))}
          />
        </div>
      </div>
    </section>
  )
}
