import "./style.css";
import WeatherIcon from "../WeatherIcon";
import type { WeatherForecast } from "../../types/weather";

interface WeatherHighlightsProps {
  forecast: WeatherForecast;
}

export default function WeatherHighlights({
  forecast,
}: WeatherHighlightsProps) {
  const today = forecast.forecast.forecastday[0];
  const hours = today.hour;
  const dawnHour = hours[6];
  const morningHour = hours[9];
  const afternoonHour = hours[15];
  const nightHour = hours[21];

  return (
    <div className="weatherHighlightsCard">
      <div className="periodsSection">
        <div className="periodItem">
          <span className="periodLabel">dawn</span>
          <WeatherIcon
            condition={dawnHour?.condition?.text}
            className="periodIcon"
          />
          <span className="periodTemp">{Math.round(dawnHour?.temp_c ?? 0)}°C</span>
        </div>

        <div className="periodItem">
          <span className="periodLabel">morning</span>
          <WeatherIcon
            condition={morningHour?.condition?.text}
            className="periodIcon"
          />
          <span className="periodTemp">{Math.round(morningHour?.temp_c ?? 0)}°C</span>
        </div>

        <div className="periodItem">
          <span className="periodLabel">afternoon</span>
          <WeatherIcon
            condition={afternoonHour?.condition?.text}
            className="periodIcon"
          />
          <span className="periodTemp">{Math.round(afternoonHour?.temp_c ?? 0)}°C</span>
        </div>

        <div className="periodItem">
          <span className="periodLabel">night</span>
          <WeatherIcon
            condition={nightHour?.condition?.text}
            isNight
            className="periodIcon"
          />
          <span className="periodTemp">{Math.round(nightHour?.temp_c ?? 0)}°C</span>
        </div>
      </div>
    </div>
  );
}