import CtaBanner from '../components/CtaBanner';

const POLICIES = {
  privacy: {
    title: 'Privacy Policy',
    sections: [
      { h: 'Information We Collect', p: 'We collect enquiry and project information (such as name, phone number, email address, company name, and project details) solely to respond to enquiries, prepare proposals, deliver services, and improve client support.' },
      { h: 'How We Use Information', p: 'Shanix Digital Technologies does not sell or rent personal information to third parties. Information is used strictly for client communication, service delivery, billing, and compliance.' },
      { h: 'Contact & Data Requests', p: 'For privacy-related questions or data removal requests, email office@shanixdigitaltechnologies.in.' },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    sections: [
      { h: 'Scope & Engagement', p: 'Website use, service communication, project scope, payment terms, client responsibilities, and deliverables are governed by these published terms and written project confirmations.' },
      { h: 'Payments & Third-Party Costs', p: 'Final fees, applicable taxes, third-party ad spend, domain/cloud hosting charges, and payment milestones are confirmed in writing before work begins.' },
      { h: 'Intellectual Property', p: 'Upon full payment of agreed milestones, final project deliverables and custom assets are transferred as specified in the written project agreement.' },
    ],
  },
  refund: {
    title: 'Refund & Cancellation Policy',
    sections: [
      { h: 'Cancellation Requests', p: 'Clients may request cancellation before project work commences by writing to office@shanixdigitaltechnologies.in.' },
      { h: 'Refund Eligibility', p: 'Refund eligibility depends on work already completed, committed in-house resources, third-party costs (such as ad spend, domains, or licenses), and the approved written scope.' },
      { h: 'Fixed-Price Services', p: 'For fixed-price compliance services such as MSME Registration (₹1,499), once application filing or documentation processing begins, fees are non-refundable.' },
    ],
  },
};

export default function LegalPage({ type }) {
  const policy = POLICIES[type] || POLICIES.privacy;

  return (
    <main>
      <section className="mx-auto max-w-(--container-page) px-5 pt-10 pb-16 md:px-10 xl:px-20">
        <div className="max-w-[46rem]" data-reveal>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary-darker">Legal &amp; Compliance</p>
          <h1 className="display mb-0 text-[clamp(2.5rem,1rem+4vw,4rem)] leading-[1.06]">{policy.title}</h1>
          <p className="mt-4 mb-0 text-base text-subtle">
            Shanix Digital Technologies · Andhra Pradesh, India · office@shanixdigitaltechnologies.in
          </p>
        </div>
        <div className="mt-10 space-y-6">
          {policy.sections.map((s) => (
            <div key={s.h} className="rounded-3xl bg-white p-8">
              <h2 className="heading text-2xl">{s.h}</h2>
              <p className="mt-3 mb-0 text-base leading-[1.8] text-subtle">{s.p}</p>
            </div>
          ))}
        </div>
      </section>
      <CtaBanner />
    </main>
  );
}
