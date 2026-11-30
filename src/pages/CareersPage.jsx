import { Link } from 'react-router-dom';
import { CAREER_ROLES } from '../data/shanixData';
import { ArrowRightIcon } from '../components/Icons';
import CtaBanner from '../components/CtaBanner';

export default function CareersPage() {
  return (
    <main>
      <section className="mx-auto max-w-(--container-page) px-5 pt-10 pb-16 md:px-10 xl:px-20">
        <div className="max-w-[48rem]" data-reveal>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary-darker">Careers at Shanix</p>
          <h1 className="display mb-0 text-[clamp(2.5rem,1rem+4vw,4.25rem)] leading-[1.06]">
            Build Real Client Systems. Grow Through Delivery.
          </h1>
          <p className="mt-5 mb-0 text-base leading-[1.8] text-subtle">
            At Shanix Digital Technologies, campaign, creative, product, and reporting teams stay connected. Work on live client accounts with direct responsibility, practical feedback, and visible impact.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="mailto:office@shanixdigitaltechnologies.in?subject=Career%20Application%20-%20Shanix%20Digital%20Technologies"
              className="btn btn-neutral gap-3"
            >
              Apply via Email <ArrowRightIcon />
            </a>
            <Link to="/team" className="btn btn-outline-neutral">
              Meet Our Team
            </Link>
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CAREER_ROLES.map((role) => (
            <article key={role.num} className="group/post relative flex flex-col rounded-3xl bg-white p-6 sm:p-8" data-reveal>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-primary-darker">{role.num}</span>
                <span className="text-xs font-semibold uppercase tracking-wider text-subtle">Open Track</span>
              </div>
              <h2 className="heading mt-4 mb-0 text-[1.375rem] leading-[1.35]">
                <Link to="/contact" className="text-default no-underline after:absolute after:inset-0 hover:text-default">
                  {role.title}
                </Link>
              </h2>
              <div className="mt-auto flex items-end justify-between gap-4 pt-6">
                <p className="mb-0 text-sm leading-[1.6] text-subtle">{role.desc}</p>
                <span className="btn btn-arrow pointer-events-none shrink-0 btn-outline-neutral group-hover/post:bg-ink group-hover/post:text-white" aria-hidden="true">
                  <ArrowRightIcon />
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-[2rem] bg-white p-8 sm:p-12 flex flex-wrap items-center justify-between gap-6" data-reveal>
          <div className="max-w-[38rem]">
            <h2 className="heading text-2xl sm:text-3xl">Interested in Joining Shanix?</h2>
            <p className="mt-3 mb-0 text-base leading-[1.7] text-subtle">
              Send your resume, portfolio, or recent work samples to{' '}
              <strong className="text-default">office@shanixdigitaltechnologies.in</strong> and tell us where you can contribute best.
            </p>
          </div>
          <Link to="/contact" className="btn btn-neutral gap-3">
            Submit Application <ArrowRightIcon />
          </Link>
        </div>
      </section>
      <CtaBanner />
    </main>
  );
}
