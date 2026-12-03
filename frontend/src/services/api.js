import axios from "axios";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

const BASE_URL = "https://api.openweathermap.org/data/2.5";

export const getWeather = async (city) => {

    const response = await axios.get(
        `${BASE_URL}/weather`,
        {
            params: {
                q: city,
                appid: API_KEY,
                units: "metric"
            }
        }
    );

    return response.data;
};


export const askAI = async (question, weather) => {

    const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/ai-assistant`,
        {
            question,
            weather
        }
    );

    return response.data.answer;
};