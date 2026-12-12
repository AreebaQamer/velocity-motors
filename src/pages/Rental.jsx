import { useSearchParams } from "react-router-dom";
import CarCard from "../components/CarCard";
import { categories } from "../data/categories";
import "../styles/Cars.css";
import "../styles/Categories.css";

const car = (id, name, category, year, mileage, price, tag, photo) => ({
  id, name, category, year, mileage, price, tag,
  priceLabel: "Per Day",
  image: `https://images.unsplash.com/${photo}?w=900`,
});

const rentalCars = [
  car(1, "Mercedes-Benz C-Class", "Luxury Sedan", "2023", "12,000 km", "Rs. 35,000", "Luxury", "photo-1546518071-fddcdda7580a"),
  car(2, "BMW 5 Series", "Executive Sedan", "2022", "18,000 km", "Rs. 45,000", "Popular", "photo-1555215695-3004980ad54e"),
  car(3, "Porsche 911", "Sports Car", "2023", "8,000 km", "Rs. 85,000", "Premium", "photo-1503376780353-7e6692767b70"),
  car(7, "Range Rover Evoque", "Luxury SUV", "2023", "10,000 km", "Rs. 55,000", "SUV", "photo-1679506640590-f0152786dff0"),
  car(8, "Audi A4 Coupe", "Luxury Coupe", "2022", "16,000 km", "Rs. 40,000", "Stylish", "photo-1592929881470-65c6db486987"),
  car(9, "Mercedes-Benz Coupe", "Sports Coupe", "2022", "14,000 km", "Rs. 60,000", "Premium", "photo-1630045698239-316e53b75048"),
  car(13, "Toyota Land Cruiser", "Luxury SUV", "2022", "24,000 km", "Rs. 50,000", "Family", "photo-1519641471654-76ce0107ad1b"),
  car(14, "Mercedes-Benz E-Class", "Luxury Sedan", "2021", "26,000 km", "Rs. 48,000", "Business", "photo-1610099610040-ab19f3a5ec35"),
  car(15, "Range Rover", "Luxury SUV", "2022", "20,000 km", "Rs. 75,000", "Luxury", "photo-1646654184457-cd64cadcd3a3"),
];

export default function Rental() {
  const [params, setParams] = useSearchParams();
  const active = categories.find((c) => c.slug === params.get("category"));
  const shown = active
    ? rentalCars.filter((item) => active.types.includes(item.category))
    : rentalCars;

  return (
    <section className="inventory-page">
      <div className="inventory-hero">
        <span className="section-label">VELOCITY RENTALS</span>
        <h1>Find Your <em>Perfect Drive.</em></h1>
        <p>Premium vehicles. Flexible journeys. Exceptional comfort.</p>
      </div>

      <div className="inventory-container">
        <div className="inventory-heading">
          <div>
            <span className="section-label">OUR RENTAL FLEET</span>
            <h2>{active ? active.name : "Available Vehicles"}</h2>
          </div>
          <span>{shown.length} Vehicles</span>
        </div>

        <div className="category-filters">
          <button className={active ? "" : "active"} onClick={() => setParams({})}>
            All
          </button>
          {categories.map((c) => (
            <button
              key={c.slug}
              className={active?.slug === c.slug ? "active" : ""}
              onClick={() => setParams({ category: c.slug })}
            >
              {c.name}
            </button>
          ))}
        </div>

        <div className="car-grid">
          {shown.map((item) => (
            <CarCard key={item.id} car={item} />
          ))}
        </div>
      </div>
    </section>
  );
}