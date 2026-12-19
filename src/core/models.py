"""Data models for VigilOps AI."""

from datetime import datetime
from enum import Enum
from pydantic import BaseModel, Field
from typing import Any


class Severity(str, Enum):
    """Incident severity levels."""
    CRITICAL = "critical"
    HIGH = "high"
    MEDIUM = "medium"
    LOW = "low"
    INFO = "info"


class IncidentStatus(str, Enum):
    """Incident lifecycle states."""
    DETECTED = "detected"
    TRIAGING = "triaging"
    DIAGNOSING = "diagnosing"
    REMEDIATING = "remediating"
    RESOLVED = "resolved"
    ESCALATED = "escalated"


class AlertSource(str, Enum):
    """Alert source types."""
    PROMETHEUS = "prometheus"
    GRAFANA = "grafana"
    PAGERDUTY = "pagerduty"
    CLOUDWATCH = "cloudwatch"
    CUSTOM = "custom"


class Alert(BaseModel):
    """Incoming alert from monitoring systems."""
    id: str
    source: AlertSource
    title: str
    description: str
    severity: Severity
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    labels: dict[str, str] = {}
    annotations: dict[str, str] = {}
    raw_data: dict[str, Any] = {}


class Incident(BaseModel):
    """Full incident record."""
    id: str
    title: str
    description: str
    severity: Severity
    status: IncidentStatus = IncidentStatus.DETECTED
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    resolved_at: datetime | None = None
    alerts: list[Alert] = []
    root_cause: str | None = None
    remediation_steps: list[str] = []
    timeline: list[dict[str, Any]] = []
    affected_services: list[str] = []
    assigned_to: str | None = None
    rca_report: str | None = None


class DiagnosticResult(BaseModel):
    """Result from diagnostics agent."""
    incident_id: str
    root_cause: str
    confidence: float
    evidence: list[str]
    similar_incidents: list[str] = []
    recommended_actions: list[str]


class RemediationAction(BaseModel):
    """A remediation action to execute."""
    id: str
    type: str  # kubectl, ansible, terraform, script
    description: str
    command: str
    requires_approval: bool = True
    risk_level: Severity = Severity.MEDIUM
    rollback_command: str | None = None
    timeout_seconds: int = 300
