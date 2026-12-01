import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS, TOOL_LOGOS } from '../data/shanixData';
import { ArrowRightIcon } from '../components/Icons';
import PortfolioSection from '../components/PortfolioSection';
import TestimonialsSection from '../components/TestimonialsSection';
import CtaBanner from '../components/CtaBanner';

const DOT_COLORS = ['bg-info', 'bg-danger', 'bg-secondary'];

const GRID_FILTERS = [
  { key: 'all', label: 'All Projects [9]' },
  { key: 'education', label: 'Education & Tech [4]' },
  { key: 'marketing', label: 'Marketing & Health [3]' },
  { key: 'trade', label: 'Agri & Trade [2]' },
];

export default function PortfolioPage() {
  const [gridFilter, setGridFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const filteredProjects = PROJECTS.filter((p) => gridFilter === 'all' || p.catKey === gridFilter);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const spotlight = PROJECTS[0];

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
              and international trade enterprises across India.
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

      {/* Featured Case Study Spotlight */}
      <section className="mx-auto max-w-(--container-page) px-5 pb-12 md:px-10 xl:px-20">
        <div
          className="grid gap-8 rounded-[2rem] bg-white p-8 sm:p-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] items-center"
          data-reveal
        >
          <div className="flex h-64 items-center justify-center rounded-3xl bg-default p-8">
            <img
              src={spotlight.img}
              alt={spotlight.title}
              className="max-h-40 w-auto object-contain"
            />
          </div>
          <div>
            <div className="flex items-center gap-3">
              <span className="size-3.5 rounded-full bg-primary" aria-hidden="true" />
              <span className="text-sm font-semibold uppercase tracking-wider text-primary-darker">
                Featured Case Study · {spotlight.catLabel}
              </span>
            </div>
            <h2 className="display mt-3 mb-0 text-[clamp(2rem,1rem+2.5vw,3rem)]">
              {spotlight.title}
            </h2>
            <p className="mt-4 mb-0 text-base leading-[1.8] text-subtle">{spotlight.desc}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {spotlight.scope.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-default px-4 py-1.5 text-xs font-semibold text-default"
                >
                  {item}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setSelectedProject(spotlight)}
                className="btn btn-neutral gap-3"
              >
                View Case Details <ArrowRightIcon />
              </button>
              <Link to="/contact" className="link-underline text-default">
                Start Similar Project
              </Link>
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
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="text-start text-default bg-transparent border-0 p-0 cursor-pointer after:absolute after:inset-0"
                >
                  {project.title}
                </button>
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

      <TestimonialsSection />
      <CtaBanner />

      {/* Interactive Case Study Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[1060] flex items-center justify-center bg-ink/65 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProject(null);
          }}
        >
          <div className="relative w-full max-w-2xl rounded-[2rem] bg-white p-6 sm:p-10 shadow-[0_2rem_4rem_rgb(1_2_5/0.35)] max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close case study"
              className="btn btn-circle btn-outline-neutral absolute top-5 right-5 size-10"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>

            <div className="flex items-center gap-4 pe-12">
              <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-default p-2.5">
                <img src={selectedProject.img} alt={selectedProject.title} className="max-h-11 w-auto object-contain" />
              </div>
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-primary-darker">
                  {selectedProject.catLabel}
                </p>
                <h3 id="case-modal-title" className="heading mb-0 text-2xl sm:text-3xl">
                  {selectedProject.title}
                </h3>
              </div>
            </div>

            <p className="mt-5 mb-0 text-base leading-[1.7] text-subtle">{selectedProject.desc}</p>

            <div className="mt-6 rounded-3xl bg-default p-6">
              <h4 className="heading mb-3 text-base font-semibold">Scope Delivered</h4>
              <ul className="mb-0 grid gap-2 sm:grid-cols-2 ps-0 list-none text-sm text-default">
                {selectedProject.scope.map((s) => (
                  <li key={s}>✓ {s}</li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h4 className="heading mb-3 text-base font-semibold">Tools &amp; Platforms Used</h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.tools.map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center gap-2 rounded-full bg-default px-4 py-2 text-sm font-semibold text-default"
                  >
                    {TOOL_LOGOS[t] && (
                      <img src={TOOL_LOGOS[t]} alt="" width="16" height="16" className="size-4 object-contain" />
                    )}
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                onClick={() => setSelectedProject(null)}
                className="btn btn-neutral gap-3"
              >
                Start a Similar Project <ArrowRightIcon />
              </Link>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="btn btn-outline-neutral px-6"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
