import "./style.css";
import { useNavigate, useParams } from "react-router-dom";
import { useWeatherForecast } from "../../hooks/useWeatherForecast";
import { IoArrowBack } from "react-icons/io5";
import { WeatherInfoCard } from "../../components/WeatherInfoCard";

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

        <WeatherInfoCard forecast={forecast} />
      </div>
    </div>
  );
}