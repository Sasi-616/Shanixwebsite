import { Link } from 'react-router-dom';
import { SERVICES } from '../data/shanixData';
import { ArrowRightIcon } from '../components/Icons';
import CtaBanner from '../components/CtaBanner';

const DOT_COLORS = ['bg-info', 'bg-danger', 'bg-secondary'];

export default function ServicesPage() {
  return (
    <main>
      <section className="mx-auto max-w-(--container-page) px-5 pt-10 pb-16 md:px-10 xl:px-20">
        <div className="max-w-[46rem]" data-reveal>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary-darker">What We Offer</p>
          <h1 className="display mb-0 text-[clamp(2.5rem,1rem+4vw,4.25rem)] leading-[1.06]">
            17+ Services. One Agency. Zero Outsourcing.
          </h1>
          <p className="mt-5 mb-0 text-base leading-[1.8] text-subtle">
            Explore our complete suite of digital marketing, creative production, web &amp; app development, data analytics, cloud, edutech, and MSME registration services.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((svc, idx) => (
            <article key={svc.slug} className="group/post relative flex flex-col rounded-3xl bg-white p-6 sm:p-8" data-reveal>
              <div className="flex items-center justify-between">
                <span className={`size-3.5 rounded-full ${DOT_COLORS[idx % 3]}`} aria-hidden="true" />
                <span className="text-sm font-medium text-subtle">{String(idx + 1).padStart(2, '0')}</span>
              </div>
              <h2 className="heading mt-4 mb-0 text-[1.5rem] leading-[1.35]">
                <Link to={`/services/${svc.slug}`} className="text-default no-underline after:absolute after:inset-0 hover:text-default">
                  {svc.name}
                </Link>
              </h2>
              <div className="mt-auto flex items-end justify-between gap-4 pt-6">
                <p className="mb-0 text-sm leading-[1.6] text-subtle">{svc.desc}</p>
                <span className="btn btn-arrow pointer-events-none shrink-0 btn-outline-neutral group-hover/post:bg-ink group-hover/post:text-white" aria-hidden="true">
                  <ArrowRightIcon />
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBanner />
    </main>
  );
}
