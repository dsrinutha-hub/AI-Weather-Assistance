import {
    Droplets,
    Wind,
    Gauge,
    Eye,
    Thermometer
} from "lucide-react";

function WeatherDetails({ weather }) {

    if (!weather) return null;

    const details = [

        {
            title: "Humidity",
            value: `${weather.main.humidity}%`,
            icon: <Droplets />
        },

        {
            title: "Wind Speed",
            value: `${weather.wind.speed} m/s`,
            icon: <Wind />
        },

        {
            title: "Pressure",
            value: `${weather.main.pressure} hPa`,
            icon: <Gauge />
        },

        {
            title: "Visibility",
            value: `${(weather.visibility / 1000).toFixed(1)} km`,
            icon: <Eye />
        },

        {
            title: "Feels Like",
            value: `${Math.round(weather.main.feels_like)}°C`,
            icon: <Thermometer />
        }

    ];

    return (

        <div className="details-container">

            <h2>Weather Details</h2>

            <div className="details-grid">

                {details.map((item, index) => (

                    <div className="detail-card" key={index}>

                        {item.icon}

                        <p>{item.title}</p>

                        <h3>{item.value}</h3>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default WeatherDetails;