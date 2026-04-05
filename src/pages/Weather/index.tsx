import "./style.css";
import { useNavigate, useParams } from "react-router-dom";
import { useWeatherForecast } from "../../hooks/useWeatherForecast";
import { IoArrowBack } from "react-icons/io5";
import { WeatherInfoCard } from "../../components/WeatherInfoCard";
import WeatherHighlights from "../../components/WeatherHighlights";
import WeatherDetails from "../../components/WeatherDetails";

export default function Weather() {
  const navigate = useNavigate();
  const { city = "" } = useParams();

  const { forecast, loading, error } = useWeatherForecast(city);

  if (loading) {
    return <div className="weatherPage">Loading...</div>;
  }

  if (error || !forecast) {
    return <div className="weatherPage">{error || "Weather not found."}</div>;
  }

  return (
    <div className="weatherPage">
      <div className="weatherWrapper">
        <button className="backButton" onClick={() => navigate("/")}>
          <IoArrowBack />
        </button>

        <div className="weatherContent">
          <WeatherInfoCard forecast={forecast} />

          <div className="smallCards">
            <WeatherHighlights forecast={forecast} />
            <WeatherDetails forecast={forecast} />
          </div>
        </div>
      </div>
    </div>
  );
}