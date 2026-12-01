import { Link } from 'react-router-dom';
import { PRODUCTS } from '../data/shanixData';
import { ArrowRightIcon } from '../components/Icons';
import CtaBanner from '../components/CtaBanner';

export default function ProductsPage() {
  return (
    <main>
      <section className="mx-auto max-w-(--container-page) px-5 pt-10 pb-16 md:px-10 xl:px-20">
        <div className="max-w-[48rem]" data-reveal>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary-darker">
            Products by Shanix Digital Technologies
          </p>
          <h1 className="display mb-0 text-[clamp(2.5rem,1rem+4vw,4.25rem)] leading-[1.06]">
            Software Products Built In-House.
          </h1>
          <p className="mt-5 mb-0 text-base leading-[1.8] text-subtle">
            Alongside our agency services, Shanix Digital Technologies designs and builds focused
            SaaS products engineered for Indian businesses.
          </p>
        </div>

        <div className="mt-14 space-y-8">
          {PRODUCTS.map((product) => (
            <article
              key={product.slug}
              className="grid gap-8 rounded-[2rem] bg-white p-8 sm:p-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] items-center"
              data-reveal
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="size-3.5 rounded-full bg-primary" aria-hidden="true" />
                  <span className="text-sm font-semibold uppercase tracking-wider text-primary-darker">
                    Live Product
                  </span>
                </div>
                <h2 className="display mt-4 mb-0 text-[clamp(2rem,1rem+2.5vw,3rem)]">
                  {product.name}
                </h2>
                <p className="mt-2 mb-0 text-lg font-semibold text-default">{product.subtitle}</p>
                <p className="mt-4 mb-0 text-base leading-[1.8] text-subtle">{product.desc}</p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href={product.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-neutral gap-3"
                  >
                    Launch {product.name} <ArrowRightIcon />
                  </a>
                  <Link to="/contact" className="btn btn-outline-neutral">
                    Request a Demo
                  </Link>
                </div>
              </div>

              <div className="panel-dark rounded-3xl bg-[url(/images/bg-2.png)] p-8">
                <h3 className="heading mb-0 text-xl text-white">Key Capabilities</h3>
                <ul className="mt-5 mb-0 space-y-3 ps-0 list-none text-sm leading-[1.7] text-white/85">
                  {product.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        className="mt-1.5 size-2 shrink-0 rounded-full bg-primary"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBanner />
    </main>
  );
}
