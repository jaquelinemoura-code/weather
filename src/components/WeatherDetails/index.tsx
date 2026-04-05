import "./style.css";
import { WiSunrise, WiSunset, WiHumidity, WiStrongWind } from "react-icons/wi";
import type { WeatherForecast } from "../../types/weather";

interface WeatherHighlightsProps {
  forecast: WeatherForecast;
}

export default function WeatherDetails({
  forecast,
}: WeatherHighlightsProps) {
  const today = forecast.forecast.forecastday[0];
  const hours = today.hour;

  return (
    <div className="weatherHighlightsCard">
      <div className="detailsSection">
        <div className="detailItem">
          <WiStrongWind className="detailIcon" />
          <span className="detailLabel">wind speed</span>
          <span className="detailValue">{forecast.current.wind_kph} km/h</span>
        </div>

        <div className="detailItem">
          <WiSunrise className="detailIcon" />
          <span className="detailLabel">sunrise</span>
          <span className="detailValue">{today.astro.sunrise}</span>
        </div>

        <div className="detailItem">
          <WiSunset className="detailIcon" />
          <span className="detailLabel">sunset</span>
          <span className="detailValue">{today.astro.sunset}</span>
        </div>

        <div className="detailItem">
          <WiHumidity className="detailIcon" />
          <span className="detailLabel">humidity</span>
          <span className="detailValue">{forecast.current.humidity}%</span>
        </div>
      </div>
    </div>
  );
}