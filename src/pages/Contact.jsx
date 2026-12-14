export default function Contact() {
  return (
    <div className="container section">
      <h2 className="section-title">Contact Us</h2>
      <div className="contact-layout">
        <div className="contact-info">
          <h3>Get in touch</h3>
          <p>📍 Vijayawada, Andhra Pradesh</p>
          <p>📧 support@shopeasy.com</p>
          <p>📞 +91 98765 43210</p>
          <p>🕘 Mon – Sat, 9:00 AM – 6:00 PM</p>
        </div>
        <form className="form-card" onSubmit={(e) => e.preventDefault()}>
          <input placeholder="Your name" required />
          <input type="email" placeholder="Your email" required />
          <input placeholder="Subject" />
          <textarea rows="5" placeholder="Your message" required />
          <button className="btn btn-block" type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
}