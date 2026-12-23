"use client";

import Header from "../components/Header";

export default function BookingPage() {
  const submitRequest = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Ride request: ${data.get("pickup")} to ${data.get("destination")}`);
    const body = encodeURIComponent(`Name: ${data.get("name")}\nPhone: ${data.get("phone")}\nEmail: ${data.get("email")}\nPickup: ${data.get("pickup")}\nDestination: ${data.get("destination")}\nDate: ${data.get("date")}\nTime: ${data.get("time")}\nService: ${data.get("service")}\nNotes: ${data.get("notes")}`);
    window.location.href = `mailto:bosluxlimo@gmail.com?subject=${subject}&body=${body}`;
  };

  return <main className="booking-page">
    <Header />
    <div className="booking-layout">
      <section className="booking-intro">
        <span className="section-label section-label--light">Your journey begins here</span>
        <h1>Reserve your<br /><em>private ride.</em></h1>
        <p>Share the details below and we’ll follow up personally to confirm availability and provide clear pricing.</p>
        <div className="booking-contact"><div><span>Prefer to call?</span><a href="tel:+17816902905">781 690 2905</a></div><div><span>Email us</span><a href="mailto:bosluxlimo@gmail.com">bosluxlimo@gmail.com</a></div></div>
      </section>
      <section className="booking-form-wrap">
        <form className="booking-form" onSubmit={submitRequest}>
          <h2>Trip details</h2><p>All fields marked with an asterisk are required.</p>
          <div className="form-grid">
            <div className="field"><label htmlFor="name">Full name *</label><input id="name" name="name" required /></div>
            <div className="field"><label htmlFor="phone">Phone *</label><input id="phone" name="phone" type="tel" required /></div>
            <div className="field field--full"><label htmlFor="email">Email *</label><input id="email" name="email" type="email" required /></div>
            <div className="field"><label htmlFor="pickup">Pickup location *</label><input id="pickup" name="pickup" required /></div>
            <div className="field"><label htmlFor="destination">Destination *</label><input id="destination" name="destination" required /></div>
            <div className="field"><label htmlFor="date">Pickup date *</label><input id="date" name="date" type="date" required /></div>
            <div className="field"><label htmlFor="time">Pickup time *</label><input id="time" name="time" type="time" required /></div>
            <div className="field field--full"><label htmlFor="service">Service type</label><select id="service" name="service"><option>Airport transfer</option><option>Corporate travel</option><option>Special event</option><option>Hourly chauffeur</option><option>Other</option></select></div>
            <div className="field field--full"><label htmlFor="notes">Anything else we should know?</label><textarea id="notes" name="notes" placeholder="Flight number, passenger count, special requests…" /></div>
          </div>
          <button className="button button--gold" type="submit">Send ride request <span>↗</span></button>
          <p className="form-note">Submitting opens your email app with the trip details ready to send. Your ride is confirmed only after you hear back from our team.</p>
        </form>
      </section>
    </div>
  </main>;
}
