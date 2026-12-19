"""Base agent class for all VigilOps AI agents."""

from abc import ABC, abstractmethod
from typing import Any
from pydantic import BaseModel
import structlog

logger = structlog.get_logger()


class AgentMessage(BaseModel):
    """Standard message format between agents."""
    sender: str
    recipient: str
    action: str
    payload: dict[str, Any]
    priority: str = "medium"  # low, medium, high, critical
    correlation_id: str | None = None


class AgentResponse(BaseModel):
    """Standard response from an agent."""
    agent_name: str
    status: str  # success, failure, escalate, pending
    result: dict[str, Any]
    next_action: str | None = None
    confidence: float = 0.0


class BaseAgent(ABC):
    """Base class for all VigilOps AI agents."""

    def __init__(self, name: str, description: str):
        self.name = name
        self.description = description
        self.logger = logger.bind(agent=name)

    @abstractmethod
    async def process(self, message: AgentMessage) -> AgentResponse:
        """Process an incoming message and return a response."""
        ...

    @abstractmethod
    async def health_check(self) -> bool:
        """Check if the agent is healthy and ready."""
        ...

    async def pre_process(self, message: AgentMessage) -> AgentMessage:
        """Pre-processing hook (logging, validation)."""
        self.logger.info("processing_message", action=message.action, sender=message.sender)
        return message

    async def post_process(self, response: AgentResponse) -> AgentResponse:
        """Post-processing hook (logging, metrics)."""
        self.logger.info(
            "agent_response",
            status=response.status,
            confidence=response.confidence,
        )
        return response

    async def run(self, message: AgentMessage) -> AgentResponse:
        """Full execution pipeline: pre-process → process → post-process."""
        message = await self.pre_process(message)
        response = await self.process(message)
        response = await self.post_process(response)
        return response
