import { useState } from "react";
import { CalendarDays, MapPin, CarFront, ArrowRight } from "lucide-react";

export default function BookingForm() {
  const [form, setForm] = useState({
    type: "Car Rental",
    location: "Lahore",
    pickup: "",
    returnDate: "",
  });

  // aaj ki date (YYYY-MM-DD), taake purani date select na ho
  const today = new Date().toLocaleDateString("en-CA");

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `Hello VELOCITY MOTORS!

Service: ${form.type}
Location: ${form.location}
Pickup Date: ${form.pickup}
Return Date: ${form.returnDate}

I would like to make an inquiry.`;

    window.open(
      `https://wa.me/923000000000?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <div className="booking-field">
        <label><CarFront size={17} /> Service</label>
        <select
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
        >
          <option>Car Rental</option>
          <option>Used Car Inquiry</option>
        </select>
      </div>

      <div className="booking-field">
        <label><MapPin size={17} /> Location</label>
        <select
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
        >
          <option>Lahore</option>
          <option>Islamabad</option>
          <option>Karachi</option>
          <option>Other</option>
        </select>
      </div>

      <div className="booking-field">
        <label><CalendarDays size={17} /> Pickup Date</label>
        <input
          type="date"
          required
          min={today}
          value={form.pickup}
          onChange={(e) => {
            const pickup = e.target.value;
            // return date pickup se pehle ho to khali kar do
            const returnDate = form.returnDate < pickup ? "" : form.returnDate;
            setForm({ ...form, pickup, returnDate });
          }}
        />
      </div>

      <div className="booking-field">
        <label><CalendarDays size={17} /> Return Date</label>
        <input
          type="date"
          required
          min={form.pickup || today}
          value={form.returnDate}
          onChange={(e) => setForm({ ...form, returnDate: e.target.value })}
        />
      </div>

      <button type="submit" className="booking-submit">
        Check Availability <ArrowRight size={18} />
      </button>
    </form>
  );
}