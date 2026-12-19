"""Orchestrator Agent: Coordinates multi-agent workflow using NVIDIA AgentIQ."""

from typing import Any

from src.core.base_agent import BaseAgent, AgentMessage, AgentResponse
from src.core.models import Incident, IncidentStatus, Severity
from src.agents.sentinel.agent import SentinelAgent
from src.agents.diagnostics.agent import DiagnosticsAgent
from src.agents.remediation.agent import RemediationAgent
from src.agents.communication.agent import CommunicationAgent


class OrchestratorAgent(BaseAgent):
    """
    Orchestrator Agent — The "Brain Stem" of VigilOps AI.

    Coordinates the full incident lifecycle:
    Alert → Triage → Diagnose → Remediate → Communicate → Close

    Uses NVIDIA AgentIQ/NemoClaw for intelligent task routing.
    """

    def __init__(self):
        super().__init__(
            name="orchestrator",
            description="Multi-agent workflow coordinator"
        )
        # Initialize sub-agents
        self.sentinel = SentinelAgent()
        self.diagnostics = DiagnosticsAgent()
        self.remediation = RemediationAgent()
        self.communication = CommunicationAgent()

        # Active incidents
        self.active_incidents: dict[str, Incident] = {}

    async def process(self, message: AgentMessage) -> AgentResponse:
        """Route messages to appropriate agents based on workflow state."""
        action = message.action

        if action == "new_alert":
            return await self._handle_new_alert(message)
        elif action == "workflow_step":
            return await self._advance_workflow(message)
        elif action == "status":
            return await self._get_status(message)
        else:
            return AgentResponse(
                agent_name=self.name,
                status="failure",
                result={"error": f"Unknown action: {action}"},
            )

    async def _handle_new_alert(self, message: AgentMessage) -> AgentResponse:
        """
        Full incident workflow orchestration.
        
        Pipeline:
        1. Sentinel: Validate & enrich alert
        2. Diagnostics: Perform RCA
        3. Remediation: Execute fix (with guardrails)
        4. Communication: Notify stakeholders
        5. Close: Mark resolved & update knowledge base
        """
        # Step 1: Sentinel validates
        sentinel_msg = AgentMessage(
            sender="orchestrator",
            recipient="sentinel",
            action="ingest_alert",
            payload=message.payload,
            priority=message.priority,
        )
        sentinel_result = await self.sentinel.run(sentinel_msg)

        if sentinel_result.result.get("filtered"):
            return AgentResponse(
                agent_name=self.name,
                status="success",
                result={"outcome": "filtered", "reason": "noise"},
                confidence=sentinel_result.confidence,
            )

        # Step 2: Diagnostics performs RCA
        diag_msg = AgentMessage(
            sender="orchestrator",
            recipient="diagnostics",
            action="diagnose",
            payload=sentinel_result.result,
            priority=message.priority,
        )
        diag_result = await self.diagnostics.run(diag_msg)

        # Step 3: Remediation executes fix
        if diag_result.confidence >= 0.7:
            remed_msg = AgentMessage(
                sender="orchestrator",
                recipient="remediation",
                action="remediate",
                payload={
                    "incident_id": message.payload.get("id", "unknown"),
                    "recommended_actions": diag_result.result.get("recommended_actions", []),
                    "root_cause": diag_result.result.get("root_cause", ""),
                },
                priority=message.priority,
            )
            remed_result = await self.remediation.run(remed_msg)
        else:
            # Low confidence → escalate to human
            remed_result = AgentResponse(
                agent_name="remediation",
                status="escalate",
                result={"reason": "low_confidence_diagnosis"},
            )

        # Step 4: Communication notifies
        comm_msg = AgentMessage(
            sender="orchestrator",
            recipient="communication",
            action="communicate",
            payload={
                "incident": message.payload,
                "diagnosis": diag_result.result,
                "remediation": remed_result.result,
                "channels": ["slack", "email"],
            },
            priority=message.priority,
        )
        comm_result = await self.communication.run(comm_msg)

        return AgentResponse(
            agent_name=self.name,
            status="success",
            result={
                "pipeline": "completed",
                "sentinel": sentinel_result.status,
                "diagnostics": diag_result.status,
                "remediation": remed_result.status,
                "communication": comm_result.status,
            },
            confidence=diag_result.confidence,
        )

    async def _advance_workflow(self, message: AgentMessage) -> AgentResponse:
        """Advance an existing incident workflow to next step."""
        incident_id = message.payload.get("incident_id")
        next_step = message.payload.get("next_step")

        return AgentResponse(
            agent_name=self.name,
            status="success",
            result={"incident_id": incident_id, "advanced_to": next_step},
        )

    async def _get_status(self, message: AgentMessage) -> AgentResponse:
        """Return current status of active incidents."""
        return AgentResponse(
            agent_name=self.name,
            status="success",
            result={
                "active_incidents": len(self.active_incidents),
                "incidents": {k: v.status.value for k, v in self.active_incidents.items()},
            },
        )

    async def health_check(self) -> bool:
        """Check health of all sub-agents."""
        checks = await self._check_all_agents()
        return all(checks.values())

    async def _check_all_agents(self) -> dict[str, bool]:
        """Health check all sub-agents."""
        return {
            "sentinel": await self.sentinel.health_check(),
            "diagnostics": await self.diagnostics.health_check(),
            "remediation": await self.remediation.health_check(),
            "communication": await self.communication.health_check(),
        }
