function WeatherCard({ weather }) {

    if (!weather) return null;

    return (

        <div className="weather-card">

            <div className="weather-location">

                <h2>{weather.name}</h2>

                <p>
                    {weather.sys.country}
                </p>

            </div>

            <div className="weather-main">

                <img
                    src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
                    alt="Weather icon"
                />

                <h1>
                    {Math.round(weather.main.temp)}°C
                </h1>

            </div>

            <h3>
                {weather.weather[0].description}
            </h3>

            <p>
                Feels like {Math.round(weather.main.feels_like)}°C
            </p>

        </div>
    );
}

export default WeatherCard;