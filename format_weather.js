const weather = items[0].json;

function formatTime(timestamp, timezoneOffset) {
    const date = new Date((timestamp + timezoneOffset) * 1000);
    return date.toISOString().substr(11, 5);
}

const city = weather.name;
const temp = weather.main.temp.toFixed(1);
const tempMin = weather.main.temp_min.toFixed(1);
const tempMax = weather.main.temp_max.toFixed(1);
const feelsLike = weather.main.feels_like.toFixed(1);
const description = weather.weather[0].description;
const rain = weather.rain ? weather.rain["1h"] : 0;
const windSpeed = weather.wind.speed.toFixed(1);
const windDeg = weather.wind.deg;
const clouds = weather.clouds.all;
const sunrise = formatTime(weather.sys.sunrise, weather.timezone);
const sunset = formatTime(weather.sys.sunset, weather.timezone);

const message = `Weather in ${city}:
🌡 Temperature: ${temp}°C (feels like: ${feelsLike}°C)
📉 Min: ${tempMin}°C, 📈 Max: ${tempMax}°C
🌧 Precipitation: ${description}, ${rain} mm in the last hour
💨 Wind: ${windSpeed} m/s, direction ${windDeg}°
☁️ Cloudiness: ${clouds}%
🌅 Sunrise: ${sunrise}
🌇 Sunset: ${sunset}`;

return [{ json: { message } }];
