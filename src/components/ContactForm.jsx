import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUpRight, AlertCircle, CheckCircle2, Copy } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import MagneticButton from './MagneticButton';

const EVENT_TYPES = [
  'Tamil Traditional Wedding',
  'Candid Wedding & Film',
  'Engagement / Nichayathartham',
  'Pre-Wedding Portrait Session',
  'Maternity Photography',
  'Baby & Naming Ceremony',
  'Other Celebration',
];

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  email: '',
  eventType: '',
  eventDate: '',
  eventLocation: '',
  message: '',
};

/**
 * Accessible Client-Side Validated Enquiry Form
 * Includes an explicit, documented backend integration point via siteConfig.formIntegration.
 * Never simulates fake delivery when no endpoint is configured.
 */
export default function ContactForm() {
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    const preselectedService = searchParams.get('service');
    if (preselectedService) {
      setFormData((prev) => ({
        ...prev,
        message:
          prev.message ||
          `We are interested in learning more about ${preselectedService} for our upcoming celebration.`,
      }));
    }
  }, [searchParams]);

  const validate = () => {
    const nextErrors = {};

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const phoneClean = formData.phone.replace(/[\s\-()]/g, '');
    if (!phoneClean || !/^\+?\d{8,15}$/.test(phoneClean)) {
      nextErrors.phone = 'Please provide a valid contact phone number (8–15 digits).';
    }

    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.eventType) {
      nextErrors.eventType = 'Please select an event category.';
    }

    if (!formData.eventDate) {
      nextErrors.eventDate = 'Please choose your tentative celebration date.';
    }

    if (!formData.eventLocation.trim()) {
      nextErrors.eventLocation = 'Please share the city or venue location in Tamil Nadu or beyond.';
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please share a few details about your celebration (at least 10 characters).';
    }

    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const buildSummaryText = () =>
    [
      `Name: ${formData.fullName}`,
      `Phone: ${formData.phone}`,
      `Email: ${formData.email}`,
      `Event Type: ${formData.eventType}`,
      `Event Date: ${formData.eventDate}`,
      `Location: ${formData.eventLocation}`,
      `Story Notes: ${formData.message}`,
    ].join('\n');

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 3000);
    } catch {
      setCopiedSummary(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorField = Object.keys(validationErrors)[0];
      document.getElementById(`contact-${firstErrorField}`)?.focus();
      return;
    }

    const endpoint = (siteConfig.formIntegration.endpoint || '').trim();
    if (!endpoint) {
      setStatus({
        type: 'unconfigured',
        message:
          'Your enquiry passed validation, but direct form delivery is not connected to a backend endpoint yet. Configure siteConfig.formIntegration.endpoint in src/data/siteConfig.js to activate live submissions, or copy your enquiry summary below.',
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    try {
      const response = await fetch(endpoint, {
        method: siteConfig.formIntegration.method || 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      setStatus({
        type: 'success',
        message: 'Thank you. Your wedding enquiry has been received by Vivek Photography.',
      });
      setFormData(INITIAL_FORM);
    } catch {
      setStatus({
        type: 'error',
        message:
          'Unable to submit right now due to a network or endpoint error. Please try again or reach out using the studio contact details.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBaseClass =
    'w-full bg-transparent border-b py-3 text-sm sm:text-base text-[#101010] placeholder:text-[#101010]/40 focus:outline-none transition-colors';

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-7">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
        {/* Full Name */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-fullName"
            className="text-[11px] uppercase tracking-[0.2em] text-[#101010]/70"
          >
            Full Name *
          </label>
          <input
            id="contact-fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            value={formData.fullName}
            onChange={handleChange}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'error-fullName' : undefined}
            placeholder="Your name"
            className={`${inputBaseClass} ${
              errors.fullName ? 'border-[#781F32]' : 'border-[#101010]/25 focus:border-[#781F32]'
            }`}
          />
          {errors.fullName && (
            <p id="error-fullName" role="alert" className="text-xs text-[#781F32] mt-1">
              {errors.fullName}
            </p>
          )}
        </div>

        {/* Phone Number */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-phone"
            className="text-[11px] uppercase tracking-[0.2em] text-[#101010]/70"
          >
            Phone Number *
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={formData.phone}
            onChange={handleChange}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'error-phone' : undefined}
            placeholder="+91"
            className={`${inputBaseClass} ${
              errors.phone ? 'border-[#781F32]' : 'border-[#101010]/25 focus:border-[#781F32]'
            }`}
          />
          {errors.phone && (
            <p id="error-phone" role="alert" className="text-xs text-[#781F32] mt-1">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
        {/* Email Address */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-email"
            className="text-[11px] uppercase tracking-[0.2em] text-[#101010]/70"
          >
            Email Address *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'error-email' : undefined}
            placeholder="you@example.com"
            className={`${inputBaseClass} ${
              errors.email ? 'border-[#781F32]' : 'border-[#101010]/25 focus:border-[#781F32]'
            }`}
          />
          {errors.email && (
            <p id="error-email" role="alert" className="text-xs text-[#781F32] mt-1">
              {errors.email}
            </p>
          )}
        </div>

        {/* Event Type */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-eventType"
            className="text-[11px] uppercase tracking-[0.2em] text-[#101010]/70"
          >
            Event Type *
          </label>
          <select
            id="contact-eventType"
            name="eventType"
            value={formData.eventType}
            onChange={handleChange}
            aria-invalid={Boolean(errors.eventType)}
            aria-describedby={errors.eventType ? 'error-eventType' : undefined}
            className={`${inputBaseClass} ${
              errors.eventType ? 'border-[#781F32]' : 'border-[#101010]/25 focus:border-[#781F32]'
            }`}
          >
            <option value="">Select celebration type</option>
            {EVENT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.eventType && (
            <p id="error-eventType" role="alert" className="text-xs text-[#781F32] mt-1">
              {errors.eventType}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
        {/* Event Date */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-eventDate"
            className="text-[11px] uppercase tracking-[0.2em] text-[#101010]/70"
          >
            Event Date *
          </label>
          <input
            id="contact-eventDate"
            name="eventDate"
            type="date"
            value={formData.eventDate}
            onChange={handleChange}
            aria-invalid={Boolean(errors.eventDate)}
            aria-describedby={errors.eventDate ? 'error-eventDate' : undefined}
            className={`${inputBaseClass} ${
              errors.eventDate ? 'border-[#781F32]' : 'border-[#101010]/25 focus:border-[#781F32]'
            }`}
          />
          {errors.eventDate && (
            <p id="error-eventDate" role="alert" className="text-xs text-[#781F32] mt-1">
              {errors.eventDate}
            </p>
          )}
        </div>

        {/* Event Location */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-eventLocation"
            className="text-[11px] uppercase tracking-[0.2em] text-[#101010]/70"
          >
            Event Location *
          </label>
          <input
            id="contact-eventLocation"
            name="eventLocation"
            type="text"
            value={formData.eventLocation}
            onChange={handleChange}
            aria-invalid={Boolean(errors.eventLocation)}
            aria-describedby={errors.eventLocation ? 'error-eventLocation' : undefined}
            placeholder="Madurai, Chennai, Coimbatore..."
            className={`${inputBaseClass} ${
              errors.eventLocation ? 'border-[#781F32]' : 'border-[#101010]/25 focus:border-[#781F32]'
            }`}
          />
          {errors.eventLocation && (
            <p id="error-eventLocation" role="alert" className="text-xs text-[#781F32] mt-1">
              {errors.eventLocation}
            </p>
          )}
        </div>
      </div>

      {/* Message */}
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="contact-message"
          className="text-[11px] uppercase tracking-[0.2em] text-[#101010]/70"
        >
          Your Story &amp; Schedule *
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'error-message' : undefined}
          placeholder="Tell us about your ceremony traditions, dates, venue, and what matters most to you both..."
          className={`${inputBaseClass} resize-y min-h-[110px] ${
            errors.message ? 'border-[#781F32]' : 'border-[#101010]/25 focus:border-[#781F32]'
          }`}
        />
        {errors.message && (
          <p id="error-message" role="alert" className="text-xs text-[#781F32] mt-1">
            {errors.message}
          </p>
        )}
      </div>

      {/* Status Notice */}
      {status.type !== 'idle' && (
        <div
          role="status"
          aria-live="polite"
          className={`p-4 border text-sm leading-relaxed flex flex-col gap-3 ${
            status.type === 'success'
              ? 'border-[#101010]/30 bg-[#101010] text-[#FAF6ED]'
              : 'border-[#781F32]/50 bg-[#781F32]/10 text-[#101010]'
          }`}
        >
          <div className="flex items-start gap-3">
            {status.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-[#C9A66B] shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-5 h-5 text-[#781F32] shrink-0 mt-0.5" />
            )}
            <p>{status.message}</p>
          </div>

          {status.type === 'unconfigured' && (
            <div className="flex flex-wrap items-center gap-3 pl-8">
              <button
                type="button"
                onClick={handleCopySummary}
                data-cursor="button"
                className="inline-flex items-center gap-2 border border-[#101010]/30 px-4 py-2 text-xs uppercase tracking-[0.18em] text-[#101010] hover:bg-[#101010] hover:text-[#FAF6ED] transition-colors"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copiedSummary ? 'Copied Summary' : 'Copy Enquiry Summary'}</span>
              </button>

              {siteConfig.contact.email && (
                <a
                  href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
                    `Wedding Enquiry — ${formData.fullName}`
                  )}&body=${encodeURIComponent(buildSummaryText())}`}
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#781F32] underline underline-offset-4"
                >
                  <span>Open in Email Client</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          )}
        </div>
      )}

      {/* Submit Button */}
      <div className="pt-2">
        <MagneticButton
          type="submit"
          disabled={isSubmitting}
          cursorType="button"
          className="inline-flex items-center gap-3 bg-[#101010] text-[#FAF6ED] px-8 py-4 text-xs font-medium uppercase tracking-[0.22em] transition-colors duration-300 hover:bg-[#781F32] disabled:opacity-60"
        >
          <span>{isSubmitting ? 'Sending...' : 'Send Enquiry'}</span>
          <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} />
        </MagneticButton>
      </div>
    </form>
  );
}
