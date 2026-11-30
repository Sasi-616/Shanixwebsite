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
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary-darker">
              People Behind the Work
            </p>
            <h1 className="display mb-0 text-[clamp(2.5rem,1rem+4vw,4.25rem)] leading-[1.06]">
              Meet the In-House Team Driving Strategy and Execution.
            </h1>
            <p className="mt-5 mb-0 text-base leading-[1.8] text-subtle">
              Shanix combines marketing, design, development, analytics, and client coordination
              under one 100% in-house delivery model.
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
            <div className="rounded-3xl bg-white p-6">
              <p className="display mb-1 text-4xl">06</p>
              <p className="mb-0 text-sm text-subtle">Core Delivery Functions</p>
            </div>
            <div className="rounded-3xl bg-white p-6">
              <p className="display mb-1 text-4xl">100%</p>
              <p className="mb-0 text-sm text-subtle">In-House Execution</p>
            </div>
            <div className="rounded-3xl bg-white p-6">
              <p className="display mb-1 text-4xl">30+</p>
              <p className="mb-0 text-sm text-subtle">Brands Supported</p>
            </div>
            <div className="rounded-3xl bg-white p-6">
              <p className="display mb-1 text-4xl">24H</p>
              <p className="mb-0 text-sm text-subtle">Response Cycle</p>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TEAM_MEMBERS.map((m) => (
            <article
              key={m.name}
              className="group relative aspect-[3/4] overflow-hidden rounded-[2rem] bg-muted"
              data-reveal
            >
              <img
                src={m.img}
                alt={m.name}
                loading="lazy"
                className="size-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />

              {/* Bottom floating info card matching reference */}
              <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/15 bg-ink/75 p-5 text-white backdrop-blur-md">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="heading mb-0 text-xl font-semibold text-white">{m.name}</h2>
                    <p className="mt-1 mb-0 text-sm text-white/75">{m.role}</p>
                  </div>
                  <Link
                    to={`/team/${m.slug}`}
                    aria-label={`View ${m.name}'s profile`}
                    className="grid size-10 shrink-0 place-items-center rounded-full bg-white/15 text-white transition-colors hover:bg-primary hover:text-ink"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M7 17 17 7" />
                      <path d="M7 7h10v10" />
                    </svg>
                  </Link>
                </div>

                <p className="mt-3 mb-0 line-clamp-3 text-sm leading-[1.6] text-white/85">{m.bio}</p>

                <div className="mt-4 flex items-center gap-2.5">
                  <a
                    href="https://www.linkedin.com/in/shanix-digital-technologies-505a10395/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${m.name} on LinkedIn`}
                    className="grid size-9 place-items-center rounded-full bg-white/15 text-white transition-colors hover:bg-primary hover:text-ink"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 448 512"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M100.3 448H7.4V148.9h92.9V448zM53.8 108.1C24.1 108.1 0 83.5 0 53.8a53.8 53.8 0 0 1 107.6 0c0 29.7-24.1 54.3-53.8 54.3zM447.9 448h-92.7V302.4c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7V448h-92.8V148.9h89.1v40.8h1.3c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3V448z" />
                    </svg>
                  </a>
                  <a
                    href="mailto:office@shanixdigitaltechnologies.in"
                    aria-label={`Email ${m.name}`}
                    className="grid size-9 place-items-center rounded-full bg-white/15 text-white transition-colors hover:bg-primary hover:text-ink"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div
          className="mt-14 panel-dark rounded-[2rem] bg-[url(/images/bg-2.png)] p-8 sm:p-12 grid gap-8 lg:grid-cols-2 items-center"
          data-reveal
        >
          <div className="overflow-hidden rounded-3xl">
            <img
              src="/images/shanix/team/tiwvc.jpeg"
              alt="Shanix Team Interaction with Dr. Pavuluri Subba Rao"
              loading="lazy"
              className="w-full h-[20rem] object-cover"
            />
          </div>
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">
              Company Gallery · Featured Interaction
            </p>
            <h2 className="heading text-2xl sm:text-3xl text-white">
              Shanix Team Interaction with Dr. Pavuluri Subba Rao
            </h2>
            <p className="mt-4 mb-0 text-sm leading-[1.8] text-white/75">
              A company moment featuring the Shanix team interacting with Dr. Pavuluri Subba Rao —
              Chancellor of VFSTR University, former ISRO scientist, and founder of Ananth
              Technologies Limited (ATL) — reflecting our engagement with leaders from technology,
              research, and higher education.
            </p>
          </div>
        </div>
      </section>
      <CtaBanner />
    </main>
  );
}
