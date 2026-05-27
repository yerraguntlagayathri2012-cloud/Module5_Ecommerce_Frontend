// src/pages/ContactPage.jsx
// Contact form with client-side validation

import { useState } from 'react';

const ContactPage = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Update form field
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    // Clear error for field when user starts typing
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  // Validate all fields
  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = 'Enter a valid email address';
    }
    if (!form.subject.trim()) newErrors.subject = 'Subject is required';
    if (!form.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (form.message.trim().length < 20) {
      newErrors.message = 'Message must be at least 20 characters';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors); // Show errors
      return;
    }

    // In real app: POST to /api/contact
    console.log('Form submitted:', form);
    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  if (submitted) {
    return (
      <div style={styles.successPage}>
        <div style={styles.successIcon}>✅</div>
        <h2>Message Sent!</h2>
        <p>Thank you for reaching out. We'll get back to you within 24 hours.</p>
        <button onClick={() => setSubmitted(false)} style={styles.btn}>Send Another</button>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Contact Us</h1>
        <p style={styles.subtitle}>Have a question? We'd love to hear from you.</p>

        <form onSubmit={handleSubmit} noValidate>
          {/* Name + Email side by side */}
          <div style={styles.row}>
            <Field label="Your Name" name="name" type="text" placeholder="John Doe"
              value={form.name} onChange={handleChange} error={errors.name} />
            <Field label="Email Address" name="email" type="email" placeholder="you@example.com"
              value={form.email} onChange={handleChange} error={errors.email} />
          </div>

          <Field label="Subject" name="subject" type="text" placeholder="How can we help?"
            value={form.subject} onChange={handleChange} error={errors.subject} />

          {/* Textarea for message */}
          <div style={styles.field}>
            <label style={styles.label}>Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Write your message here... (minimum 20 characters)"
              rows={5}
              style={{ ...styles.input, resize: 'vertical', fontFamily: 'inherit' }}
            />
            {errors.message && <span style={styles.errorMsg}>{errors.message}</span>}
          </div>

          <button type="submit" style={styles.btn}>Send Message</button>
        </form>
      </div>
    </div>
  );
};

// Reusable input field component
const Field = ({ label, name, type, placeholder, value, onChange, error }) => (
  <div style={styles.field}>
    <label style={styles.label}>{label}</label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      style={{ ...styles.input, borderColor: error ? '#ef4444' : '#cbd5e1' }}
    />
    {error && <span style={styles.errorMsg}>{error}</span>}
  </div>
);

const styles = {
  page: { minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc', padding: '24px' },
  card: { background: 'white', borderRadius: '16px', padding: '40px', width: '100%', maxWidth: '600px', boxShadow: '0 4px 24px rgba(0,0,0,0.08)' },
  title: { fontSize: '2rem', color: '#1e293b', marginBottom: '4px' },
  subtitle: { color: '#64748b', marginBottom: '28px' },
  row: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' },
  field: { marginBottom: '18px' },
  label: { display: 'block', color: '#374151', fontWeight: '600', fontSize: '0.9rem', marginBottom: '6px' },
  input: { width: '100%', padding: '10px 14px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '1rem', boxSizing: 'border-box' },
  errorMsg: { color: '#ef4444', fontSize: '0.8rem', marginTop: '4px', display: 'block' },
  btn: { background: '#3b82f6', color: 'white', border: 'none', padding: '12px 28px', borderRadius: '8px', fontSize: '1rem', cursor: 'pointer', fontWeight: '600' },
  successPage: { textAlign: 'center', padding: '80px 20px', color: '#1e293b' },
  successIcon: { fontSize: '4rem', marginBottom: '16px' },
};

export default ContactPage;
