import { Link, Navigate, useParams } from 'react-router-dom';
import { SERVICES, TOOL_LOGOS } from '../data/shanixData';
import { ArrowRightIcon } from '../components/Icons';
import FaqAccordion from '../components/FaqAccordion';
import CtaBanner from '../components/CtaBanner';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const cleanSlug = slug?.replace(/\.html$/, '');
  const service = SERVICES.find((s) => s.slug === cleanSlug);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const serviceFaqs = [
    { q: `How quickly can Shanix start ${service.name}?`, a: 'Most engagements kick off within 3 to 5 working days after requirement confirmation and scope alignment.' },
    { q: `Is ${service.name} executed in-house?`, a: 'Yes. All strategy, creative, implementation, and reporting are handled 100% in-house by Shanix Digital Technologies.' },
    { q: 'How are pricing and deliverables confirmed?', a: 'Final pricing, timelines, third-party ad budgets, and deliverables are confirmed in writing before project kickoff.' },
  ];

  return (
    <main>
      <section className="mx-auto max-w-(--container-page) px-5 pt-10 pb-16 md:px-10 xl:px-20">
        <div className="max-w-[52rem]" data-reveal>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary-darker">
            <Link to="/services" className="no-underline text-primary-darker hover:underline">Services</Link> / {service.name}
          </p>
          <h1 className="display mb-0 text-[clamp(2.5rem,1rem+4vw,4.25rem)] leading-[1.06]">
            {service.name}
          </h1>
          <p className="mt-5 mb-0 text-base leading-[1.8] text-subtle">{service.desc}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link to={`/contact?service=${service.slug}`} className="btn btn-neutral gap-3">
              Get Free Consultation <ArrowRightIcon />
            </Link>
            <Link to="/portfolio" className="link-underline text-default">
              View Our Work
            </Link>
          </div>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2" data-reveal>
          <div className="rounded-[2rem] bg-white p-8 sm:p-10">
            <h2 className="heading text-2xl">What This Service Covers &amp; Deliverables</h2>
            <p className="mt-3 text-sm leading-[1.7] text-subtle">
              Personalized around your business goals, target audience, and monthly growth budget.
            </p>
            <ul className="mt-6 mb-0 grid gap-3 ps-0 list-none">
              {service.deliverables.map((d) => (
                <li key={d} className="rounded-2xl bg-default px-5 py-4 text-sm font-medium text-default">
                  ✓ {d}
                </li>
              ))}
            </ul>
          </div>

          <div className="panel-dark rounded-[2rem] bg-[url(/images/bg-2.png)] p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <h2 className="heading text-2xl text-white">Execution Process</h2>
              <ol className="mt-6 space-y-4 ps-5 text-sm leading-[1.7] text-white/80">
                <li><strong className="text-white">01. Discovery &amp; Audit:</strong> Understand your business, audience, and current baseline.</li>
                <li><strong className="text-white">02. Strategy &amp; Scope:</strong> Define clear deliverables, timelines, and KPIs.</li>
                <li><strong className="text-white">03. In-House Execution:</strong> Build, launch, and manage everything with zero outsourcing.</li>
                <li><strong className="text-white">04. Reporting &amp; Optimization:</strong> Regular performance snapshots and continuous improvement.</li>
              </ol>
            </div>
            <div className="mt-8 pt-6 border-t border-white/15">
              <p className="mb-3 text-sm font-semibold text-primary">Tools &amp; Technologies</p>
              <div className="flex flex-wrap gap-2.5">
                {service.tools.map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-default"
                  >
                    {TOOL_LOGOS[t] && (
                      <img src={TOOL_LOGOS[t]} alt="" width="18" height="18" className="size-4.5 shrink-0 object-contain" />
                    )}
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 rounded-[2rem] bg-white p-8 sm:p-12" data-reveal>
          <h2 className="heading mb-6 text-2xl">Frequently Asked Questions</h2>
          <FaqAccordion items={serviceFaqs} />
        </div>
      </section>
      <CtaBanner />
    </main>
  );
}
