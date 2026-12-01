import { useEffect } from 'react';

export default function SuccessModal({ open, title, message, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[1060] flex items-center justify-center bg-ink/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="success-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-md rounded-[2rem] bg-white p-8 text-center shadow-[0_2rem_4rem_rgb(1_2_5/0.35)]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close popup"
          className="btn btn-circle btn-outline-neutral absolute top-5 right-5 size-10"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>

        <div className="mx-auto grid size-16 place-items-center rounded-full bg-primary text-ink">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>

        <h3 id="success-modal-title" className="heading mt-5 mb-0 text-2xl font-semibold text-default">
          {title}
        </h3>
        <p className="mt-3 mb-0 text-base leading-[1.7] text-subtle">{message}</p>

        <button type="button" onClick={onClose} className="btn btn-neutral mt-7 w-full">
          Done
        </button>
      </div>
    </div>
  );
}
