import { Link } from 'react-router-dom';
import { TEAM_MEMBERS } from '../data/shanixData';
import { ArrowRightIcon } from '../components/Icons';
import CtaBanner from '../components/CtaBanner';

export default function TeamPage() {
  return (
    <main>
      <section className="mx-auto max-w-(--container-page) px-5 pt-10 pb-16 md:px-10 xl:px-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_28rem] items-end" data-reveal>
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary-darker">People Behind the Work</p>
            <h1 className="display mb-0 text-[clamp(2.5rem,1rem+4vw,4.25rem)] leading-[1.06]">
              Meet the In-House Team Driving Strategy and Execution.
            </h1>
            <p className="mt-5 mb-0 text-base leading-[1.8] text-subtle">
              Shanix combines marketing, design, development, analytics, and client coordination under one 100% in-house delivery model.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/contact" className="btn btn-neutral gap-3">
                Talk to the Team <ArrowRightIcon />
              </Link>
              <Link to="/careers" className="btn btn-outline-neutral">
                View Careers
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-3xl bg-white p-6"><p className="display mb-1 text-4xl">06</p><p className="mb-0 text-sm text-subtle">Core Delivery Functions</p></div>
            <div className="rounded-3xl bg-white p-6"><p className="display mb-1 text-4xl">100%</p><p className="mb-0 text-sm text-subtle">In-House Execution</p></div>
            <div className="rounded-3xl bg-white p-6"><p className="display mb-1 text-4xl">30+</p><p className="mb-0 text-sm text-subtle">Brands Supported</p></div>
            <div className="rounded-3xl bg-white p-6"><p className="display mb-1 text-4xl">24H</p><p className="mb-0 text-sm text-subtle">Response Cycle</p></div>
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TEAM_MEMBERS.map((m) => (
            <article key={m.name} className="flex flex-col overflow-hidden rounded-3xl bg-white" data-reveal>
              <div className="aspect-[4/3] overflow-hidden bg-muted">
                <img src={m.img} alt={m.name} loading="lazy" className="size-full object-cover object-top" />
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <h2 className="heading mb-0 text-xl">{m.name}</h2>
                <p className="mt-1 mb-0 text-sm font-semibold text-primary-darker">{m.role}</p>
                <p className="mt-3 mb-0 text-sm leading-[1.7] text-subtle">{m.bio}</p>
                <div className="mt-auto flex flex-wrap gap-2 pt-5">
                  {m.tags.map((t) => (
                    <span key={t} className="rounded-full bg-default px-3 py-1 text-xs font-semibold text-default">{t}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 panel-dark rounded-[2rem] bg-[url(/images/bg-2.png)] p-8 sm:p-12 grid gap-8 lg:grid-cols-2 items-center" data-reveal>
          <div className="overflow-hidden rounded-3xl">
            <img src="/images/shanix/team/tiwvc.jpeg" alt="Shanix Team Interaction with Dr. Pavuluri Subba Rao" loading="lazy" className="w-full h-[20rem] object-cover" />
          </div>
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">Company Gallery · Featured Interaction</p>
            <h2 className="heading text-2xl sm:text-3xl text-white">Shanix Team Interaction with Dr. Pavuluri Subba Rao</h2>
            <p className="mt-4 mb-0 text-sm leading-[1.8] text-white/75">
              A company moment featuring the Shanix team interacting with Dr. Pavuluri Subba Rao — Chancellor of VFSTR University, former ISRO scientist, and founder of Ananth Technologies Limited (ATL) — reflecting our engagement with leaders from technology, research, and higher education.
            </p>
          </div>
        </div>
      </section>
      <CtaBanner />
    </main>
  );
}
