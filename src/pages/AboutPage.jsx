import { Link } from 'react-router-dom';
import { ArrowRightIcon } from '../components/Icons';
import CtaBanner from '../components/CtaBanner';

const HIGHLIGHTS = [
  { title: 'Strategy-First Approach', desc: 'We map your audience, competitors, and conversion goals before executing a single campaign or line of code.' },
  { title: '100% In-House Execution', desc: 'Zero outsourcing. Design, development, SEO, and paid media are executed by our dedicated in-house team.' },
  { title: 'Transparent Reporting', desc: 'Scheduled performance snapshots, clear actions completed, and measurable next steps.' },
  { title: 'Client-Centric Solutions', desc: 'Tailored workflows for startups, MSMEs, universities, healthcare, and agri-tech enterprises.' },
  { title: 'Long-Term Partnerships', desc: '30+ clients across India trust us for continuous digital operations and post-launch support.' },
  { title: 'Technology-Driven Growth', desc: 'Official Razorpay partner and Microsoft Education A1 partner with modern cloud and web stacks.' },
];

export default function AboutPage() {
  return (
    <main>
      <section className="mx-auto max-w-(--container-page) px-5 pt-10 pb-16 md:px-10 xl:px-20">
        <div className="grid gap-10 lg:grid-cols-2 items-center" data-reveal>
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary-darker">About Us</p>
            <h1 className="display mb-0 text-[clamp(2.5rem,1rem+4vw,4.25rem)] leading-[1.06]">
              Your Trusted Partner for Digital Growth.
            </h1>
            <p className="mt-6 mb-0 text-base leading-[1.8] text-subtle">
              Shanix Digital Technologies is a full-service digital agency based in Andhra Pradesh,
              India. We help businesses, institutions and growing organizations establish a powerful
              digital presence through technology, creativity, strategy and execution.
            </p>
            <p className="mt-4 mb-0 text-base leading-[1.8] text-default font-medium">
              Our philosophy is simple: A House for Your Personalization. Every solution is
              designed around the unique needs, goals and identity of your business.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/contact" className="btn btn-neutral gap-3">
                Get Free Consultation <ArrowRightIcon />
              </Link>
              <Link to="/services" className="btn btn-outline-neutral">
                Explore 17+ Services
              </Link>
            </div>
          </div>
          <div className="overflow-hidden rounded-[2rem]">
            <img src="/images/shanix/about-partner.jpg" alt="Shanix Digital Technologies" className="w-full h-[24rem] object-cover" />
          </div>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" data-reveal>
          {HIGHLIGHTS.map((item) => (
            <div key={item.title} className="rounded-3xl bg-white p-8">
              <h2 className="heading text-xl">{item.title}</h2>
              <p className="mt-3 mb-0 text-sm leading-[1.7] text-subtle">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-[2rem] bg-white p-8 sm:p-10 flex flex-wrap items-center justify-between gap-6" data-reveal>
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-primary-darker">
              Gov. Recognised
            </p>
            <h2 className="heading mb-0 text-2xl">MSME &amp; Udyam Registered Enterprise</h2>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-3 rounded-2xl bg-default px-5 py-3">
              <img src="/images/shanix/partners/msme.png" alt="MSME" className="h-9 w-auto object-contain" />
              <span className="text-sm font-semibold text-default">MSME Recognised</span>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-default px-5 py-3">
              <img src="/images/shanix/partners/udyam.svg" alt="Udyam" className="h-9 w-auto rounded object-contain" />
              <span className="text-sm font-semibold text-default">Udyam Registered</span>
            </div>
          </div>
        </div>
      </section>
      <CtaBanner />
    </main>
  );
}
