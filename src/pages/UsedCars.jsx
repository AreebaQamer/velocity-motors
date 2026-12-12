
import { useState } from "react";
import CarCard from "../components/CarCard";
import { Search } from "lucide-react";
import "../styles/Cars.css";

const car = (id, name, category, year, mileage, price, tag, photo) => ({
  id, name, category, year, mileage, price, tag,
  priceLabel: "Asking Price",
  image: `https://images.unsplash.com/${photo}?w=900`,
});

const usedCars = [
  car(4, "Toyota Land Cruiser", "Luxury SUV", "2022", "35,000 km", "Rs. 8.5 Crore", "Verified", "photo-1519641471654-76ce0107ad1b"),
  car(5, "Mercedes-Benz E-Class", "Luxury Sedan", "2021", "28,000 km", "Rs. 1.85 Crore", "Premium", "photo-1610099610040-ab19f3a5ec35"),
  car(6, "BMW 3 Series", "Executive Sedan", "2020", "42,000 km", "Rs. 1.15 Crore", "Featured", "photo-1555215695-3004980ad54e"),
  car(10, "BMW M3", "Sports Sedan", "2020", "31,000 km", "Rs. 2.4 Crore", "Sport", "photo-1620547316190-289b3899e010"),
  car(11, "Range Rover", "Luxury SUV", "2021", "38,000 km", "Rs. 4.5 Crore", "Featured", "photo-1671877393819-5e79b7f5bef9"),
  car(12, "Porsche 911", "Sports Car", "2019", "22,000 km", "Rs. 5.2 Crore", "Premium", "photo-1611766424498-57b8418ed48d"),
  car(16, "Mercedes-Benz G-Class", "Luxury SUV", "2020", "40,000 km", "Rs. 6.5 Crore", "Icon", "photo-1634636208509-63bcd2a1b13f"),
  car(17, "Mercedes-Benz Coupe", "Luxury Coupe", "2019", "45,000 km", "Rs. 1.6 Crore", "Stylish", "photo-1597220669155-4a3e59232dc9"),
  car(18, "Mercedes-Benz C-Class", "Luxury Sedan", "2021", "33,000 km", "Rs. 1.4 Crore", "Verified", "photo-1546518071-fddcdda7580a"),
];

export default function UsedCars() {
  const [search, setSearch] = useState("");

  const filteredCars = usedCars.filter((car) =>
    `${car.name} ${car.category}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="inventory-page">
      <div className="inventory-hero">
        <span className="section-label">VELOCITY PRE-OWNED</span>
        <h1>Find Your Next <em>Classic.</em></h1>
        <p>Exceptional pre-owned vehicles, selected with care.</p>
      </div>

      <div className="inventory-container">
        <div className="inventory-heading">
          <div>
            <span className="section-label">OUR SHOWROOM</span>
            <h2>Available Used Cars</h2>
          </div>
          <span>{filteredCars.length} Vehicles</span>
        </div>

        <div className="inventory-search">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search by car name or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {filteredCars.length ? (
          <div className="car-grid">
            {filteredCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        ) : (
          <p className="empty-state">No matching vehicles found.</p>
        )}
      </div>
    </section>
  );
}
