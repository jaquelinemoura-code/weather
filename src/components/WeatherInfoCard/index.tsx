import { IoTimeOutline } from "react-icons/io5";
import type { WeatherForecast } from "../../types/weather";
import "./style.css";

interface WeatherInfoCardProps {
  forecast: WeatherForecast;
}

export function WeatherInfoCard({ forecast }: WeatherInfoCardProps) {
  const currentTemp = Math.round(forecast.current.temp_c);
  const minTemp = Math.round(forecast.forecast.forecastday[0].day.mintemp_c);
  const maxTemp = Math.round(forecast.forecast.forecastday[0].day.maxtemp_c);
  const localTime = forecast.location.localtime.split(" ")[1];

  return (
    <div className="weatherCard">
      <h1 className="cityName">
        {forecast.location.name}, {forecast.location.country}
      </h1>

      <p className="condition">{forecast.current.condition.text}</p>

      <div className="temperatureRow">
        <img
          src={forecast.current.condition.icon}
          alt={forecast.current.condition.text}
          className="weatherIcon"
        />

        <p className="temperature">{currentTemp}°C</p>

        <div className="tempRangeBox">
          <div className="tempRangeItem">
            <span className="arrow">↑</span>
            <span>{maxTemp}°C</span>
          </div>

          <div className="tempRangeItem">
            <span className="arrow">↓</span>
            <span>{minTemp}°C</span>
          </div>
        </div>
      </div>

      <p className="cityTime">
        <IoTimeOutline className="clockIcon" />
        Hora Atual: {localTime}
      </p>
    </div>
  );
}