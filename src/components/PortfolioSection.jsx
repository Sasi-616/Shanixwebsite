import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../data/shanixData';

const FILTERS = [
  { key: 'all', label: 'All Work [10]' },
  { key: 'education', label: 'Education & Tech [4]' },
  { key: 'marketing', label: 'Marketing & Health [4]' },
  { key: 'trade', label: 'Agri & Trade [2]' },
];

export default function PortfolioSection() {
  const [filter, setFilter] = useState('all');
  const trackRef = useRef(null);
  const dragRef = useRef({ active: false, dragged: false, startX: 0, startScroll: 0 });

  const visibleProjects = PROJECTS.filter((p) => filter === 'all' || p.catKey === filter);

  const handleFilterChange = (key) => {
    setFilter(key);
    trackRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
  };

  const handlePointerMoveCard = (e) => {
    if (e.pointerType !== 'mouse') return;
    const link = e.currentTarget;
    const cursor = link.querySelector('[data-case-cursor]');
    if (!cursor) return;
    const rect = link.getBoundingClientRect();
    cursor.style.left = `${e.clientX - rect.left}px`;
    cursor.style.top = `${e.clientY - rect.top}px`;
  };

  const handlePointerLeaveCard = (e) => {
    const cursor = e.currentTarget.querySelector('[data-case-cursor]');
    cursor?.style.removeProperty('left');
    cursor?.style.removeProperty('top');
  };

  const handleTrackPointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || !trackRef.current) return;
    dragRef.current = {
      active: true,
      dragged: false,
      startX: e.clientX,
      startScroll: trackRef.current.scrollLeft,
    };

    const onMove = (moveEvent) => {
      if (!dragRef.current.active || !trackRef.current) return;
      const dx = moveEvent.clientX - dragRef.current.startX;
      if (Math.abs(dx) > 5 && !dragRef.current.dragged) {
        dragRef.current.dragged = true;
        trackRef.current.style.scrollSnapType = 'none';
        trackRef.current.style.cursor = 'grabbing';
      }
      if (dragRef.current.dragged) {
        trackRef.current.scrollLeft = dragRef.current.startScroll - dx;
      }
    };

    const onUp = () => {
      dragRef.current.active = false;
      if (trackRef.current) {
        trackRef.current.style.removeProperty('scroll-snap-type');
        trackRef.current.style.removeProperty('cursor');
      }
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp, { once: true });
  };

  return (
    <section id="work" className="px-2 py-2 sm:px-4 sm:py-4">
      <div className="panel-dark mx-auto max-w-(--container-panel) overflow-hidden rounded-[2rem] bg-[url(/images/bg-2.png)] bg-size-[100%_100%] py-16 lg:pt-[4.25rem] lg:pb-[6.375rem]">
        <div className="px-4 text-center" data-reveal>
          <h2 className="heading mx-auto mb-0 max-w-[80rem] text-[clamp(2rem,1.4rem+2vw,3.4375rem)] text-white">
            Our Work. Real Results.
          </h2>
          <div className="mt-10 flex flex-wrap justify-center gap-3 lg:mt-12 lg:gap-6" role="group" aria-label="Filter case studies">
            {FILTERS.map((f) => {
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  className={`btn btn-sm btn-outline-light font-medium lg:w-[14.6875rem]${active ? ' active' : ''}`}
                  aria-pressed={active}
                  onClick={() => handleFilterChange(f.key)}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <ul
          ref={trackRef}
          onPointerDown={handleTrackPointerDown}
          onDragStart={(e) => e.preventDefault()}
          className="mt-14 mb-0 flex list-none snap-x snap-mandatory gap-8 overflow-x-auto scroll-ps-4 px-4 py-3 [scrollbar-width:none] sm:scroll-ps-16 sm:px-16 lg:mt-[3.75rem] lg:gap-14 [&::-webkit-scrollbar]:hidden"
          aria-live="polite"
        >
          {visibleProjects.map((project, idx) => {
            const isFeatured = idx === 0;
            return (
              <li
                key={project.title}
                className="group/case w-[min(28.75rem,80vw)] shrink-0 snap-start"
                {...(isFeatured ? { 'data-featured': '' } : {})}
              >
                <Link
                  to="/portfolio"
                  onClick={(e) => dragRef.current.dragged && e.preventDefault()}
                  onPointerMove={isFeatured ? handlePointerMoveCard : undefined}
                  onPointerLeave={isFeatured ? handlePointerLeaveCard : undefined}
                  className="relative flex flex-col justify-between aspect-square overflow-hidden rounded-3xl bg-white/5 p-8 text-white no-underline ring-[0.625rem] ring-white/25 transition-[border-radius] duration-500 group-data-featured/case:rounded-full group-data-featured/case:ring-white/40"
                >
                  <div className="relative z-1 flex items-center gap-4 text-sm tracking-[-0.02em] text-white/80 group-data-featured/case:hidden">
                    <span className="h-px w-[2.5rem] bg-primary" />
                    {project.catLabel}
                  </div>
                  <div className="relative z-1 my-auto flex items-center justify-center rounded-2xl bg-white p-6 h-40">
                    <img
                      src={project.img}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                      className="max-h-24 w-auto object-contain transition-transform duration-500 group-hover/case:scale-105"
                    />
                  </div>
                  <div className="relative z-1 group-data-featured/case:hidden">
                    <span className="block text-[1.5rem] leading-tight font-medium tracking-[-0.04em]">
                      {project.title}
                    </span>
                    <span className="mt-1.5 block text-sm text-white/70 line-clamp-2">
                      {project.desc}
                    </span>
                  </div>
                  <span
                    className="absolute top-1/2 left-1/2 hidden size-[10.1875rem] -translate-1/2 place-items-center rounded-full bg-primary text-lg font-semibold tracking-[-0.03em] text-ink transition-[top,left] duration-300 ease-out group-data-featured/case:grid"
                    data-case-cursor
                  >
                    See Details
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
