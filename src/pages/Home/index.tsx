import "./style.css";
import { useNavigate } from "react-router-dom";
import { cities } from "../../config/cities";
import { BiWorld } from "react-icons/bi";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="homePage">
      <p className="title">WEATHER</p>
      <p className="subTitle">Choose a city to see the weather</p>

      <img src="/globe.png" alt="Globe" className="globe" />

      <div className="citiesContainer">
        {cities.map((city) => (
          <button
            key={city.id}
            className="cityButton"
            onClick={() => navigate(`/weather/${city.query}`)}
          >
            {city.name}
          </button>
        ))}
      </div>
    </div>
  );
}