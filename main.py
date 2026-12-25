import os
from dotenv import load_dotenv
from google import genai

load_dotenv()

API_KEY = os.getenv("GEMINI_API_KEY")

if not API_KEY:
    print("BLAD: Nie znaleziono klucza API!")
else:
    try:
        client = genai.Client(api_key=API_KEY)

        response = client.models.generate_content(
           model="gemini-3.5-flash-lite",
            contents="Napisz po polsku jedno zdanie na powitanie aplikacji AI Relacje."
        )

        print("\nOdpowiedz Gemini:")
        print(response.text)

    except Exception as e:
        print("\nWystapil blad:")
        print(e)