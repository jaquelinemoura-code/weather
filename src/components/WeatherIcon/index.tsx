import { getWeatherIcon } from "../../utils/getWeatherIcon";

interface WeatherIconProps {
  condition?: string;
  isNight?: boolean;
  className?: string;
}

export default function WeatherIcon({
  condition,
  isNight = false,
  className,
}: WeatherIconProps) {
  const Icon = getWeatherIcon(condition, isNight);

  return <Icon className={className} />;
}