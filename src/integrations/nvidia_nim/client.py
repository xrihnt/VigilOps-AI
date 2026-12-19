"""NVIDIA NIM API Client for LLM and VLM inference."""

import httpx
from typing import Any
import structlog

logger = structlog.get_logger()


class NIMClient:
    """Client for NVIDIA NIM (NVIDIA Inference Microservices)."""

    def __init__(self, api_key: str, base_url: str = "https://integrate.api.nvidia.com/v1"):
        self.api_key = api_key
        self.base_url = base_url
        self.headers = {
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
        }

    async def chat_completion(
        self,
        model: str,
        messages: list[dict[str, str]],
        temperature: float = 0.2,
        max_tokens: int = 2048,
        **kwargs,
    ) -> dict[str, Any]:
        """Send a chat completion request to NIM."""
        payload = {
            "model": model,
            "messages": messages,
            "temperature": temperature,
            "max_tokens": max_tokens,
            **kwargs,
        }

        async with httpx.AsyncClient() as client:
            response = await client.post(
                f"{self.base_url}/chat/completions",
                headers=self.headers,
                json=payload,
                timeout=60.0,
            )
            response.raise_for_status()
            return response.json()

    async def vision_analysis(
        self,
        model: str,
        image_base64: str,
        prompt: str,
        max_tokens: int = 1024,
    ) -> str:
        """Analyze an image using NVIDIA NIM VLM."""
        messages = [
            {
                "role": "user",
                "content": [
                    {"type": "text", "text": prompt},
                    {
                        "type": "image_url",
                        "image_url": {"url": f"data:image/png;base64,{image_base64}"},
                    },
                ],
            }
        ]

        result = await self.chat_completion(
            model=model,
            messages=messages,
            max_tokens=max_tokens,
        )

        return result["choices"][0]["message"]["content"]

    async def health_check(self) -> bool:
        """Check NIM API availability."""
        try:
            async with httpx.AsyncClient() as client:
                response = await client.get(
                    f"{self.base_url}/models",
                    headers=self.headers,
                    timeout=10.0,
                )
                return response.status_code == 200
        except Exception as e:
            logger.error("nim_health_check_failed", error=str(e))
            return False
