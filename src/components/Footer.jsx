import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from './Icons';
import SuccessModal from './SuccessModal';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');
  const [popupMessage, setPopupMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('Please enter a valid email address.');
      return;
    }
    setStatus('Subscribing...');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || 'Subscription failed.');
      setStatus('');
      setPopupMessage(data.message);
      setEmail('');
    } catch (err) {
      setStatus(err.message || "Thanks! You're on the list.");
    }
  };

  return (
    <footer className="mx-auto max-w-(--container-page) px-5 pt-16 pb-8 md:px-10 lg:pt-[5.3125rem] xl:px-20">
      <div className="grid gap-14 xl:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] xl:gap-16 2xl:grid-cols-[minmax(0,22.5rem)_minmax(0,1fr)] 2xl:gap-20">
        <div className="md:max-xl:grid md:max-xl:grid-cols-2 md:max-xl:gap-x-12">
          <div>
            <Link to="/" className="inline-flex items-center no-underline">
              <img src="/images/shanix/logo.png" alt="Shanix Digital Technologies" width="200" height="48" className="h-12 w-auto object-contain" />
            </Link>
            <p className="mt-4 mb-0 text-[0.9375rem] leading-[1.6] text-subtle">
              Digital Transformation, Creative Solutions, Technology and Business Growth — personalized for your business in Andhra Pradesh, India.
            </p>
          </div>

          <div>
            <form className="relative mt-7 max-w-[22.5rem] md:max-xl:mt-0 md:max-xl:max-w-none" onSubmit={handleSubmit} noValidate>
              <label htmlFor="newsletter-email" className="mb-2.5 block text-sm font-semibold">
                Get digital growth tips in your inbox
              </label>
              <div className="relative">
                <input
                  type="email"
                  id="newsletter-email"
                  name="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="form-control h-13 rounded-full border-transparent bg-white ps-5 pe-15 text-[0.9375rem] shadow-[0_0_0_1px_rgb(1_2_5/0.06)] focus:border-ink"
                />
                <button
                  type="submit"
                  className="btn btn-circle btn-neutral absolute top-1.5 right-1.5 size-10 hover:bg-primary hover:text-ink"
                  aria-label="Subscribe"
                >
                  <ArrowRightIcon size={18} />
                </button>
              </div>
              <p className="mt-2 mb-0 min-h-5 text-sm text-subtle" role="status" aria-live="polite">
                {status}
              </p>
            </form>

            <ul className="mt-4 mb-0 flex list-none gap-2.5 ps-0">
              <li>
                <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" className="grid size-10 place-items-center rounded-full bg-white text-ink transition-colors hover:bg-primary" aria-label="Facebook">
                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 320 512" className="shrink-0" aria-hidden="true" fill="currentColor"><path d="M80 299.3V512h116V299.3h86.5l18-97.8H196V166.9c0-51.7 20.3-71.5 72.7-71.5 16.3 0 29.4.4 37 1.2V7.9C291.4 4 256.4 0 236.2 0 129.3 0 80 50.5 80 159.4v42.1H14v97.8h66z"/></svg>
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/shanix_7/" target="_blank" rel="noopener noreferrer" className="grid size-10 place-items-center rounded-full bg-white text-ink transition-colors hover:bg-primary" aria-label="Instagram">
                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 448 512" className="shrink-0" aria-hidden="true" fill="currentColor"><path d="M224.3 141a115 115 0 1 0 -.6 230 115 115 0 1 0 .6-230zm-.6 40.4a74.6 74.6 0 1 1 .6 149.2 74.6 74.6 0 1 1 -.6-149.2zm93.4-45.1a26.8 26.8 0 1 1 53.6 0 26.8 26.8 0 1 1 -53.6 0zm129.7 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8z"/></svg>
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/shanix-digital-technologies-505a10395/" target="_blank" rel="noopener noreferrer" className="grid size-10 place-items-center rounded-full bg-white text-ink transition-colors hover:bg-primary" aria-label="LinkedIn">
                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 448 512" className="shrink-0" aria-hidden="true" fill="currentColor"><path d="M100.3 448H7.4V148.9h92.9V448zM53.8 108.1C24.1 108.1 0 83.5 0 53.8a53.8 53.8 0 0 1 107.6 0c0 29.7-24.1 54.3-53.8 54.3zM447.9 448h-92.7V302.4c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7V448h-92.8V148.9h89.1v40.8h1.3c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3V448z"/></svg>
                </a>
              </li>
              <li>
                <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" className="grid size-10 place-items-center rounded-full bg-white text-ink transition-colors hover:bg-primary" aria-label="YouTube">
                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 576 512" className="shrink-0" aria-hidden="true" fill="currentColor"><path d="M549.7 124.1c-6.3-23.7-24.8-42.3-48.3-48.6C458.8 64 288 64 288 64S117.2 64 74.6 75.5c-23.5 6.3-42 24.9-48.3 48.6C14.9 167 14.9 256.4 14.9 256.4s0 89.4 11.4 132.3c6.3 23.7 24.8 41.5 48.3 47.8C117.2 448 288 448 288 448s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48.3-47.8 11.4-42.9 11.4-132.3 11.4-132.3s0-89.4-11.4-132.3zM232.2 337.6V175.2l142.7 81.2-142.7 81.2z"/></svg>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,1fr)_minmax(0,1.6fr)] xl:gap-x-6">
          <nav aria-label="Navigation">
            <h2 className="mb-0 text-lg font-semibold">Navigation</h2>
            <ul className="mt-6 mb-0 list-none space-y-3.5 ps-0">
              <li><Link to="/" className="text-subtle no-underline transition-colors hover:text-default">Home</Link></li>
              <li><Link to="/about" className="text-subtle no-underline transition-colors hover:text-default">About Us</Link></li>
              <li><Link to="/team" className="text-subtle no-underline transition-colors hover:text-default">Our Team</Link></li>
              <li><Link to="/careers" className="text-subtle no-underline transition-colors hover:text-default">Careers</Link></li>
              <li><Link to="/services" className="text-subtle no-underline transition-colors hover:text-default">Services</Link></li>
              <li><Link to="/products" className="text-subtle no-underline transition-colors hover:text-default">Products</Link></li>
              <li><Link to="/portfolio" className="text-subtle no-underline transition-colors hover:text-default">Our Work</Link></li>
              <li><Link to="/blog" className="text-subtle no-underline transition-colors hover:text-default">Blog</Link></li>
              <li><Link to="/contact" className="text-subtle no-underline transition-colors hover:text-default">Contact Us</Link></li>
            </ul>
          </nav>

          <nav aria-label="Services">
            <h2 className="mb-0 text-lg font-semibold">Services</h2>
            <ul className="mt-6 mb-0 list-none space-y-3.5 ps-0">
              <li><Link to="/services/seo" className="text-subtle no-underline transition-colors hover:text-default">SEO</Link></li>
              <li><Link to="/services/social-media-marketing" className="text-subtle no-underline transition-colors hover:text-default">Social Media Marketing</Link></li>
              <li><Link to="/services/google-ads" className="text-subtle no-underline transition-colors hover:text-default">Google Ads</Link></li>
              <li><Link to="/services/website-designing" className="text-subtle no-underline transition-colors hover:text-default">Website Designing</Link></li>
              <li><Link to="/services/app-development" className="text-subtle no-underline transition-colors hover:text-default">App Development</Link></li>
              <li><Link to="/services/edutech-development" className="text-subtle no-underline transition-colors hover:text-default">Edutech Platforms</Link></li>
              <li><Link to="/services/msme-registration" className="text-subtle no-underline transition-colors hover:text-default">MSME Registration</Link></li>
            </ul>
          </nav>

          <nav aria-label="Legal">
            <h2 className="mb-0 text-lg font-semibold">Legal</h2>
            <ul className="mt-6 mb-0 list-none space-y-3.5 ps-0">
              <li><Link to="/privacy-policy" className="text-subtle no-underline transition-colors hover:text-default">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions" className="text-subtle no-underline transition-colors hover:text-default">Terms &amp; Conditions</Link></li>
              <li><Link to="/refund-policy" className="text-subtle no-underline transition-colors hover:text-default">Refund Policy</Link></li>
            </ul>
          </nav>

          <div className="col-span-2 sm:col-span-3 xl:col-span-1">
            <h2 className="mb-0 text-lg font-semibold">Contact</h2>
            <ul className="mt-6 mb-0 flex list-none flex-col gap-3.5 ps-0 sm:max-xl:flex-row sm:max-xl:flex-wrap sm:max-xl:gap-x-10">
              <li className="flex gap-3">
                <span className="grid size-6 shrink-0 place-items-center"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 512 512" className="shrink-0 text-ink" aria-hidden="true" fill="currentColor"><path d="M160.2 25C152.3 6.1 131.7-3.9 112.1 1.4l-5.5 1.5c-64.6 17.6-119.8 80.2-103.7 156.4 37.1 175 174.8 312.7 349.8 349.8 76.3 16.2 138.8-39.1 156.4-103.7l1.5-5.5c5.4-19.7-4.7-40.3-23.5-48.1l-97.3-40.5c-16.5-6.9-35.6-2.1-47 11.8l-38.6 47.2C233.9 335.4 177.3 277 144.8 205.3L189 169.3c13.9-11.3 18.6-30.4 11.8-47L160.2 25z"/></svg></span>
                <a href="tel:+919346817013" className="whitespace-nowrap text-subtle no-underline transition-colors hover:text-default">+91 93468 17013</a>
              </li>
              <li className="flex gap-3">
                <span className="grid size-6 shrink-0 place-items-center"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 512 512" className="shrink-0 text-ink" aria-hidden="true" fill="currentColor"><path d="M48 64c-26.5 0-48 21.5-48 48 0 15.1 7.1 29.3 19.2 38.4l208 156c17.1 12.8 40.5 12.8 57.6 0l208-156c12.1-9.1 19.2-23.3 19.2-38.4 0-26.5-21.5-48-48-48H48zM0 196v188c0 35.3 28.7 64 64 64h384c35.3 0 64-28.7 64-64V196L313.6 344.8c-34.1 25.6-81.1 25.6-115.2 0L0 196z"/></svg></span>
                <a href="mailto:office@shanixdigitaltechnologies.in" className="break-all text-subtle no-underline transition-colors hover:text-default">office@shanixdigitaltechnologies.in</a>
              </li>
              <li className="flex gap-3">
                <span className="grid size-6 shrink-0 place-items-center"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 384 512" className="shrink-0 text-ink" aria-hidden="true" fill="currentColor"><path d="M0 188.6C0 84.4 86 0 192 0s192 84.4 192 188.6c0 119.3-120.2 262.3-170.4 316.8-11.8 12.8-31.5 12.8-43.3 0C120.2 450.9 0 307.9 0 188.6zM192 256a64 64 0 1 0 0-128 64 64 0 1 0 0 128z"/></svg></span>
                <span className="text-subtle">Andhra Pradesh, India</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-muted pt-6 text-sm text-subtle">
        <p className="mb-0">&copy; 2026 Shanix Digital Technologies. All Rights Reserved.</p>
        <p className="mb-0">
          A House for Your Personalization ·{' '}
          <a href="https://shanixdigitaltechnologies.in/" target="_blank" rel="noopener noreferrer" className="text-default no-underline hover:underline">
            shanixdigitaltechnologies.in
          </a>
        </p>
      </div>
      <SuccessModal
        open={Boolean(popupMessage)}
        title="Subscribed!"
        message={popupMessage}
        onClose={() => setPopupMessage('')}
      />
    </footer>
  );
}
