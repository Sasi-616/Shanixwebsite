import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SERVICES } from '../data/shanixData';
import { ArrowRightIcon } from '../components/Icons';
import SuccessModal from '../components/SuccessModal';

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    company: '',
    service: '',
    budget: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ text: '', error: false });
  const [popupMessage, setPopupMessage] = useState('');

  useEffect(() => {
    const requested = searchParams.get('service');
    if (requested) {
      const match = SERVICES.find((s) => s.slug.toLowerCase() === requested.toLowerCase());
      if (match) {
        setFormData((prev) => ({ ...prev, service: match.slug }));
      }
    }
  }, [searchParams]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) {
      setStatus({ text: 'Please complete all required fields with valid information.', error: true });
      e.currentTarget.querySelector(':invalid')?.focus();
      return;
    }

    setSubmitting(true);
    setStatus({ text: 'Sending your enquiry...', error: false });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || 'Unable to submit enquiry.');
      setStatus({ text: '', error: false });
      setPopupMessage(data.message);
      setFormData({ name: '', phone: '', email: '', company: '', service: '', budget: '', message: '' });
    } catch (err) {
      setStatus({
        text: err.message || 'Thank you! Please email office@shanixdigitaltechnologies.in if the issue persists.',
        error: true,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main>
      <section className="mx-auto max-w-(--container-page) px-5 pt-10 pb-16 md:px-10 xl:px-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <div data-reveal>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary-darker">Contact Us</p>
            <h1 className="display mb-0 text-[clamp(2.5rem,1rem+4vw,4rem)] leading-[1.06]">
              Let&apos;s Build Something Great Together.
            </h1>
            <p className="mt-5 mb-0 text-base leading-[1.8] text-subtle">
              Fill out the enquiry form and our team at Shanix Digital Technologies will respond within 24 hours with a personalized plan.
            </p>
            <div className="mt-10 space-y-5">
              <div className="rounded-3xl bg-white p-6">
                <p className="mb-1 text-sm font-semibold text-subtle">Email</p>
                <a href="mailto:office@shanixdigitaltechnologies.in" className="text-lg font-semibold text-default no-underline hover:underline">
                  office@shanixdigitaltechnologies.in
                </a>
              </div>
              <div className="rounded-3xl bg-white p-6">
                <p className="mb-1 text-sm font-semibold text-subtle">Phone</p>
                <a href="tel:+919346817013" className="text-lg font-semibold text-default no-underline hover:underline">
                  +91 93468 17013
                </a>
              </div>
              <div className="rounded-3xl bg-white p-6">
                <p className="mb-1 text-sm font-semibold text-subtle">Location</p>
                <p className="mb-0 text-lg font-semibold text-default">Andhra Pradesh, India</p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] bg-white p-6 sm:p-10" data-reveal>
            <h2 className="heading mb-6 text-2xl">Send Us an Enquiry</h2>
            <form className="space-y-5" onSubmit={handleSubmit} noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-sm font-semibold">Full Name *</label>
                  <input id="contact-name" name="name" type="text" required value={formData.name} onChange={handleChange} placeholder="Your full name" className="form-control h-12 rounded-2xl bg-default px-4 text-sm" />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="mb-2 block text-sm font-semibold">Phone Number *</label>
                  <input id="contact-phone" name="phone" type="tel" required value={formData.phone} onChange={handleChange} placeholder="+91 93468 17013" className="form-control h-12 rounded-2xl bg-default px-4 text-sm" />
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-sm font-semibold">Email Address *</label>
                  <input id="contact-email" name="email" type="email" required value={formData.email} onChange={handleChange} placeholder="you@company.com" className="form-control h-12 rounded-2xl bg-default px-4 text-sm" />
                </div>
                <div>
                  <label htmlFor="contact-company" className="mb-2 block text-sm font-semibold">Company / Business Name</label>
                  <input id="contact-company" name="company" type="text" value={formData.company} onChange={handleChange} placeholder="Your organization" className="form-control h-12 rounded-2xl bg-default px-4 text-sm" />
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-service" className="mb-2 block text-sm font-semibold">Service Required *</label>
                  <select id="contact-service" name="service" required value={formData.service} onChange={handleChange} className="form-control h-12 rounded-2xl bg-default px-4 text-sm">
                    <option value="">— Select a Service —</option>
                    {SERVICES.map((s) => (
                      <option key={s.slug} value={s.slug}>{s.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="contact-budget" className="mb-2 block text-sm font-semibold">Monthly Budget</label>
                  <select id="contact-budget" name="budget" value={formData.budget} onChange={handleChange} className="form-control h-12 rounded-2xl bg-default px-4 text-sm">
                    <option value="">— Select budget range —</option>
                    <option value="under-10k">Under ₹10,000/month</option>
                    <option value="10k-25k">₹10,000 – ₹25,000/month</option>
                    <option value="25k-50k">₹25,000 – ₹50,000/month</option>
                    <option value="50k-1l">₹50,000 – ₹1,00,000/month</option>
                    <option value="above-1l">Above ₹1,00,000/month</option>
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="contact-message" className="mb-2 block text-sm font-semibold">Tell Us About Your Project *</label>
                <textarea id="contact-message" name="message" rows={4} required value={formData.message} onChange={handleChange} placeholder="Share your goals, timeline, and requirements..." className="form-control rounded-2xl bg-default p-4 text-sm" />
              </div>
              <button type="submit" disabled={submitting} className="btn btn-neutral w-full justify-between px-6">
                Send Enquiry to Shanix Team <ArrowRightIcon />
              </button>
              <p
                className={`mb-0 min-h-6 text-sm font-medium ${status.error ? 'text-danger' : 'text-primary-darker'}`}
                role="status"
                aria-live="polite"
              >
                {status.text}
              </p>
            </form>
          </div>
        </div>
      </section>
      <SuccessModal
        open={Boolean(popupMessage)}
        title="Enquiry Sent Successfully!"
        message={popupMessage}
        onClose={() => setPopupMessage('')}
      />
    </main>
  );
}
