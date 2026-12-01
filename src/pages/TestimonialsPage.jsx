import { TESTIMONIALS } from '../data/shanixData';
import TestimonialsSection from '../components/TestimonialsSection';
import CtaBanner from '../components/CtaBanner';

export default function TestimonialsPage() {
  return (
    <main>
      <TestimonialsSection />
      <section className="mx-auto max-w-(--container-page) px-5 pb-16 md:px-10 xl:px-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <article key={t.name} className="flex flex-col justify-between rounded-3xl bg-white p-8" data-reveal>
              <p className="text-base leading-[1.8] text-default mb-0">{t.quote}</p>
              <div className="mt-6 flex items-center gap-4">
                {t.img ? (
                  <img src={t.img} alt={t.name} className="size-14 rounded-full bg-default p-2 object-contain border border-subtle" />
                ) : (
                  <span className="grid size-14 shrink-0 place-items-center rounded-full bg-ink text-base font-semibold text-primary">
                    {t.initials}
                  </span>
                )}
                <div>
                  <h3 className="mb-0 text-base font-semibold">{t.name}</h3>
                  <p className="mb-0 text-sm text-subtle">{t.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBanner />
    </main>
  );
}
