import type { IconType } from "react-icons";
import {
  IoMoonOutline,
  IoPartlySunnyOutline,
  IoRainyOutline,
  IoSnowOutline,
  IoCloudOutline,
} from "react-icons/io5";
import { WiFog } from "react-icons/wi";

export function getWeatherIcon(
  condition?: string,
  isNight = false
): IconType {
  const normalizedCondition = condition?.toLowerCase() ?? "";

  if (normalizedCondition.includes("sunny")) {
    return IoPartlySunnyOutline;
  }

  if (normalizedCondition.includes("clear")) {
    return isNight ? IoMoonOutline : IoPartlySunnyOutline;
  }

  if (
    normalizedCondition.includes("rain") ||
    normalizedCondition.includes("drizzle")
  ) {
    return IoRainyOutline;
  }

  if (
    normalizedCondition.includes("snow") ||
    normalizedCondition.includes("sleet") ||
    normalizedCondition.includes("ice")
  ) {
    return IoSnowOutline;
  }

  if (
    normalizedCondition.includes("mist") ||
    normalizedCondition.includes("fog") ||
    normalizedCondition.includes("haze")
  ) {
    return WiFog;
  }

  if (
    normalizedCondition.includes("cloud") ||
    normalizedCondition.includes("overcast")
  ) {
    return IoCloudOutline;
  }

  return isNight ? IoMoonOutline : IoPartlySunnyOutline;
}