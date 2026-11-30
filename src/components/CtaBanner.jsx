import { Link } from 'react-router-dom';
import { ArrowRightIcon } from './Icons';

export default function CtaBanner() {
  return (
    <section id="cta" className="px-2 pt-2 sm:px-4 sm:pt-4">
      <div
        className="panel-dark mx-auto flex max-w-(--container-panel) flex-wrap items-center justify-between gap-8 rounded-[2rem] bg-[url(/images/bg-3.jpg)] bg-center px-6 py-14 md:px-10 lg:min-h-[14.625rem] lg:pe-[6.3rem] lg:ps-16"
        data-reveal
      >
        <div className="max-w-[42rem]">
          <h2 className="display mb-0 text-[clamp(2.25rem,1.4rem+3.2vw,4.25rem)] font-medium">
            Let&apos;s Build Something Great Together.
          </h2>
          <p className="mt-4 mb-0 text-base leading-[1.7] text-white/75">
            From digital marketing to software development, Shanix brings strategy, creativity and
            technology together to help your business move forward.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link to="/contact" className="btn btn-light justify-between gap-4 px-[1.375rem]">
            Get Free Consultation <ArrowRightIcon />
          </Link>
          <a href="mailto:office@shanixdigitaltechnologies.in" className="btn btn-outline-light px-6">
            Contact Our Team
          </a>
        </div>
      </div>
    </section>
  );
}
