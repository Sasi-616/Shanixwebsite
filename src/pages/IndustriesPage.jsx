import { INDUSTRIES } from '../data/shanixData';
import CtaBanner from '../components/CtaBanner';

export default function IndustriesPage() {
  return (
    <main>
      <section className="mx-auto max-w-(--container-page) px-5 pt-10 pb-16 md:px-10 xl:px-20">
        <div className="max-w-[46rem]" data-reveal>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary-darker">Industries We Serve</p>
          <h1 className="display mb-0 text-[clamp(2.5rem,1rem+4vw,4.25rem)] leading-[1.06]">
            Deep Expertise Across Multiple Sectors.
          </h1>
          <p className="mt-5 mb-0 text-base leading-[1.8] text-subtle">
            Every sector has distinct audiences, compliance needs, and buyer journeys. We tailor our strategy, creatives, and technology to each industry.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((ind) => (
            <div key={ind.num} className="flex flex-col rounded-3xl bg-white p-8" data-reveal>
              <span className="text-sm font-semibold text-primary-darker">{ind.num}</span>
              <h2 className="heading mt-3 mb-0 text-[1.5rem]">{ind.title}</h2>
              <p className="mt-2 mb-0 text-sm font-semibold text-default">{ind.clients}</p>
              <p className="mt-3 mb-0 text-base leading-[1.7] text-subtle">{ind.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <CtaBanner />
    </main>
  );
}
