import { useEffect, useState } from "react";

import {
    CloudSun,
    RefreshCw
} from "lucide-react";

import SearchBar from "./components/SearchBar";

import WeatherCard from "./components/WeatherCard";

import WeatherDetails from "./components/WeatherDetails";

import AIAssistant from "./components/AIAssistant";

import { getWeather } from "./services/api";

import "./App.css";


function App() {

    const [city, setCity] = useState("Hyderabad");

    const [weather, setWeather] = useState(null);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");


    const searchWeather = async (searchCity = city) => {

        if (!searchCity.trim()) {

            setError("Please enter a city name");

            return;

        }

        try {

            setLoading(true);

            setError("");

            const data = await getWeather(searchCity);

            setWeather(data);

            setCity(data.name);

        }

        catch (err) {

            setError(
                err.response?.status === 404
                    ? "City not found. Please enter a valid city."
                    : "Unable to fetch weather. Check your API key and internet connection."
            );

        }

        finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        searchWeather("Hyderabad");

    }, []);


    return (

        <div className="app">

            <header className="navbar">

                <div className="logo">

                    <CloudSun size={32} />

                    <h2>WeatherAI</h2>

                </div>

                <span>Smart Weather Experience</span>

            </header>


            <main className="main-container">

                <section className="welcome">

                    <h1>Weather Dashboard</h1>

                    <p>
                        Discover weather conditions with your AI assistant.
                    </p>

                </section>


                <SearchBar
                    city={city}
                    setCity={setCity}
                    searchWeather={() => searchWeather()}
                />


                {error && (

                    <div className="error">
                        {error}
                    </div>

                )}


                {loading && (

                    <div className="loading">
                        <RefreshCw className="spin" />
                        <p>Fetching weather...</p>
                    </div>

                )}


                {!loading && weather && (

                    <>

                        <WeatherCard weather={weather} />

                        <WeatherDetails weather={weather} />

                        <AIAssistant weather={weather} />

                    </>

                )}

            </main>


            <footer>

                <p>
                    WeatherAI © 2026 | Powered by OpenWeather & Gemini AI
                </p>

            </footer>

        </div>

    );

}

export default App;