import { Link, Navigate, useParams } from 'react-router-dom';
import { TEAM_MEMBERS } from '../data/shanixData';
import { ArrowRightIcon } from '../components/Icons';
import CtaBanner from '../components/CtaBanner';

export default function TeamMemberPage() {
  const { slug } = useParams();
  const member = TEAM_MEMBERS.find((m) => m.slug === slug);

  if (!member) {
    return <Navigate to="/team" replace />;
  }

  const others = TEAM_MEMBERS.filter((m) => m.slug !== member.slug);

  return (
    <main>
      <section className="mx-auto max-w-(--container-page) px-5 pt-10 pb-16 md:px-10 xl:px-20">
        <div className="mb-8" data-reveal>
          <p className="mb-0 text-sm font-semibold uppercase tracking-widest text-primary-darker">
            <Link to="/team" className="text-primary-darker no-underline hover:underline">
              Our Team
            </Link>{' '}
            / {member.name}
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[24rem_minmax(0,1fr)] items-start" data-reveal>
          <div className="aspect-[3/4] overflow-hidden rounded-[2rem] bg-muted">
            <img
              src={member.img}
              alt={member.name}
              className="size-full object-cover object-top"
            />
          </div>

          <div className="flex flex-col gap-6">
            <div className="rounded-[2rem] bg-white p-8 sm:p-10">
              <h1 className="display mb-0 text-[clamp(2.25rem,1rem+3vw,3.5rem)] leading-[1.08]">
                {member.name}
              </h1>
              <p className="mt-2 mb-0 text-lg font-semibold text-primary-darker">{member.role}</p>
              <p className="mt-5 mb-0 text-base leading-[1.8] text-subtle">{member.bio}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                {member.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-default px-4 py-1.5 text-sm font-semibold text-default"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link to="/contact" className="btn btn-neutral gap-3">
                  Connect With Our Team <ArrowRightIcon />
                </Link>
                <a
                  href="https://www.linkedin.com/in/shanix-digital-technologies-505a10395/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-neutral px-6"
                >
                  LinkedIn
                </a>
                <a
                  href="mailto:office@shanixdigitaltechnologies.in"
                  className="link-underline text-default"
                >
                  Email Office
                </a>
              </div>
            </div>

            <div className="panel-dark rounded-[2rem] bg-[url(/images/bg-2.png)] p-8 sm:p-10">
              <h2 className="heading mb-0 text-2xl text-white">Core Focus &amp; Responsibilities</h2>
              <ul className="mt-5 mb-0 space-y-3 ps-0 list-none text-sm leading-[1.7] text-white/85">
                {member.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1.5 size-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16" data-reveal>
          <div className="flex items-center justify-between gap-4 mb-8">
            <h2 className="heading mb-0 text-2xl sm:text-3xl">More Team Members</h2>
            <Link to="/team" className="link-underline text-default">
              View All Team
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {others.map((other) => (
              <Link
                key={other.slug}
                to={`/team/${other.slug}`}
                className="group relative aspect-[3/4] overflow-hidden rounded-3xl bg-muted text-white no-underline"
              >
                <img
                  src={other.img}
                  alt={other.name}
                  loading="lazy"
                  className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/15 bg-ink/75 p-3.5 backdrop-blur-md">
                  <p className="mb-0 text-sm font-semibold text-white">{other.name}</p>
                  <p className="mt-0.5 mb-0 text-xs text-white/75 line-clamp-1">{other.role}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBanner />
    </main>
  );
}
