
import { Link } from "react-router-dom";
import { ArrowUpRight, Gauge, CalendarDays } from "lucide-react";

export default function CarCard({ car }) {
  return (
    <article className="car-card">
      <Link to={`/car/${car.id}`} className="car-image">
        <img src={car.image} alt={car.name} />
        <span className="car-tag">{car.tag}</span>
      </Link>

      <div className="car-info">
        <span className="car-category">{car.category}</span>
        <h3>{car.name}</h3>

        <div className="car-specs">
          <span><CalendarDays size={15} /> {car.year}</span>
          <span><Gauge size={15} /> {car.mileage}</span>
        </div>

        <div className="car-card-bottom">
          <div>
            <small>{car.priceLabel}</small>
            <h4>{car.price}</h4>
          </div>

          <Link to={`/car/${car.id}`} className="car-arrow">
            <ArrowUpRight />
          </Link>
        </div>
      </div>
    </article>
  );
}
