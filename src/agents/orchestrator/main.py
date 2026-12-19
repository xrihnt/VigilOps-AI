"""Main entry point for VigilOps AI."""

import asyncio
import structlog
from rich.console import Console
from rich.panel import Panel

from src.agents.orchestrator.agent import OrchestratorAgent
from src.core.base_agent import AgentMessage

console = Console()
logger = structlog.get_logger()


async def demo_workflow():
    """Demo: Simulate a 3 AM network outage incident."""
    console.print(Panel.fit(
        "[bold green]🤖 VigilOps AI — Multimodal Enterprise IT Operations Agent[/]\n"
        "[dim]Powered by NVIDIA Agentic AI Stack[/]",
        border_style="green",
    ))

    orchestrator = OrchestratorAgent()

    # Simulate incoming alert
    alert_payload = {
        "id": "alert-001",
        "source": "prometheus",
        "title": "High Packet Loss on Core Router",
        "description": "Core router bgp-pe-01 showing 45% packet loss on interface Gi0/0/1. "
                      "BGP session to peer 10.0.0.1 flapping. Started after config push at 02:45 UTC.",
        "severity": "critical",
        "labels": {
            "service": "network-core",
            "device": "bgp-pe-01",
            "region": "ap-south-1",
        },
        "annotations": {
            "runbook": "https://wiki.internal/runbooks/bgp-flap",
            "dashboard": "https://grafana.internal/d/network-core",
        },
    }

    console.print("\n[bold red]🚨 ALERT RECEIVED[/]")
    console.print(f"   Title: {alert_payload['title']}")
    console.print(f"   Severity: {alert_payload['severity'].upper()}")
    console.print(f"   Description: {alert_payload['description']}")

    # Run the full pipeline
    message = AgentMessage(
        sender="monitoring",
        recipient="orchestrator",
        action="new_alert",
        payload=alert_payload,
        priority="critical",
    )

    console.print("\n[bold cyan]⚡ Running VigilOps AI Pipeline...[/]\n")

    result = await orchestrator.run(message)

    console.print(f"\n[bold green]✅ Pipeline Complete[/]")
    console.print(f"   Status: {result.status}")
    console.print(f"   Confidence: {result.confidence:.0%}")
    console.print(f"   Results: {result.result}")


if __name__ == "__main__":
    asyncio.run(demo_workflow())
