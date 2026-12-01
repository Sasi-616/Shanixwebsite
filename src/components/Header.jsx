import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRightIcon, ChevronDownIcon } from './Icons';

export default function Header() {
  const { pathname } = useLocation();
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const closeTimerRef = useRef(null);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  const handleEnter = (key) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenMenu(key);
  };

  const handleLeave = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => setOpenMenu(null), 180);
  };

  const navLinkClass = (path) => {
    const active = pathname === path;
    return `py-2 text-[0.9375rem] font-medium tracking-[-0.02em] whitespace-nowrap no-underline transition-colors ${
      active
        ? 'text-default underline underline-offset-4 decoration-primary-darker'
        : 'text-default hover:text-subtle'
    }`;
  };

  return (
    <>
      <header className="mx-auto flex max-w-(--container-page) items-center gap-4 px-5 py-6 md:px-10 xl:px-16 2xl:px-20 xl:py-[1.875rem]">
        <Link to="/" className="flex items-center no-underline shrink-0">
          <img
            src="/images/shanix/logo.png"
            alt="Shanix Digital Technologies"
            width="180"
            height="44"
            className="h-10 sm:h-11 w-auto object-contain"
          />
        </Link>

        <nav className="mx-auto hidden items-center gap-6 2xl:gap-8 xl:flex" aria-label="Main">
          <Link to="/" className={navLinkClass('/')}>
            Home
          </Link>

          {/* About Us Dropdown */}
          <div
            className="dropdown"
            onPointerEnter={(e) => e.pointerType === 'mouse' && handleEnter('about')}
            onPointerLeave={(e) => e.pointerType === 'mouse' && handleLeave()}
          >
            <button
              type="button"
              className="nav-trigger flex cursor-pointer items-center gap-2 py-2 text-[0.9375rem] font-medium tracking-[-0.02em] whitespace-nowrap text-default"
              aria-expanded={openMenu === 'about'}
              onClick={() => setOpenMenu(openMenu === 'about' ? null : 'about')}
            >
              About Us <ChevronDownIcon />
            </button>
            <div className={`dropdown-menu mega-menu${openMenu === 'about' ? ' show' : ''}`}>
              <div className="grid gap-1">
                <Link className="dropdown-item mega-item" to="/about" style={{ '--i': 0 }}>
                  <span className="mega-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" className="shrink-0" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></svg>
                  </span>
                  <span className="min-w-0 grow">
                    <span className="block font-semibold tracking-[-0.02em] text-default">About Shanix</span>
                    <span className="mt-0.5 block text-sm whitespace-normal text-subtle">A House for Your Personalization</span>
                  </span>
                  <ArrowRightIcon size={18} className="shrink-0 mega-arrow" />
                </Link>
                <Link className="dropdown-item mega-item" to="/team" style={{ '--i': 1 }}>
                  <span className="mega-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" className="shrink-0" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                  </span>
                  <span className="min-w-0 grow">
                    <span className="block font-semibold tracking-[-0.02em] text-default">Our Team</span>
                    <span className="mt-0.5 block text-sm whitespace-normal text-subtle">Meet the in-house team driving delivery</span>
                  </span>
                  <ArrowRightIcon size={18} className="shrink-0 mega-arrow" />
                </Link>
                <Link className="dropdown-item mega-item" to="/careers" style={{ '--i': 2 }}>
                  <span className="mega-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" className="shrink-0" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>
                  </span>
                  <span className="min-w-0 grow">
                    <span className="block font-semibold tracking-[-0.02em] text-default">Careers</span>
                    <span className="mt-0.5 block text-sm whitespace-normal text-subtle">Open roles &amp; growth tracks at Shanix</span>
                  </span>
                  <ArrowRightIcon size={18} className="shrink-0 mega-arrow" />
                </Link>
              </div>
            </div>
          </div>

          {/* Services Mega Dropdown */}
          <div
            className="dropdown"
            onPointerEnter={(e) => e.pointerType === 'mouse' && handleEnter('services')}
            onPointerLeave={(e) => e.pointerType === 'mouse' && handleLeave()}
          >
            <button
              type="button"
              className="nav-trigger flex cursor-pointer items-center gap-2 py-2 text-[0.9375rem] font-medium tracking-[-0.02em] whitespace-nowrap text-default"
              aria-expanded={openMenu === 'services'}
              onClick={() => setOpenMenu(openMenu === 'services' ? null : 'services')}
            >
              Services <ChevronDownIcon />
            </button>
            <div className={`dropdown-menu mega-menu mega-menu-wide${openMenu === 'services' ? ' show' : ''}`}>
              <div className="grid gap-1 grid-cols-2">
                <Link className="dropdown-item mega-item" to="/services/seo" style={{ '--i': 0 }}>
                  <span className="mega-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" className="shrink-0" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg>
                  </span>
                  <span className="min-w-0 grow">
                    <span className="block font-semibold tracking-[-0.02em] text-default">Search Engine Optimization</span>
                    <span className="mt-0.5 block text-sm whitespace-normal text-subtle">Rank higher &amp; attract organic traffic</span>
                  </span>
                  <ArrowRightIcon size={18} className="shrink-0 mega-arrow" />
                </Link>
                <Link className="dropdown-item mega-item" to="/services/social-media-marketing" style={{ '--i': 1 }}>
                  <span className="mega-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" className="shrink-0" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" /><path d="M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14" /><path d="M8 6v8" /></svg>
                  </span>
                  <span className="min-w-0 grow">
                    <span className="block font-semibold tracking-[-0.02em] text-default">Social Media &amp; Meta Ads</span>
                    <span className="mt-0.5 block text-sm whitespace-normal text-subtle">Build audiences &amp; drive engagement</span>
                  </span>
                  <ArrowRightIcon size={18} className="shrink-0 mega-arrow" />
                </Link>
                <Link className="dropdown-item mega-item" to="/services/google-ads" style={{ '--i': 2 }}>
                  <span className="mega-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" className="shrink-0" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M14 4.1 12 6" /><path d="m5.1 8-2.9-.8" /><path d="m6 12-1.9 2" /><path d="M7.2 2.2 8 5.1" /><path d="M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z" /></svg>
                  </span>
                  <span className="min-w-0 grow">
                    <span className="block font-semibold tracking-[-0.02em] text-default">Google &amp; LinkedIn Ads</span>
                    <span className="mt-0.5 block text-sm whitespace-normal text-subtle">High-intent search &amp; B2B campaigns</span>
                  </span>
                  <ArrowRightIcon size={18} className="shrink-0 mega-arrow" />
                </Link>
                <Link className="dropdown-item mega-item" to="/services/website-designing" style={{ '--i': 3 }}>
                  <span className="mega-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" className="shrink-0" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M3 9h18" /></svg>
                  </span>
                  <span className="min-w-0 grow">
                    <span className="block font-semibold tracking-[-0.02em] text-default">Web &amp; App Development</span>
                    <span className="mt-0.5 block text-sm whitespace-normal text-subtle">Websites, mobile apps &amp; edutech</span>
                  </span>
                  <ArrowRightIcon size={18} className="shrink-0 mega-arrow" />
                </Link>
              </div>
              <Link className="dropdown-item mega-item mega-promo panel-dark bg-[url(/images/bg-1.png)] bg-left" to="/services" style={{ '--i': 4 }}>
                <span className="min-w-0 grow">
                  <span className="block font-semibold tracking-[-0.02em]">Explore All 17+ Services</span>
                  <span className="mt-0.5 block text-sm whitespace-normal text-white/65">One agency. Zero outsourcing. Tailored to your business.</span>
                </span>
                <span className="mega-promo-btn">
                  <ArrowRightIcon size={18} />
                </span>
              </Link>
            </div>
          </div>

          {/* Our Work Dropdown */}
          <div
            className="dropdown"
            onPointerEnter={(e) => e.pointerType === 'mouse' && handleEnter('work')}
            onPointerLeave={(e) => e.pointerType === 'mouse' && handleLeave()}
          >
            <button
              type="button"
              className="nav-trigger flex cursor-pointer items-center gap-2 py-2 text-[0.9375rem] font-medium tracking-[-0.02em] whitespace-nowrap text-default"
              aria-expanded={openMenu === 'work'}
              onClick={() => setOpenMenu(openMenu === 'work' ? null : 'work')}
            >
              Our Work <ChevronDownIcon />
            </button>
            <div className={`dropdown-menu mega-menu${openMenu === 'work' ? ' show' : ''}`}>
              <div className="grid gap-1">
                <Link className="dropdown-item mega-item" to="/portfolio" style={{ '--i': 0 }}>
                  <span className="mega-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" className="shrink-0" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="7" x="3" y="3" rx="1" /><rect width="9" height="7" x="3" y="14" rx="1" /><rect width="5" height="7" x="16" y="14" rx="1" /></svg>
                  </span>
                  <span className="min-w-0 grow">
                    <span className="block font-semibold tracking-[-0.02em] text-default">Portfolio &amp; Case Studies</span>
                    <span className="mt-0.5 block text-sm whitespace-normal text-subtle">30+ clients across 8 sectors</span>
                  </span>
                  <ArrowRightIcon size={18} className="shrink-0 mega-arrow" />
                </Link>
                <Link className="dropdown-item mega-item" to="/industries" style={{ '--i': 1 }}>
                  <span className="mega-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" className="shrink-0" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M12 16v5" /><path d="M16 14.639V21" /><path d="M20 10.656V21" /><path d="m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15" /><path d="M4 18.463V21" /><path d="M8 14.656V21" /></svg>
                  </span>
                  <span className="min-w-0 grow">
                    <span className="block font-semibold tracking-[-0.02em] text-default">Industries Served</span>
                    <span className="mt-0.5 block text-sm whitespace-normal text-subtle">Education, Food, Agri-tech &amp; more</span>
                  </span>
                  <ArrowRightIcon size={18} className="shrink-0 mega-arrow" />
                </Link>
                <Link className="dropdown-item mega-item" to="/testimonials" style={{ '--i': 2 }}>
                  <span className="mega-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" className="shrink-0" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M14 14a2 2 0 0 0 2-2V8h-2" /><path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" /><path d="M8 14a2 2 0 0 0 2-2V8H8" /></svg>
                  </span>
                  <span className="min-w-0 grow">
                    <span className="block font-semibold tracking-[-0.02em] text-default">Testimonials</span>
                    <span className="mt-0.5 block text-sm whitespace-normal text-subtle">Client feedback &amp; verified reviews</span>
                  </span>
                  <ArrowRightIcon size={18} className="shrink-0 mega-arrow" />
                </Link>
              </div>
              <Link className="dropdown-item mega-item mega-promo panel-dark bg-[url(/images/bg-1.png)] bg-left" to="/portfolio" style={{ '--i': 3 }}>
                <span className="min-w-0 grow">
                  <span className="block font-semibold tracking-[-0.02em]">Featured: Vignan&apos;s University</span>
                  <span className="mt-0.5 block text-sm whitespace-normal text-white/65">Graphic design &amp; MBA Dept campaigns</span>
                </span>
                <span className="mega-promo-btn">
                  <ArrowRightIcon size={18} />
                </span>
              </Link>
            </div>
          </div>

          {/* Products Dropdown */}
          <div
            className="dropdown"
            onPointerEnter={(e) => e.pointerType === 'mouse' && handleEnter('products')}
            onPointerLeave={(e) => e.pointerType === 'mouse' && handleLeave()}
          >
            <button
              type="button"
              className="nav-trigger flex cursor-pointer items-center gap-2 py-2 text-[0.9375rem] font-medium tracking-[-0.02em] whitespace-nowrap text-default"
              aria-expanded={openMenu === 'products'}
              onClick={() => setOpenMenu(openMenu === 'products' ? null : 'products')}
            >
              Products <ChevronDownIcon />
            </button>
            <div className={`dropdown-menu mega-menu${openMenu === 'products' ? ' show' : ''}`}>
              <div className="grid gap-1">
                <a
                  className="dropdown-item mega-item"
                  href="https://flokwise.sasi-e-616.workers.dev/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ '--i': 0 }}
                >
                  <span className="mega-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" className="shrink-0" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M9 3v18" /><path d="M9 12h12" /></svg>
                  </span>
                  <span className="min-w-0 grow">
                    <span className="block font-semibold tracking-[-0.02em] text-default">Flokwise</span>
                    <span className="mt-0.5 block text-sm whitespace-normal text-subtle">India-First HR, Attendance &amp; Payroll Software</span>
                  </span>
                  <ArrowRightIcon size={18} className="shrink-0 mega-arrow" />
                </a>
              </div>
              <Link className="dropdown-item mega-item mega-promo panel-dark bg-[url(/images/bg-1.png)] bg-left" to="/products" style={{ '--i': 1 }}>
                <span className="min-w-0 grow">
                  <span className="block font-semibold tracking-[-0.02em]">Products by Shanix</span>
                  <span className="mt-0.5 block text-sm whitespace-normal text-white/65">Explore software built by Shanix Digital Technologies</span>
                </span>
                <span className="mega-promo-btn">
                  <ArrowRightIcon size={18} />
                </span>
              </Link>
            </div>
          </div>

          <Link to="/blog" className={navLinkClass('/blog')}>
            Blog
          </Link>
        </nav>

        <div className="ms-auto xl:ms-0 flex items-center gap-2.5 shrink-0">
          <Link to="/contact" className="btn btn-sm btn-outline-neutral hidden h-[2.8125rem] px-6 whitespace-nowrap sm:inline-flex">
            Get Free Consultation
          </Link>
          <Link to="/blog" className="btn btn-circle btn-neutral" aria-label="Insights and Updates">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" className="shrink-0" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M10.268 21a2 2 0 0 0 3.464 0" /><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" /></svg>
          </Link>
          <button
            type="button"
            className="btn btn-circle btn-outline-neutral xl:hidden"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" className="shrink-0" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M4 5h16" /><path d="M4 12h16" /><path d="M4 19h16" /></svg>
          </button>
        </div>
      </header>

      {/* Mobile Offcanvas Drawer */}
      {mobileOpen && (
        <div
          className="offcanvas-backdrop show xl:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}
      <div
        className={`offcanvas offcanvas-end xl:hidden${mobileOpen ? ' show' : ''}`}
        tabIndex={-1}
        aria-label="Menu"
      >
        <div className="offcanvas-header px-6 pt-6">
          <Link to="/" className="flex items-center no-underline">
            <img src="/images/shanix/logo.png" alt="Shanix Digital Technologies" width="160" height="40" className="h-10 w-auto object-contain" />
          </Link>
          <button
            type="button"
            className="btn btn-circle btn-outline-neutral ms-auto"
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" className="shrink-0" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
          </button>
        </div>
        <div className="offcanvas-body flex flex-col px-6 pb-8">
          <ul className="mb-0 list-none ps-0">
            <li className="border-b border-subtle"><Link to="/" className="block py-4 text-lg font-medium text-default no-underline">Home</Link></li>
            <li className="border-b border-subtle"><Link to="/about" className="block py-4 text-lg font-medium text-default no-underline">About Us</Link></li>
            <li className="border-b border-subtle"><Link to="/team" className="block py-4 text-lg font-medium text-default no-underline">Our Team</Link></li>
            <li className="border-b border-subtle"><Link to="/careers" className="block py-4 text-lg font-medium text-default no-underline">Careers</Link></li>
            <li className="border-b border-subtle">
              <button
                type="button"
                className="flex w-full cursor-pointer items-center justify-between py-4 text-lg font-medium"
                aria-expanded={mobileServicesOpen}
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
              >
                Services
                <ChevronDownIcon className={`shrink-0 transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`} />
              </button>
              {mobileServicesOpen && (
                <ul className="mb-0 list-none ps-0 pb-3">
                  <li><Link to="/services" className="block py-2 font-medium text-default no-underline">All 17+ Services</Link></li>
                  <li><Link to="/services/seo" className="block py-2 text-subtle no-underline hover:text-default">Search Engine Optimization</Link></li>
                  <li><Link to="/services/social-media-marketing" className="block py-2 text-subtle no-underline hover:text-default">Social Media Marketing</Link></li>
                  <li><Link to="/services/google-ads" className="block py-2 text-subtle no-underline hover:text-default">Google Ads</Link></li>
                  <li><Link to="/services/meta-ads" className="block py-2 text-subtle no-underline hover:text-default">Meta Ads</Link></li>
                  <li><Link to="/services/website-designing" className="block py-2 text-subtle no-underline hover:text-default">Website Designing</Link></li>
                  <li><Link to="/services/app-development" className="block py-2 text-subtle no-underline hover:text-default">App Development</Link></li>
                  <li><Link to="/services/msme-registration" className="block py-2 text-subtle no-underline hover:text-default">MSME Registration</Link></li>
                </ul>
              )}
            </li>
            <li className="border-b border-subtle"><Link to="/portfolio" className="block py-4 text-lg font-medium text-default no-underline">Our Work</Link></li>
            <li className="border-b border-subtle"><Link to="/products" className="block py-4 text-lg font-medium text-default no-underline">Products (Flokwise)</Link></li>
            <li className="border-b border-subtle"><Link to="/industries" className="block py-4 text-lg font-medium text-default no-underline">Industries</Link></li>
            <li className="border-b border-subtle"><Link to="/testimonials" className="block py-4 text-lg font-medium text-default no-underline">Testimonials</Link></li>
            <li className="border-b border-subtle"><Link to="/blog" className="block py-4 text-lg font-medium text-default no-underline">Blog</Link></li>
            <li className="border-b border-subtle"><Link to="/contact" className="block py-4 text-lg font-medium text-default no-underline">Contact Us</Link></li>
          </ul>
          <Link to="/contact" className="btn btn-neutral mt-8 w-full shrink-0">Get Free Consultation</Link>
        </div>
      </div>
    </>
  );
}
