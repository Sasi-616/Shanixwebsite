import PortfolioSection from '../components/PortfolioSection';
import CtaBanner from '../components/CtaBanner';

export default function PortfolioPage() {
  return (
    <main>
      <section className="mx-auto max-w-(--container-page) px-5 pt-10 pb-8 md:px-10 xl:px-20">
        <div className="max-w-[46rem]" data-reveal>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary-darker">Portfolio</p>
          <h1 className="display mb-0 text-[clamp(2.5rem,1rem+4vw,4.25rem)] leading-[1.06]">
            Our Work. Real Results.
          </h1>
          <p className="mt-5 mb-0 text-base leading-[1.8] text-subtle">
            Genuine projects delivered for institutions, startups, and growing enterprises across education, food &amp; hospitality, agri-tech, healthcare, technology, and international trade.
          </p>
        </div>
      </section>
      <PortfolioSection />
      <CtaBanner />
    </main>
  );
}
