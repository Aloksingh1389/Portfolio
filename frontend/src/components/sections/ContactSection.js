import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { contactAPI } from '../../services/api';
import './ContactSection.css';

const ContactSection = () => {
  const [form, setForm] = useState({ name:'', email:'', subject:'', message:'' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill all required fields'); return;
    }
    setLoading(true);
    try {
      await contactAPI.send(form);
      toast.success('Message sent! I will get back to you soon.');
      setForm({ name:'', email:'', subject:'', message:'' });
    } catch {
      toast.error('Failed to send. Please try emailing directly.');
    } finally {
      setLoading(false);
    }
  };

  const LINKS = [
    { icon:'✉', label:'eralokhack@gmail.com', sub:'Email – fastest response', href:'mailto:eralokhack@gmail.com' },
    { icon:'📞', label:'+91 7903912278', sub:'Phone / WhatsApp', href:'tel:+917903912278' },
    { icon:'in', label:'linkedin.com/in/alok-kumar', sub:'LinkedIn Profile', href:'https://www.linkedin.com/in/alok-kumar-5a48492bb/' },
    { icon:'GH', label:'github.com/Aloksingh1389', sub:'Open Source & Projects', href:'https://github.com/Aloksingh1389' },
  ];

  return (
    <section className="contact section" id="contact" style={{ background:'var(--bg2)' }}>
      <div className="section-inner">
        <div className="contact__grid">
          <div className="contact__info">
            <div className="section-label">Get In Touch</div>
            <div className="divider" />
            <h2 className="section-title">Let's Build<br />Something Together</h2>
            <p className="contact__para">Looking for a Full-Stack Developer for your project or team? I'm available for onsite opportunities, internships, and freelance projects.</p>
            <div className="contact__links">
              {LINKS.map(l => (
                <a href={l.href} target={l.href.startsWith('http') ? '_blank' : '_self'} rel="noreferrer" className="contact__link" key={l.label}>
                  <div className="contact__link-icon">{l.icon}</div>
                  <div>
                    <div className="contact__link-text">{l.label}</div>
                    <div className="contact__link-sub">{l.sub}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <form className="contact__form card" onSubmit={handleSubmit}>
            <h3 className="contact__form-title">Send a Message</h3>
            <div className="form-row">
              <div className="form-group">
                <label>First Name *</label>
                <input className="form-input" name="name" value={form.name} onChange={handleChange} placeholder="Your name" />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input className="form-input" type="email" name="email" value={form.email} onChange={handleChange} placeholder="your@email.com" />
              </div>
            </div>
            <div className="form-group">
              <label>Subject</label>
              <input className="form-input" name="subject" value={form.subject} onChange={handleChange} placeholder="Job opportunity, collaboration..." />
            </div>
            <div className="form-group">
              <label>Message *</label>
              <textarea className="form-input" name="message" value={form.message} onChange={handleChange} placeholder="Tell me about the role or project..." rows={5} />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width:'100%', justifyContent:'center' }} disabled={loading}>
              {loading ? 'Sending…' : 'Send Message →'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
