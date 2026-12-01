import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../data/shanixData';
import { ArrowRightIcon } from '../components/Icons';
import PortfolioSection from '../components/PortfolioSection';
import CtaBanner from '../components/CtaBanner';

const DOT_COLORS = ['bg-info', 'bg-danger', 'bg-secondary'];

const GRID_FILTERS = [
  { key: 'all', label: 'All Projects' },
  { key: 'education', label: 'Education & Tech' },
  { key: 'marketing', label: 'Marketing & Health' },
  { key: 'trade', label: 'Agri & Trade' },
];

export default function PortfolioPage() {
  const [gridFilter, setGridFilter] = useState('all');
  const filteredProjects = PROJECTS.filter((p) => gridFilter === 'all' || p.catKey === gridFilter);

  return (
    <main>
      {/* Hero + Summary Bento */}
      <section className="mx-auto max-w-(--container-page) px-5 pt-10 pb-12 md:px-10 xl:px-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_32rem] items-center" data-reveal>
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary-darker">
              Portfolio &amp; Case Studies
            </p>
            <h1 className="display mb-0 text-[clamp(2.5rem,1rem+4vw,4.25rem)] leading-[1.06]">
              Our Work. Real Results.
            </h1>
            <p className="mt-5 mb-0 max-w-[36rem] text-base leading-[1.8] text-subtle">
              Genuine work delivered in-house for universities, food brands, agri-tech innovators,
              healthcare specialists, and international trade enterprises across India.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link to="/contact" className="btn btn-neutral gap-3">
                Start Your Project <ArrowRightIcon />
              </Link>
              <Link to="/services" className="link-underline text-default">
                Explore 17+ Services
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="panel-dark flex flex-col justify-between rounded-3xl bg-[url(/images/bg-2.png)] p-6 sm:p-8 min-h-[12.5rem]">
              <p className="display mb-0 text-[3.5rem] leading-[0.9]">
                150<span className="text-primary">+</span>
              </p>
              <p className="mt-4 mb-0 text-sm text-white/75">
                Projects delivered across 30+ trusted clients
              </p>
            </div>
            <div className="flex flex-col justify-between rounded-3xl bg-white p-6 sm:p-8 min-h-[12.5rem]">
              <p className="display mb-0 text-[3.5rem] leading-[0.9]">08</p>
              <p className="mt-4 mb-0 text-sm text-subtle">
                Industries served with 100% in-house execution
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Signature MAC Dark Featured Carousel */}
      <PortfolioSection />

      {/* Complete Client Showcase Grid */}
      <section className="mx-auto max-w-(--container-page) px-5 py-16 md:px-10 xl:px-20">
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary-darker">
              Client Directory
            </p>
            <h2 className="heading mb-0 text-[clamp(2rem,1.4rem+1.8vw,2.75rem)]">
              Featured Clients &amp; Engagements
            </h2>
          </div>

          <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter client directory">
            {GRID_FILTERS.map((f) => {
              const active = gridFilter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setGridFilter(f.key)}
                  aria-pressed={active}
                  className={`btn btn-sm btn-outline-neutral px-5${active ? ' active' : ''}`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <article
              key={project.title}
              className="group/post relative flex flex-col rounded-3xl bg-white p-6 sm:p-8"
              data-reveal
            >
              <div className="flex items-center justify-between gap-3">
                <span className={`size-3.5 shrink-0 rounded-full ${DOT_COLORS[idx % 3]}`} aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-wider text-subtle text-end">
                  {project.catLabel}
                </span>
              </div>

              <div className="mt-6 flex h-32 items-center justify-center rounded-2xl bg-default p-5">
                <img
                  src={project.img}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className="max-h-20 w-auto object-contain transition-transform duration-500 group-hover/post:scale-105"
                />
              </div>

              <h3 className="heading mt-6 mb-0 text-[1.375rem] leading-[1.3]">
                <Link
                  to="/contact"
                  className="text-default no-underline after:absolute after:inset-0 hover:text-default"
                >
                  {project.title}
                </Link>
              </h3>

              <div className="mt-auto flex items-end justify-between gap-4 pt-5">
                <p className="mb-0 text-sm leading-[1.6] text-subtle">{project.desc}</p>
                <span
                  className="btn btn-arrow pointer-events-none shrink-0 btn-outline-neutral group-hover/post:bg-ink group-hover/post:text-white"
                  aria-hidden="true"
                >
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
