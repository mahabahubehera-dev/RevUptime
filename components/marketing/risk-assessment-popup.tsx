'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, CheckCircle2, ShieldCheck, X } from 'lucide-react';
import { RiskAssessmentSchematic } from '@/components/marketing/risk-assessment-schematic';

type PopupStep = 'offer' | 'form' | 'submitted';

interface RiskAssessmentSubmission {
  name: string;
  email: string;
  jobTitle: string;
  phone: string;
  industrySector: string;
}

const INDUSTRY_SECTORS = [
  'Steel & Metals',
  'Mining & Minerals',
  'Sponge Iron & Ferroalloys',
  'Cement',
  'Power / Captive Power',
  'Chemicals & Fertilizer',
  'Pulp & Paper',
  'Food & Beverage',
  'Pharmaceuticals',
  'Ports & Material Handling',
  'Process Manufacturing',
  'Other',
];

export function RiskAssessmentPopup() {
  const [isOpen, setIsOpen] = useState(true);
  const [step, setStep] = useState<PopupStep>('offer');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedData, setSubmittedData] = useState<RiskAssessmentSubmission | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return;

    if (!dialog.open) {
      dialog.showModal();
      cardRef.current?.focus({ preventScroll: true });
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      if (dialog.open) {
        dialog.close();
      }
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  function handleClose() {
    setIsOpen(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const jobTitle = String(formData.get('jobTitle') ?? '').trim();
    const phone = String(formData.get('phone') ?? '').trim();
    const industrySector = String(formData.get('industrySector') ?? '').trim();

    if (!name || !email || !jobTitle || !phone || !industrySector) {
      setErrorMsg('Please complete all required fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMsg('Please enter a valid work email address.');
      return;
    }
    if (!/^[+0-9 ()-]{7,30}$/.test(phone)) {
      setErrorMsg('Please enter a valid phone number.');
      return;
    }

    setErrorMsg('');

    // Frontend-only handling: wire API or database persistence here when ready.
    setSubmittedData({ name, email, jobTitle, phone, industrySector });
    setStep('submitted');
  }

  return (
    <dialog
      ref={dialogRef}
      className={`risk-popup-dialog ${step === 'offer' ? 'risk-popup-dialog--offer' : 'risk-popup-dialog--form'}`}
      aria-labelledby="risk-popup-heading"
      onCancel={(e) => {
        e.preventDefault();
        handleClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        ref={cardRef}
        tabIndex={-1}
        className={`risk-popup-card ${step === 'offer' ? 'risk-popup-card--offer' : 'risk-popup-card--form'}`}
      >
        <button
          type="button"
          className="risk-popup-close"
          aria-label="Close risk assessment popup"
          onClick={handleClose}
        >
          <X size={20} />
        </button>

        {step === 'offer' && (
          <div className="risk-popup-offer">
            <RiskAssessmentSchematic />
            <div className="risk-popup-content">
              <h2 id="risk-popup-heading">
                We walk your plant.
                <br />
                You get the <strong>risk report.</strong>
              </h2>
              <p className="risk-popup-subtitle">On-site Asset Risk Assessment</p>
              <button
                type="button"
                className="risk-popup-cta"
                onClick={() => setStep('form')}
              >
                Schedule your on-site visit
              </button>
              <p className="risk-popup-footnote">For qualifying plants.</p>
            </div>
          </div>
        )}

        {step === 'form' && (
          <div className="risk-popup-form-wrap">
            <button
              type="button"
              className="risk-popup-back"
              onClick={() => {
                setErrorMsg('');
                setStep('offer');
              }}
            >
              <ArrowLeft size={15} /> Back
            </button>

            <div className="risk-popup-form-head">
              <span className="section-eyebrow">ON-SITE ASSET RISK ASSESSMENT</span>
              <h2 id="risk-popup-heading">Schedule your on-site visit</h2>
              <p>Share your details so our reliability team can prepare your plant walk.</p>
            </div>

            <form className="risk-popup-form" onSubmit={handleSubmit}>
              <div className="risk-popup-grid">
                <label className="form-field">
                  Name
                  <input
                    name="name"
                    type="text"
                    required
                    maxLength={120}
                    autoComplete="name"
                    placeholder="Your full name"
                  />
                </label>

                <label className="form-field">
                  Email
                  <input
                    name="email"
                    type="email"
                    required
                    maxLength={254}
                    autoComplete="email"
                    placeholder="you@company.com"
                  />
                </label>

                <label className="form-field">
                  Job Title
                  <input
                    name="jobTitle"
                    type="text"
                    required
                    maxLength={120}
                    autoComplete="organization-title"
                    placeholder="e.g. Maintenance Head"
                  />
                </label>

                <label className="form-field">
                  Phone
                  <input
                    name="phone"
                    type="tel"
                    required
                    minLength={7}
                    maxLength={30}
                    pattern="[+0-9 ()-]{7,30}"
                    autoComplete="tel"
                    placeholder="+91 98765 43210"
                  />
                </label>
              </div>

              <label className="form-field">
                Industry Sector
                <select name="industrySector" required defaultValue="">
                  <option value="" disabled>
                    Select industry sector
                  </option>
                  {INDUSTRY_SECTORS.map((sector) => (
                    <option key={sector} value={sector}>
                      {sector}
                    </option>
                  ))}
                </select>
              </label>

              {errorMsg && (
                <div className="form-error" role="alert">
                  <p>{errorMsg}</p>
                </div>
              )}

              <button type="submit" className="risk-popup-cta risk-popup-submit">
                Submit Request
              </button>

              <p className="form-security">
                <ShieldCheck size={13} /> Used solely to coordinate your on-site assessment.
              </p>
            </form>
          </div>
        )}

        {step === 'submitted' && submittedData && (
          <div className="risk-popup-success" role="status">
            <div className="risk-popup-success-icon">
              <CheckCircle2 size={38} />
            </div>
            <h2 id="risk-popup-heading">Thank you, {submittedData.name}.</h2>
            <p className="risk-popup-success-copy">
              Your On-site Asset Risk Assessment request has been recorded for{' '}
              <strong>{submittedData.industrySector}</strong>.
            </p>

            <dl className="risk-popup-summary">
              <div>
                <dt>Name</dt>
                <dd>{submittedData.name}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{submittedData.email}</dd>
              </div>
              <div>
                <dt>Job Title</dt>
                <dd>{submittedData.jobTitle}</dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd>{submittedData.phone}</dd>
              </div>
              <div>
                <dt>Industry Sector</dt>
                <dd>{submittedData.industrySector}</dd>
              </div>
            </dl>

            <div className="risk-popup-success-actions">
              <button type="button" className="risk-popup-cta" onClick={handleClose}>
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}
