from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
import requests
import os

load_dotenv()

app = Flask(__name__)

CORS(app, origins=["http://localhost:5173"])

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

@app.route("/")
def home():
    return jsonify({
        "message": "AI Weather Assistant Backend Running"
    })


@app.route("/api/ai-assistant", methods=["POST"])
def ai_assistant():

    try:

        data = request.get_json()

        question = data.get("question")
        weather = data.get("weather")

        if not question or not weather:
            return jsonify({
                "error": "Question and weather information are required"
            }), 400

        prompt = f"""
        You are an intelligent AI Weather Assistant.

        Current Weather Information:

        City: {weather.get('city')}
        Temperature: {weather.get('temperature')} Celsius
        Condition: {weather.get('condition')}
        Humidity: {weather.get('humidity')}%
        Wind Speed: {weather.get('wind')} m/s
        Feels Like: {weather.get('feels_like')} Celsius

        User Question:
        {question}

        Instructions:
        1. Answer based on the provided weather information.
        2. Give practical recommendations.
        3. Keep answers simple and friendly.
        4. If the question needs information not provided,
           clearly mention that limitation.
        5. Do not invent weather forecasts.
        """

        url = (
            "https://generativelanguage.googleapis.com/v1beta/"
            "models/gemini-2.5-flash:generateContent"
        )

        response = requests.post(
            url,
            params={"key": GEMINI_API_KEY},
            json={
                "contents": [
                    {
                        "parts": [
                            {"text": prompt}
                        ]
                    }
                ]
            },
            timeout=30
        )

        result = response.json()

        if response.status_code != 200:
            return jsonify({
                "error": result.get("error", {}).get(
                    "message", "AI service unavailable"
                )
            }), response.status_code

        answer = result["candidates"][0]["content"]["parts"][0]["text"]

        return jsonify({
            "answer": answer
        })

    except requests.RequestException:
        return jsonify({
            "error": "Unable to connect to AI service"
        }), 502

    except (KeyError, IndexError, TypeError):
        return jsonify({
            "error": "Unable to generate an AI response"
        }), 502

    except Exception:
        return jsonify({
            "error": "Something went wrong"
        }), 500


if __name__ == "__main__":
    app.run(debug=True, port=5000)