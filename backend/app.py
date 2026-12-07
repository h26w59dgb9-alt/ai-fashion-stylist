import os
from dotenv import load_dotenv
from openai import OpenAI
from fastapi import FastAPI
from pydantic import BaseModel
from typing import Optional
from fastapi.middleware.cors import CORSMiddleware

load_dotenv()

API_KEY = os.getenv("YANDEX_API_KEY")
FOLDER_ID = os.getenv("YANDEX_FOLDER_ID")
AGENT_ID = os.getenv("YANDEX_AGENT_ID")

client = OpenAI(
    api_key=API_KEY,
    base_url="https://ai.api.cloud.yandex.net/v1",
    project=FOLDER_ID
)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:8000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str
    image: Optional[str] = None
    userId: str
    previous_response_id: Optional[str] = None  # ← Добавили поле для памяти

def get_stylist_response(
    user_message: str,
    image_data_url: Optional[str] = None,
    prev_id: Optional[str] = None
) -> tuple[str, str]:
    try:
        if image_data_url:
            # Формируем мультимодальный ввод
            input_content = [
                {
                    "role": "user",
                    "content": [
                        {"type": "input_text", "text": user_message},
                        {
                            "type": "input_image",
                            "image_url": image_data_url  # Отправляем как есть (data URL)
                        }
                    ]
                }
            ]
        else:
            # Обычный текстовый запрос
            input_content = user_message

        # Формируем аргументы для API
        api_kwargs = {
            "prompt": {"id": AGENT_ID},
            "input": input_content,
        }

        # Если есть ID предыдущего ответа, добавляем его для памяти
        if prev_id:
            api_kwargs["previous_response_id"] = prev_id

        # Единый вызов через ID агента
        response = client.responses.create(**api_kwargs)
        
        # Возвращаем текст ответа и ID для следующего запроса
        return response.output_text, response.id

    except Exception as e:
        print(f"Ошибка при запросе к ИИ: {e}")
        if hasattr(e, 'response') and e.response is not None:
            print(f"Детали ответа: {e.response.text}")
        return "Извини, не могу обработать запрос. Попробуй позже!", ""

@app.post("/api/chat")
async def chat_with_stylist(request: ChatRequest):
    answer, response_id = get_stylist_response(
        request.message,
        request.image,
        request.previous_response_id
    )
    # Возвращаем ID на фронтенд, чтобы он его сохранил
    return {"success": True, "reply": answer, "response_id": response_id}

@app.get("/api/health")
async def health():
    return {"status": "ok"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=3000)