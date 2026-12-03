'use client';

import { useState, type FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import './Contact.css';

interface FormData {
  name: string;
  email: string;
  whatsapp: string;
  city: string;
  country: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  whatsapp?: string;
  city?: string;
  country?: string;
}

interface Toast {
  show: boolean;
  message: string;
  type: 'success' | 'error';
}

export function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    whatsapp: '',
    city: '',
    country: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<Toast>({ show: false, message: '', type: 'success' });
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const validateField = (name: string, value: string): string | undefined => {
    switch (name) {
      case 'name':
        if (!value.trim()) return 'Name is required';
        if (value.trim().length < 2) return 'Name must be at least 2 characters';
        return undefined;
      case 'email':
        if (!value.trim()) return 'Email is required';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) return 'Please enter a valid email address';
        return undefined;
      case 'whatsapp':
        if (!value.trim()) return 'WhatsApp number is required';
        const phoneRegex = /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{4,6}$/;
        if (!phoneRegex.test(value.replace(/\s/g, ''))) return 'Please enter a valid phone number';
        return undefined;
      case 'city':
        if (!value.trim()) return 'City is required';
        if (value.trim().length < 2) return 'City must be at least 2 characters';
        return undefined;
      case 'country':
        if (!value.trim()) return 'Country is required';
        if (value.trim().length < 2) return 'Country must be at least 2 characters';
        return undefined;
      default:
        return undefined;
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    const error = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const newErrors: FormErrors = {};
    let hasErrors = false;

    (Object.keys(formData) as Array<keyof FormData>).forEach(key => {
      const error = validateField(key, formData[key]);
      if (error) {
        newErrors[key] = error;
        hasErrors = true;
      }
    });

    setErrors(newErrors);
    setTouched({ name: true, email: true, whatsapp: true, city: true, country: true });

    if (hasErrors) return;

    setIsSubmitting(true);

    try {
      const SERVICE_ID = 'service_hu17eov';
      const TEMPLATE_ID = 'template_j25gx24';
      const PUBLIC_KEY = 'fLjokceV7AnrIYmWM';

      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        whatsapp: formData.whatsapp,
        city: formData.city,
        country: formData.country,
        subject: `Portfolio Contact: ${formData.name}`,
        message: `Name: ${formData.name}\nEmail: ${formData.email}\nWhatsApp: ${formData.whatsapp}\nCity: ${formData.city}\nCountry: ${formData.country}\n\n---\nSent from portfolio contact form`
      };

      await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);

      showToast('Message sent successfully!', 'success');
      setFormData({ name: '', email: '', whatsapp: '', city: '', country: '' });
      setTouched({});
    } catch (error) {
      console.error('EmailJS Error:', error);
      showToast('Failed to send message. Please try again.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 5000);
  };

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <div className="contact-container">
        <div className="contact-header">
          <h2 id="contact-title" className="contact-title">Get In Touch</h2>
          <p className="contact-subtitle">
            Have a project in mind or just want to say hello? I'd love to hear from you.
          </p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name" className="form-label">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                className={`form-input ${errors.name && touched.name ? 'error' : ''}`}
                value={formData.name}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Your name"
                disabled={isSubmitting}
                aria-invalid={errors.name && touched.name ? 'true' : 'false'}
                aria-describedby={errors.name && touched.name ? 'name-error' : undefined}
                autoComplete="name"
              />
              {errors.name && touched.name && (
                <span id="name-error" className="form-error" role="alert">{errors.name}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                className={`form-input ${errors.email && touched.email ? 'error' : ''}`}
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="your@email.com"
                disabled={isSubmitting}
                aria-invalid={errors.email && touched.email ? 'true' : 'false'}
                aria-describedby={errors.email && touched.email ? 'email-error' : undefined}
                autoComplete="email"
              />
              {errors.email && touched.email && (
                <span id="email-error" className="form-error" role="alert">{errors.email}</span>
              )}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="whatsapp" className="form-label">WhatsApp Number</label>
            <input
              type="tel"
              id="whatsapp"
              name="whatsapp"
              className={`form-input ${errors.whatsapp && touched.whatsapp ? 'error' : ''}`}
              value={formData.whatsapp}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="+91 98765 43210"
              disabled={isSubmitting}
              aria-invalid={errors.whatsapp && touched.whatsapp ? 'true' : 'false'}
              aria-describedby={errors.whatsapp && touched.whatsapp ? 'whatsapp-error' : undefined}
              autoComplete="tel"
            />
            {errors.whatsapp && touched.whatsapp && (
              <span id="whatsapp-error" className="form-error" role="alert">{errors.whatsapp}</span>
            )}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="city" className="form-label">City</label>
              <input
                type="text"
                id="city"
                name="city"
                className={`form-input ${errors.city && touched.city ? 'error' : ''}`}
                value={formData.city}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Your city"
                disabled={isSubmitting}
                aria-invalid={errors.city && touched.city ? 'true' : 'false'}
                aria-describedby={errors.city && touched.city ? 'city-error' : undefined}
                autoComplete="address-level2"
              />
              {errors.city && touched.city && (
                <span id="city-error" className="form-error" role="alert">{errors.city}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="country" className="form-label">Country</label>
              <input
                type="text"
                id="country"
                name="country"
                className={`form-input ${errors.country && touched.country ? 'error' : ''}`}
                value={formData.country}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Your country"
                disabled={isSubmitting}
                aria-invalid={errors.country && touched.country ? 'true' : 'false'}
                aria-describedby={errors.country && touched.country ? 'country-error' : undefined}
                autoComplete="country"
              />
              {errors.country && touched.country && (
                <span id="country-error" className="form-error" role="alert">{errors.country}</span>
              )}
            </div>
          </div>

          <button type="submit" className="submit-btn" disabled={isSubmitting} aria-busy={isSubmitting}>
            {isSubmitting ? (
              <>
                <span className="spinner" aria-hidden="true"></span>
                Sending...
              </>
            ) : (
              <>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 6L12 13L2 6"></path>
                </svg>
                Send Message
              </>
            )}
          </button>
        </form>
      </div>

      {toast.show && (
        <div className={`contact-toast ${toast.type}`} role="alert" aria-live="polite">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {toast.type === 'success' ? (
              <polyline points="20 6 9 17 4 12"></polyline>
            ) : (
              <>
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="15" y1="9" x2="9" y2="15"></line>
                <line x1="9" y1="9" x2="15" y2="15"></line>
              </>
            )}
          </svg>
          <span>{toast.message}</span>
        </div>
      )}
    </section>
  );
}

export default Contact;