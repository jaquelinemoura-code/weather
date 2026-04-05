export interface WeatherCondition {
  text: string;
  icon: string;
}

export interface WeatherHour {
  temp_c: number;
  condition: WeatherCondition;
}

export interface WeatherForecast {
  location: {
    name: string;
    country: string;
    localtime: string;
  };
  current: {
    temp_c: number;
    feelslike_c: number;
    humidity: number;
    wind_kph: number;
    condition: {
      text: string;
      icon: string;
    };
  };
  forecast: {
    forecastday: {
      day: {
        mintemp_c: number;
        maxtemp_c: number;
      };
      astro: {
        sunrise: string;
        sunset: string;
      };
      hour: WeatherHour[];
    }[];
  };
}