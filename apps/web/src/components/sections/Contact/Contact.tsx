'use client';

import { motion } from "framer-motion";
import { press, reveal } from "@/components/motion";
import { useState } from 'react';
import layout from '@/styles/portfolio.module.css';
import { ArrowUpRight, CheckCircle2, MapPin } from 'lucide-react';
import styles from './Contact.module.css';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    if (!accessKey) {
      setSubmitError('The contact form is unavailable. Please reach out via WhatsApp or Instagram below.');
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ access_key: accessKey, ...formData }),
      });

      const responseText = await response.text();
      let result: Record<string, unknown> = {};
      try {
        result = responseText ? JSON.parse(responseText) : {};
      } catch {
        result = responseText ? { message: responseText } : {};
      }

      if (!response.ok || result?.success === false) {
        setSubmitError(
          (result as { error?: string; message?: string })?.error ||
            (result as { message?: string })?.message ||
            'Failed to send message'
        );
        return;
      }

      setIsSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setErrors({});
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitError('Failed to send message');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const resetForm = () => {
    setIsSuccess(false);
    setSubmitError(null);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className={styles.contact}>
      <div className={layout.container}>
        <div className={styles.grid}>
          <motion.header {...reveal} className={styles.header}>
            <div className={layout.label}>Contact</div>
            <h2 className={layout.title}>Start a project</h2>
            <p>Tell me what you&rsquo;re planning, where and when. I&rsquo;ll get back to you with availability and a plan for the shoot.</p>
            <div className={styles.location}><MapPin size={18} /> Based in Lebanon &middot; Available for travel</div>
          </motion.header>

          {isSuccess ? (
            <div className={styles.form}>
              <motion.div {...reveal} role="status" className={styles.success}>
                <CheckCircle2 />
                <h3>Message Sent</h3>
                <p>Thanks for reaching out. I will reply soon.</p>
                <motion.button {...press} onClick={resetForm} className={layout.button}>
                  Send Another Message
                </motion.button>
              </motion.div>
            </div>
          ) : (
            <motion.form {...reveal} onSubmit={handleSubmit} className={styles.form}>
              {submitError && <div role="alert" className={styles.errorMessage}>{submitError}</div>}
              <div className={styles.formGroup}>
                <label htmlFor="name" className={styles.label}>Name</label>
                <input type="text" id="name" name="name" aria-invalid={!!errors.name} value={formData.name} onChange={handleChange} className={`${styles.input} ${errors.name ? styles.error : ''}`} placeholder="Your name" />
                {errors.name && <div role="alert" className={styles.errorMessage}>{errors.name}</div>}
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email" className={styles.label}>Email</label>
                <input type="email" id="email" name="email" aria-invalid={!!errors.email} value={formData.email} onChange={handleChange} className={`${styles.input} ${errors.email ? styles.error : ''}`} placeholder="Your email address" />
                {errors.email && <div role="alert" className={styles.errorMessage}>{errors.email}</div>}
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="subject" className={styles.label}>Subject</label>
                <input type="text" id="subject" name="subject" aria-invalid={!!errors.subject} value={formData.subject} onChange={handleChange} className={`${styles.input} ${errors.subject ? styles.error : ''}`} placeholder="What are you planning?" />
                {errors.subject && <div role="alert" className={styles.errorMessage}>{errors.subject}</div>}
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="message" className={styles.label}>Message</label>
                <textarea id="message" name="message" aria-invalid={!!errors.message} value={formData.message} onChange={handleChange} className={`${styles.textarea} ${errors.message ? styles.error : ''}`} placeholder="Date, location and ideas for the shoot" />
                {errors.message && <div role="alert" className={styles.errorMessage}>{errors.message}</div>}
              </div>

              <motion.button {...press} type="submit" disabled={isSubmitting} className={layout.button}>
                <span>{isSubmitting ? 'Sending...' : 'Send message'}</span><ArrowUpRight size={18} />
              </motion.button>
            </motion.form>
          )}
        </div>
      </div>
    </section>
  );
}
