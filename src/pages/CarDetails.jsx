
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, CalendarDays, Gauge, Phone, MessageCircle } from "lucide-react";
import "../styles/Cars.css";

const allCars = [
  {
    id: 1,
    name: "Mercedes-Benz C-Class",
    year: "2023",
    mileage: "12,000 km",
    price: "Rs. 35,000",
    type: "Luxury Rental",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200",
  },
  {
    id: 2,
    name: "BMW 5 Series",
    year: "2022",
    mileage: "18,000 km",
    price: "Rs. 45,000",
    type: "Executive Rental",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200",
  },
  {
    id: 3,
    name: "Porsche 911",
    year: "2023",
    mileage: "8,000 km",
    price: "Rs. 85,000",
    type: "Sports Rental",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200",
  },
  {
    id: 4,
    name: "Toyota Land Cruiser",
    year: "2022",
    mileage: "35,000 km",
    price: "Rs. 8.5 Crore",
    type: "Used Vehicle",
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200",
  },
  {
    id: 5,
    name: "Mercedes-Benz E-Class",
    year: "2021",
    mileage: "28,000 km",
    price: "Rs. 1.85 Crore",
    type: "Used Vehicle",
    image: "https://images.unsplash.com/photo-1618843479618-39b7c6b7e1a9?w=1200",
  },
  {
    id: 6,
    name: "BMW 3 Series",
    year: "2020",
    mileage: "42,000 km",
    price: "Rs. 1.15 Crore",
    type: "Used Vehicle",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200",
  },
];

export default function CarDetails() {
  const { id } = useParams();
  const car = allCars.find((item) => item.id === Number(id));

  if (!car) {
    return (
      <div className="empty-state">
        <h2>Vehicle Not Found</h2>
        <Link to="/used-cars">Back to Vehicles</Link>
      </div>
    );
  }

  const message = encodeURIComponent(
    `Hello VELOCITY MOTORS, I am interested in ${car.name}. Please share more details.`
  );

  return (
    <section className="car-details-page">
      <Link to="/" className="back-link">
        <ArrowLeft size={18} /> Back to Home
      </Link>

      <div className="details-layout">
        <div className="details-image">
          <img src={car.image} alt={car.name} />
        </div>

        <div className="details-content">
          <span className="section-label">{car.type}</span>
          <h1>{car.name}</h1>
          <h2>{car.price}</h2>

          <div className="detail-specs">
            <span><CalendarDays /> Model Year: {car.year}</span>
            <span><Gauge /> Mileage: {car.mileage}</span>
          </div>

          <p>
            Experience comfort, performance and exceptional quality.
            Contact our team for availability, further specifications
            and booking details.
          </p>

          <div className="details-actions">
            <a
              href={`https://wa.me/923000000000?text=${message}`}
              target="_blank"
              rel="noreferrer"
              className="btn-gold"
            >
              <MessageCircle size={18} /> WhatsApp Inquiry
            </a>

            <a href="tel:+923000000000" className="btn-outline-dark">
              <Phone size={18} /> Call Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
