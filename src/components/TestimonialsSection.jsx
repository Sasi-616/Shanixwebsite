import { useState } from 'react';
import { TESTIMONIALS } from '../data/shanixData';
import { ArrowLeftIcon, ArrowRightIcon } from './Icons';

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = TESTIMONIALS.length;

  const goTo = (index) => setActiveIndex((index + total) % total);

  return (
    <section
      id="testimonials"
      className="mx-auto max-w-(--container-page) px-5 py-16 md:px-10 lg:pt-[6.25rem] lg:pb-24 xl:px-20"
      aria-roledescription="carousel"
      aria-label="Client Feedback That Reflects Our Execution"
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') goTo(activeIndex - 1);
        if (e.key === 'ArrowRight') goTo(activeIndex + 1);
      }}
    >
      <div className="mb-10" data-reveal>
        <h2 className="heading mb-0 text-[clamp(2rem,1.4rem+1.8vw,2.75rem)]">
          Client Feedback That Reflects Our Execution.
        </h2>
      </div>

      <div className="grid" aria-live="polite">
        {TESTIMONIALS.map((item, idx) => {
          const isHidden = idx !== activeIndex;
          return (
            <figure
              key={item.name}
              className="col-start-1 row-start-1 mb-0 transition-opacity duration-500 data-hidden:pointer-events-none data-hidden:opacity-0"
              {...(isHidden ? { 'data-hidden': '', 'aria-hidden': 'true' } : {})}
              aria-roledescription="slide"
              aria-label={`${idx + 1} of ${total}`}
            >
              <blockquote className="mb-0 text-[clamp(1.5rem,1rem+1.65vw,2.5rem)] leading-[1.45] font-medium tracking-[-0.06em]">
                {item.quote}
              </blockquote>
              <figcaption className="mt-10 flex items-center gap-6 lg:mt-[3.25rem]">
                {item.img ? (
                  <img
                    src={item.img}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                    width="140"
                    height="140"
                    className="size-[4.375rem] rounded-full bg-white p-2 object-contain border border-subtle"
                  />
                ) : (
                  <span className="grid size-[4.375rem] shrink-0 place-items-center rounded-full bg-ink text-lg font-semibold text-primary">
                    {item.initials}
                  </span>
                )}
                <span>
                  <span className="block text-lg font-semibold tracking-[-0.02em]">{item.name}</span>
                  <span className="mt-1.5 block text-base text-subtle">{item.role}</span>
                </span>
              </figcaption>
            </figure>
          );
        })}
      </div>

      <div className="mt-8 flex items-center justify-center gap-8 sm:-mt-[3.875rem] sm:justify-end sm:ps-80 lg:gap-[3.25rem]">
        <button
          type="button"
          className="btn btn-arrow btn-outline-neutral"
          aria-label="Previous testimonial"
          onClick={() => goTo(activeIndex - 1)}
        >
          <ArrowLeftIcon />
        </button>
        <p className="mb-0 text-base text-subtle tabular-nums">
          <span className="text-default underline underline-offset-4">
            {String(activeIndex + 1).padStart(2, '0')}
          </span>
          /{String(total).padStart(2, '0')}
        </p>
        <button
          type="button"
          className="btn btn-arrow btn-neutral"
          aria-label="Next testimonial"
          onClick={() => goTo(activeIndex + 1)}
        >
          <ArrowRightIcon />
        </button>
      </div>
    </section>
  );
}
