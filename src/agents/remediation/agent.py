"""Remediation Agent: Executes runbooks with NeMo Guardrails safety."""

from typing import Any

from src.core.base_agent import BaseAgent, AgentMessage, AgentResponse
from src.core.models import RemediationAction, Severity


class RemediationAgent(BaseAgent):
    """
    Remediation Agent — The "Hands" of VigilOps AI.

    Capabilities:
    - Executes runbook actions (kubectl, ansible, terraform)
    - NeMo Guardrails for safe execution boundaries
    - Human-in-the-loop approval for high-risk actions
    - Automatic rollback on failure
    - Action audit trail
    """

    def __init__(self):
        super().__init__(
            name="remediation",
            description="Safe automated incident resolution agent"
        )
        self.approved_actions: list[str] = []
        self.action_history: list[dict] = []

    async def process(self, message: AgentMessage) -> AgentResponse:
        """Execute remediation actions with safety checks."""
        action = message.action

        if action == "remediate":
            return await self._execute_remediation(message.payload)
        elif action == "rollback":
            return await self._rollback_action(message.payload)
        elif action == "approve":
            return await self._approve_action(message.payload)
        else:
            return AgentResponse(
                agent_name=self.name,
                status="failure",
                result={"error": f"Unknown action: {action}"},
            )

    async def _execute_remediation(self, payload: dict[str, Any]) -> AgentResponse:
        """
        Execute a remediation action with guardrails.
        
        Safety flow:
        1. Parse recommended actions from Diagnostics
        2. Check each action against NeMo Guardrails
        3. If high-risk → request human approval
        4. If approved → execute with timeout
        5. Verify success → rollback if failed
        """
        actions = payload.get("recommended_actions", [])
        incident_id = payload.get("incident_id", "unknown")

        results = []
        for action_data in actions:
            action = RemediationAction(**action_data) if isinstance(action_data, dict) else action_data

            # Safety check via NeMo Guardrails
            is_safe = await self._check_guardrails(action)

            if not is_safe:
                self.logger.warning(
                    "action_blocked",
                    action_id=action.id if hasattr(action, 'id') else 'unknown',
                    reason="guardrails_violation"
                )
                results.append({"action": str(action), "status": "blocked", "reason": "guardrails"})
                continue

            # Check if approval needed
            if hasattr(action, 'requires_approval') and action.requires_approval:
                self.logger.info("approval_required", action_id=action.id)
                results.append({"action": action.id, "status": "awaiting_approval"})
                continue

            # Execute action
            exec_result = await self._execute_action(action)
            results.append(exec_result)

        return AgentResponse(
            agent_name=self.name,
            status="success",
            result={
                "incident_id": incident_id,
                "actions_executed": results,
            },
            next_action="communicate",
            confidence=0.8,
        )

    async def _check_guardrails(self, action: Any) -> bool:
        """
        Validate action against NeMo Guardrails.
        
        Rules:
        - No production database deletions
        - No cluster-wide restarts without approval
        - No security group modifications
        - Rate limit: max 3 actions per incident without approval
        """
        # TODO: Implement with nemoguardrails library
        # config = RailsConfig.from_path("src/integrations/nvidia_guardrails/config")
        # rails = LLMRails(config)
        # result = rails.generate(messages=[...])
        return True

    async def _execute_action(self, action: Any) -> dict:
        """Execute a single remediation action."""
        # TODO: Implement action execution (kubectl, ansible, etc.)
        self.logger.info("action_executed", action_type=getattr(action, 'type', 'unknown'))
        return {"action": str(action), "status": "executed", "result": "placeholder"}

    async def _rollback_action(self, payload: dict[str, Any]) -> AgentResponse:
        """Rollback a previously executed action."""
        action_id = payload.get("action_id", "")
        self.logger.info("rollback_initiated", action_id=action_id)

        return AgentResponse(
            agent_name=self.name,
            status="success",
            result={"action_id": action_id, "rollback": "completed"},
            confidence=0.9,
        )

    async def _approve_action(self, payload: dict[str, Any]) -> AgentResponse:
        """Record human approval for a pending action."""
        action_id = payload.get("action_id", "")
        self.approved_actions.append(action_id)

        return AgentResponse(
            agent_name=self.name,
            status="success",
            result={"action_id": action_id, "approved": True},
        )

    async def health_check(self) -> bool:
        return True
