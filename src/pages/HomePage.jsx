import { Link } from 'react-router-dom';
import { BLOG_POSTS, INDUSTRIES, PRODUCTS, SERVICES } from '../data/shanixData';
import { ArrowRightIcon } from '../components/Icons';
import PortfolioSection from '../components/PortfolioSection';
import TestimonialsSection from '../components/TestimonialsSection';
import FaqAccordion from '../components/FaqAccordion';
import CtaBanner from '../components/CtaBanner';

const DOT_COLORS = ['bg-info', 'bg-danger', 'bg-secondary'];

export default function HomePage() {
  return (
    <main>
      {/* Hero Section & Trusted Partners */}
      <section className="mx-auto grid max-w-(--container-page) gap-14 px-5 pt-8 pb-16 md:px-10 lg:pt-[3.125rem] xl:grid-cols-[minmax(0,1fr)_35.6875rem] xl:grid-rows-[auto_1fr] xl:gap-6 xl:px-20 xl:pb-16">
        <div className="flex flex-col items-center text-center xl:items-start xl:text-left" data-reveal>
          <h1 className="display mb-0 text-[clamp(2.5rem,0.25rem+4.8vw,4.5rem)] leading-[1.05]">
            We Build Digital Experiences That Grow Businesses.
          </h1>
          <p className="mt-4 mb-0 max-w-[34rem] text-base leading-[1.8] text-subtle">
            Shanix Digital Technologies helps businesses build, grow and transform their digital
            presence through personalized marketing, creative, technology and software solutions.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-[3.25rem] gap-y-5 xl:justify-start">
            <Link to="/contact" className="btn btn-neutral justify-between gap-4 px-[1.375rem]">
              Get Free Consultation <ArrowRightIcon />
            </Link>
            <Link to="/services" className="link-underline text-default">
              Explore Our Services
            </Link>
          </div>
        </div>

        <div
          className="grid grid-cols-2 gap-3 sm:grid-cols-[minmax(0,18.875rem)_minmax(0,1fr)] sm:gap-6 lg:grid-cols-[18.875rem_16.125rem_minmax(0,1fr)] lg:grid-rows-[17.1875rem] xl:grid-cols-[18.875rem_minmax(0,1fr)] xl:col-start-2 xl:row-span-2 xl:row-start-1 xl:grid-rows-[17.1875rem_13.5rem] xl:mt-[2.1875rem] xl:-me-4"
          data-reveal
        >
          <div className="relative h-[12.5rem] sm:h-auto">
            <img
              src="/images/shanix/hero-brands.jpg"
              alt="Shanix Digital Technologies team building digital brands"
              loading="eager"
              decoding="async"
              width="1000"
              height="900"
              className="size-full rounded-3xl rounded-tl-[100%] object-cover"
            />
            <span className="absolute -top-5 right-2 grid size-16 sm:-top-8 sm:right-auto sm:left-[9.625rem] sm:size-[6.75rem] place-items-center rounded-full bg-ink text-primary shadow-float">
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" className="shrink-0 size-8 sm:size-12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 7h6v6" />
                <path d="m22 7-8.5 8.5-5-5L2 17" />
              </svg>
            </span>
          </div>

          <div className="flex flex-col rounded-3xl bg-muted px-4 pt-6 pb-5 sm:px-6 sm:pt-10 sm:pb-9">
            <p className="display mb-0 text-[3.25rem] leading-[0.8] sm:text-[5.5rem] tracking-[-0.06em]">
              30+
            </p>
            <p className="mt-4 mb-0 text-sm leading-[1.4] text-[#5c5d5f] sm:mt-8 sm:text-[1.0625rem]">
              clients and growing organizations partnering with Shanix across India
            </p>
            <div
              className="progress mt-5 h-1.5 sm:mt-8 xl:mt-auto rounded-none bg-emphasis pt-0"
              role="progressbar"
              aria-label="Client satisfaction"
              aria-valuenow={95}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div className="progress-bar rounded-none bg-ink" style={{ width: '95%' }} />
            </div>
          </div>

          <div className="panel-dark relative flex min-h-[13.5rem] overflow-hidden rounded-3xl bg-[url(/images/bg-1.png)] bg-left col-span-2 lg:col-span-1 lg:max-xl:flex-col xl:col-span-2">
            <div className="relative z-1 self-center py-8 ps-8 pe-4 lg:max-xl:self-start lg:max-xl:pb-0">
              <p className="mb-3 flex items-center gap-3 text-[0.9375rem] font-medium tracking-[-0.03em]">
                <span className="h-px w-[3.3125rem] bg-white" />A House for Your Personalization
              </p>
              <h2 className="heading mb-0 max-w-[17rem] text-[1.75rem] leading-[1.3] font-medium">
                100% In-House Execution &amp; Growth
              </h2>
            </div>
            <div className="ms-auto hidden items-end gap-2.5 pe-[1.3125rem] sm:flex lg:max-xl:mt-auto lg:max-xl:gap-2" aria-hidden="true">
              <span className="hero-bar h-[5.875rem] w-[4.3125rem] lg:max-xl:h-14 lg:max-xl:w-10 bg-primary-light" />
              <span className="hero-bar h-[8.4375rem] w-[4.3125rem] lg:max-xl:h-20 lg:max-xl:w-10 bg-primary-dark [animation-delay:0.15s]" />
              <span className="hero-bar h-[10.3125rem] w-[4.3125rem] lg:max-xl:h-[6.25rem] lg:max-xl:w-10 bg-primary-darker [animation-delay:0.3s]" />
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center gap-x-[2.5rem] gap-y-5 text-center xl:col-start-1 xl:row-start-2 xl:flex-row xl:flex-wrap xl:self-end xl:text-left" data-reveal>
          <p className="mb-0 text-base xl:w-[11rem] leading-[1.4] font-medium tracking-[-0.02em]">
            Official Partners &amp; Gov. Recognised
          </p>
          <ul className="mb-0 flex list-none flex-wrap items-center justify-center gap-5 ps-0 sm:gap-6">
            <li className="flex items-center gap-1.5 text-sm font-semibold text-default">
              <img src="/images/shanix/partners/msme.png" alt="MSME Govt. of India" width="28" height="28" className="h-7 w-auto object-contain" />
              MSME (Gov. Recognised)
            </li>
            <li className="flex items-center gap-1.5 text-sm font-semibold text-default">
              <img src="/images/shanix/partners/udyam.svg" alt="Udyam Registration" width="28" height="28" className="h-7 w-auto rounded object-contain" />
              Udyam Registered
            </li>
            <li className="flex items-center gap-1.5 text-sm font-semibold text-default">
              <img src="/images/shanix/partners/razorpay.svg" alt="Razorpay" width="24" height="24" className="h-6 w-auto" />
              Razorpay
            </li>
            <li className="flex items-center gap-1.5 text-sm font-semibold text-default">
              <img src="/images/shanix/partners/microsoft.svg" alt="Microsoft" width="24" height="24" className="h-6 w-auto" />
              Microsoft
            </li>
            <li className="flex items-center gap-1.5 text-sm font-semibold text-default">
              <img src="/images/shanix/partners/google.svg" alt="Google" width="24" height="24" className="h-6 w-auto" />
              Google
            </li>
            <li className="flex items-center gap-1.5 text-sm font-semibold text-default">
              <img src="/images/shanix/partners/aws.svg" alt="AWS" width="28" height="24" className="h-6 w-auto" />
              AWS
            </li>
            <li className="flex items-center gap-1.5 text-sm font-semibold text-default">
              <img src="/images/shanix/partners/microsoft.svg" alt="Microsoft Education" width="20" height="20" className="h-5 w-auto" />
              Microsoft Education A1
            </li>
          </ul>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="mx-auto max-w-(--container-page) px-5 pt-10 pb-16 md:px-10 lg:pt-[3.75rem] lg:pb-[5.625rem] xl:px-20">
        <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_34.75rem]" data-reveal>
          <h2 className="heading mb-0 text-[clamp(2.25rem,1.5rem+2vw,3.125rem)] leading-[1.24]">
            Your Trusted Partner for Digital Growth.
          </h2>
          <div>
            <p className="mb-0 text-base leading-[1.8] text-subtle">
              Shanix Digital Technologies is a full-service digital agency based in Andhra Pradesh,
              India. We help businesses, institutions and growing organizations establish a powerful
              digital presence through technology, creativity, strategy and execution. Our
              philosophy is simple: <strong className="text-default">A House for Your Personalization.</strong>
            </p>
            <ul className="mt-5 mb-0 grid grid-cols-2 gap-2.5 ps-0 list-none text-sm font-medium text-default">
              <li>• Strategy-First Approach</li>
              <li>• 100% In-House Execution</li>
              <li>• Transparent Reporting</li>
              <li>• Client-Centric Solutions</li>
              <li>• Long-Term Partnerships</li>
              <li>• Technology-Driven Growth</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-[3.875rem] lg:grid-cols-[27.3125rem_minmax(0,1fr)]" data-reveal>
          <div className="panel-dark flex min-h-[23.8125rem] flex-col rounded-[1.75rem] bg-[url(/images/bg-2.png)] p-10">
            <p className="display mb-0 text-[5.5rem] leading-[0.8] tracking-[-0.06em]">
              150<span className="text-primary">+</span>
            </p>
            <p className="mt-6 mb-0 text-lg tracking-[-0.02em] text-white/70">
              Projects delivered across 30+ clients
            </p>
            <div className="avatar-group mt-auto ps-3 pt-10" role="group" aria-label="Our clients">
              <span className="avatar border-ink bg-white [--avatar-size:3.5rem] lg:[--avatar-size:4.5rem]">
                <img src="/images/shanix/clients/vignan.png" alt="Vignan's University" loading="lazy" className="size-full object-contain p-1.5" />
              </span>
              <span className="avatar border-ink bg-white [--avatar-size:3.5rem] lg:[--avatar-size:4.5rem]">
                <img src="/images/shanix/clients/sr-foods.png" alt="SR Foods" loading="lazy" className="size-full object-contain p-1.5" />
              </span>
              <span className="avatar border-ink bg-white [--avatar-size:3.5rem] lg:[--avatar-size:4.5rem]">
                <img src="/images/shanix/clients/abb-agrika.png" alt="ABB Agrika" loading="lazy" className="size-full object-contain p-1.5" />
              </span>
              <span className="avatar border-ink bg-white [--avatar-size:3.5rem] lg:[--avatar-size:4.5rem]">
                <img src="/images/shanix/clients/code-begun.png" alt="Code Begun" loading="lazy" className="size-full object-contain p-1.5" />
              </span>
              <span className="avatar border-ink [--avatar-size:3.5rem] lg:[--avatar-size:4.5rem]">
                <Link to="/about" className="avatar-name bg-primary text-ink no-underline" title="About Shanix">
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" className="shrink-0" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14" />
                    <path d="M12 5v14" />
                  </svg>
                </Link>
              </span>
            </div>
          </div>

          <div className="relative min-h-[19rem] sm:min-h-[21rem] lg:min-h-0">
            <div className="absolute inset-0 overflow-hidden rounded-[1.75rem]">
              <img src="/images/shanix/about-partner.jpg" alt="Shanix Digital Technologies execution" loading="lazy" decoding="async" width="1800" height="840" className="size-full object-cover" />
              <span className="absolute inset-0 bg-ink/50" />
            </div>
            <p className="relative z-1 mb-0 grid h-full content-start justify-center px-6 pt-12 text-center sm:content-center sm:pt-0 md:content-start md:pt-14 lg:content-center lg:pt-0 text-[clamp(1.25rem,0.85rem+1.8vw,2.5rem)] leading-snug font-medium tracking-[0.12em] sm:tracking-[0.18em] text-white uppercase">
              A House for Your Personalization
            </p>
            <Link
              to="/about"
              className="group absolute -right-[1.25rem] -bottom-[1rem] z-2 grid size-[10.25rem] cursor-pointer place-items-center rounded-full bg-default bg-[url(/images/noise.jpg)] bg-size-[18.75rem] max-lg:-right-2 max-lg:-bottom-2 max-lg:scale-75 no-underline"
              aria-label="Learn more about Shanix Digital Technologies"
            >
              <span className="grid size-[8.75rem] place-items-center rounded-full bg-primary text-ink transition-transform duration-300 group-hover:scale-105">
                <ArrowRightIcon size={36} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section (17+ Services) */}
      <section id="services" className="mx-auto max-w-(--container-page) px-5 pt-8 pb-16 md:px-10 xl:px-20">
        <div className="grid gap-8 lg:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_34.75rem] lg:gap-6" data-reveal>
          <h2 className="heading mb-0 text-[clamp(2.25rem,1.5rem+2vw,3.125rem)] leading-[1.24]">
            17+ Services. One Agency. Zero Outsourcing.
          </h2>
          <div>
            <p className="mb-0 text-base leading-[1.8] text-subtle">
              Every service is executed in-house by our dedicated team — ensuring quality, speed,
              and measurable growth across marketing, creative, web, app, and cloud.
            </p>
            <Link to="/services" className="btn btn-outline-neutral mt-8 px-10">
              View All Services
            </Link>
          </div>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((svc, idx) => (
            <article key={svc.slug} className="group/post relative flex flex-col rounded-3xl bg-white p-6 sm:p-8" data-reveal>
              <div className="flex items-center justify-between">
                <span className={`size-3.5 rounded-full ${DOT_COLORS[idx % 3]}`} aria-hidden="true" />
                <span className="text-sm font-medium text-subtle">{String(idx + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="heading mt-4 mb-0 text-[1.375rem] leading-[1.35]">
                <Link to={`/services/${svc.slug}`} className="text-default no-underline after:absolute after:inset-0 hover:text-default">
                  {svc.name}
                </Link>
              </h3>
              <div className="mt-auto flex items-end justify-between gap-4 pt-6">
                <p className="mb-0 line-clamp-3 text-sm leading-[1.6] text-subtle">{svc.desc}</p>
                <span className="btn btn-arrow pointer-events-none shrink-0 btn-outline-neutral group-hover/post:bg-ink group-hover/post:text-white" aria-hidden="true">
                  <ArrowRightIcon />
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Products Developed by Shanix */}
      <section id="products" className="mx-auto max-w-(--container-page) px-5 pt-4 pb-16 md:px-10 xl:px-20">
        <div className="grid gap-8 lg:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_34.75rem] lg:gap-6" data-reveal>
          <h2 className="heading mb-0 text-[clamp(2.25rem,1.5rem+2vw,3.125rem)] leading-[1.24]">
            Products Developed by Shanix Digital Technologies.
          </h2>
          <div>
            <p className="mb-0 text-base leading-[1.8] text-subtle">
              In-house SaaS products engineered to simplify operations, compliance, and daily workflows for Indian businesses.
            </p>
            <Link to="/products" className="btn btn-outline-neutral mt-8 px-10">
              Explore Products
            </Link>
          </div>
        </div>
        <div className="mt-10 grid gap-6">
          {PRODUCTS.map((product) => (
            <article key={product.slug} className="grid gap-8 rounded-[2rem] bg-white p-8 sm:p-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] items-center" data-reveal>
              <div>
                <div className="flex items-center gap-3">
                  <span className="size-3.5 rounded-full bg-primary" aria-hidden="true" />
                  <span className="text-sm font-semibold uppercase tracking-wider text-primary-darker">Featured Product</span>
                </div>
                <img src={product.logo} alt={product.name} className="mt-4 h-11 w-auto object-contain" />
                <p className="mt-3 mb-0 text-base font-semibold text-default">{product.subtitle}</p>
                <p className="mt-3 mb-0 text-base leading-[1.7] text-subtle">{product.desc}</p>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <a href={product.url} target="_blank" rel="noopener noreferrer" className="btn btn-neutral gap-3">
                    Visit {product.name} <ArrowRightIcon />
                  </a>
                  <Link to="/products" className="link-underline text-default">Product Details</Link>
                </div>
              </div>
              <div className="panel-dark rounded-3xl bg-[url(/images/bg-2.png)] p-6 sm:p-8">
                <ul className="mb-0 space-y-2.5 ps-0 list-none text-sm leading-[1.6] text-white/85">
                  {product.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <span className="mt-1.5 size-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Industries Section */}
      <section id="industries" className="mx-auto max-w-(--container-page) px-5 pt-8 pb-16 md:px-10 xl:px-20">
        <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_34.75rem]" data-reveal>
          <h2 className="heading mb-0 text-[clamp(2.25rem,1.5rem+2vw,3.125rem)] leading-[1.24]">
            Deep Expertise Across Multiple Sectors.
          </h2>
          <p className="mb-0 text-base leading-[1.8] text-subtle">
            We bring sector-specific knowledge to every engagement — from deemed universities and
            agri-tech companies to healthcare genetics, food brands, and international trade.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((ind) => (
            <div key={ind.num} className="flex flex-col rounded-3xl bg-white p-6 sm:p-8" data-reveal>
              <span className="text-sm font-semibold text-primary-darker">{ind.num}</span>
              <h3 className="heading mt-3 mb-0 text-[1.375rem]">{ind.title}</h3>
              <p className="mt-2 mb-0 text-sm font-medium text-default">{ind.clients}</p>
              <p className="mt-3 mb-0 text-sm leading-[1.6] text-subtle">{ind.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <PortfolioSection />
      <TestimonialsSection />

      {/* FAQ Section */}
      <section id="faq" className="px-2 py-2 sm:px-4 sm:py-4">
        <div className="mx-auto grid max-w-(--container-panel) gap-12 rounded-[2rem] bg-white px-5 py-14 md:px-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14 xl:grid-cols-[minmax(0,1fr)_39.25rem] lg:pt-12 lg:pb-14 xl:px-20">
          <div data-reveal>
            <h2 className="heading mb-0 text-[clamp(2.25rem,1.5rem+2vw,3.125rem)]">
              Questions Clients Ask Before Starting.
            </h2>
            <p className="mt-7 mb-0 max-w-[33rem] text-base leading-[1.8] text-subtle">
              Clear answers on timelines, in-house execution, Razorpay &amp; Microsoft partnerships,
              MSME registration, and ongoing support.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-12 gap-y-5">
              <Link to="/contact" className="btn btn-outline-neutral px-8">
                Get Free Consultation
              </Link>
              <Link to="/services" className="link-underline text-default">
                Explore Services
              </Link>
            </div>
          </div>
          <FaqAccordion />
        </div>
      </section>

      {/* Blog / Case Studies & Insights */}
      <section id="blog" className="mx-auto max-w-(--container-page) px-5 pt-16 pb-16 md:px-10 lg:pt-[4.25rem] lg:pb-[7.9375rem] xl:px-20">
        <div className="grid gap-8 lg:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_34.75rem] lg:gap-6" data-reveal>
          <h2 className="heading mb-0 text-[clamp(2.25rem,1.5rem+2vw,3.125rem)] leading-[1.24]">
            Case Studies &amp; Insights. Real Work. Real Results.
          </h2>
          <div>
            <p className="mb-0 text-base leading-[1.8] text-subtle">
              Explore how Shanix Digital Technologies helps businesses and institutions in Andhra
              Pradesh and beyond build stronger brands and digital systems.
            </p>
            <Link to="/blog" className="btn btn-outline-neutral mt-10 px-14">
              View All Posts
            </Link>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-[3.375rem] lg:grid-cols-3">
          {BLOG_POSTS.map((post, idx) => (
            <article key={post.title} className="group/post relative flex flex-col rounded-3xl bg-white p-6 last:md:max-lg:col-span-2 sm:p-8 lg:p-6 xl:p-8" data-reveal>
              <div className="flex items-center justify-between">
                <span className={`size-3.5 rounded-full ${post.dot}`} aria-hidden="true" />
                <span className="text-base text-subtle">{post.tag}</span>
              </div>
              <h3 className="heading mt-4 mb-0 text-[1.5rem] leading-[1.4] lg:text-[1.375rem] xl:text-[1.75rem]">
                <Link to="/blog" className="text-default no-underline after:absolute after:inset-0 hover:text-default">
                  {post.title}
                </Link>
              </h3>
              <div className="mt-auto flex items-end justify-between gap-6 pt-7">
                <p className="mb-0 line-clamp-3 max-w-[18rem] text-base leading-[1.4] text-subtle">
                  {post.excerpt}
                </p>
                <span className={`btn btn-arrow pointer-events-none shrink-0 ${idx === 0 ? 'btn-neutral' : 'btn-outline-neutral group-hover/post:bg-ink group-hover/post:text-white'}`} aria-hidden="true">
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
