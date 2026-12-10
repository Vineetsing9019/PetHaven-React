import { useState } from 'react'

export default function ContactUs() {
  const [sent, setSent] = useState(false);

  function sendMessage(event) {
    event.preventDefault();
    setSent(true);       // no backend, so we only show a thank-you message
  }

  return (
    <div className="container mt-4" style={{ maxWidth: 820 }}>
      <h2 className="mb-3">Contact Us</h2>
      <div className="row g-4">
        <div className="col-md-5">
          <div className="ph-box h-100">
            <h5>PetHaven Shelter</h5>
            <p className="mb-1">Thane, Maharashtra</p>
            <p className="mb-1">Phone: 98765 43200</p>
            <p className="mb-0">Open: Mon to Sat, 10 AM to 6 PM</p>
          </div>
        </div>
        <div className="col-md-7">
          {sent ?
            <div className="alert alert-success">Thank you! We will reply to you soon.</div>
            :
            <form onSubmit={sendMessage} className="ph-box">
              <input className="form-control mb-2" placeholder="Your name" required />
              <input type="email" className="form-control mb-2" placeholder="Your email" required />
              <textarea className="form-control mb-3" rows="4" placeholder="Your message" required></textarea>
              <button type="submit" className="btn ph-btn">Send Message</button>
            </form>
          }
        </div>
      </div>
    </div>
  )
}
