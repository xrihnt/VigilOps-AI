<div align="center">

# 🤖 VigilOps AI

**Multimodal Enterprise IT Operations Agent — Powered by NVIDIA Agentic AI Stack**

<a href="#-track-a-agentic-workflows">🏆 Track A</a> •
<a href="#-architecture">🏗️ Architecture</a> •
<a href="#-quick-start">🚀 Quick Start</a> •
<a href="#-demo">🎬 Demo</a> •
<a href="#-project-structure">📁 Structure</a> •
<a href="#-tech-stack">🛠️ Tech Stack</a> •
<a href="#-author">👤 Author</a>

<br/>

![NVIDIA NIM](https://img.shields.io/badge/NVIDIA-NIM-76B900?style=for-the-badge&logo=nvidia)
![NVIDIA NeMo Guardrails](https://img.shields.io/badge/NVIDIA-NeMo_Guardrails-76B900?style=for-the-badge&logo=nvidia)
![NVIDIA RIVA](https://img.shields.io/badge/NVIDIA-RIVA-76B900?style=for-the-badge&logo=nvidia)
![NVIDIA AgentIQ](https://img.shields.io/badge/NVIDIA-AgentIQ-76B900?style=for-the-badge&logo=nvidia)
![Python](https://img.shields.io/badge/Python-3.11+-3776AB?style=for-the-badge&logo=python&logoColor=white)

</div>

---

## 🎯 Track A: Agentic Workflows

> **India Agentic AI Open Hackathon 2026** | NVIDIA × OpenACC  
> **June 26 – July 25, 2026** | **Final: Bangalore, July 24–25**

VigilOps AI is a **multi-agent AIOps system** that autonomously detects, diagnoses, and resolves enterprise IT incidents using multimodal inputs (logs, metrics, screenshots, voice alerts) — built on NVIDIA's agentic AI stack.

---

## 🔥 Problem Statement

Enterprise IT operations teams face:

| Challenge | Impact |
|-----------|--------|
| **Alert fatigue** | 1000s of daily alerts, 90%+ are noise |
| **Slow MTTR** | Average 4+ hours to resolve critical incidents |
| **Knowledge silos** | Runbooks scattered across wikis, Slack threads, and tribal knowledge |
| **Dashboard blindness** | Critical visual patterns missed in Grafana/Datadog panels |
| **After-hours gaps** | 3 AM incidents escalated to exhausted on-call engineers |

**VigilOps AI solves this with autonomous, guardrailed multi-agent workflows.**

---

## 🏗️ Architecture

```text
┌──────────────────────────────────────────────────────────────────────┐
│                       VigilOps AI Orchestrator                        │
│                    (NVIDIA AgentIQ / NemoClaw)                        │
├──────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌─────────────┐  ┌──────────────┐  ┌──────────────┐  ┌───────────┐ │
│  │  🔍 Sentinel │  │ 🧠 Diagnostics│  │ 🔧 Remediation│  │ 💬 Comms  │ │
│  │    Agent     │  │    Agent      │  │    Agent      │  │  Agent    │ │
│  ├─────────────┤  ├──────────────┤  ├──────────────┤  ├───────────┤ │
│  │ • Log Watch  │  │ • RCA Engine  │  │ • Runbook Exec│  │ • Slack   │ │
│  │ • Metric Mon │  │ • Correlation │  │ • K8s Actions │  │ • Teams   │ │
│  │ • Vision OCR │  │ • RAG Memory  │  │ • Ansible     │  │ • Voice   │ │
│  │ • APM Ingest │  │ • Chain-of-   │  │ • Terraform   │  │ • Reports │ │
│  │              │  │   Thought     │  │ • Guardrails  │  │           │ │
│  └──────┬──────┘  └──────┬───────┘  └──────┬───────┘  └─────┬─────┘ │
│         │                │                  │                │        │
├─────────┴────────────────┴──────────────────┴────────────────┴───────┤
│                        NVIDIA AI Foundation                           │
├──────────────────────────────────────────────────────────────────────┤
│  NIM (LLM)  │  NIM (VLM)  │  NeMo Guardrails  │  RIVA TTS/ASR     │
│  Nemotron   │  NeVA/LLaVA │  Safety Rails     │  Voice Alerts      │
└──────────────────────────────────────────────────────────────────────┘
```

### Agent Responsibilities

| Agent | Purpose | NVIDIA Tech | Input | Output |
|-------|---------|-------------|-------|--------|
| **🔍 Sentinel** | Real-time monitoring & anomaly detection | NIM VLM (dashboard vision) | Logs, metrics, screenshots | Structured alerts |
| **🧠 Diagnostics** | Root cause analysis & correlation | NIM LLM (Nemotron-4) | Alerts + historical context | RCA findings |
| **🔧 Remediation** | Safe automated incident resolution | NeMo Guardrails | RCA + runbooks | Fix actions |
| **💬 Communication** | Stakeholder updates & escalation | RIVA TTS + NIM LLM | Incident context | Reports, voice calls |
| **📊 Orchestrator** | Workflow coordination & routing | AgentIQ / NemoClaw | All agent outputs | Task delegation |

---

## 🚀 Quick Start

### Prerequisites

- Python 3.11+
- NVIDIA API Key (from [build.nvidia.com](https://build.nvidia.com))
- Docker & Docker Compose (optional, for local deployment)

### Installation

```bash
# Clone the repository
git clone https://github.com/xrihnt/VigilOps-AI.git
cd VigilOps-AI

# Create virtual environment
python -m venv .venv
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Set up environment
cp .env.example .env
# Edit .env with your NVIDIA API key
```

### Run

```bash
# Start the orchestrator
python -m src.agents.orchestrator.main

# Or use Docker Compose
docker-compose up -d
```

---

## 🎬 Demo

### Scenario: "3 AM Telecom Network Outage"

A telecom core network node shows sudden packet loss at 3 AM.

1. **Sentinel Agent** detects anomaly in Grafana dashboard (vision) + Prometheus alert
2. **Diagnostics Agent** correlates with syslogs → identifies BGP route flap from recent config change
3. **Remediation Agent** auto-reverts network config via Ansible playbook (with human-approval guardrail)
4. **Communication Agent** generates RCA report + voice-calls NOC lead with context
5. **Orchestrator** validates service recovery → closes incident → updates knowledge base

> **Result:** MTTR reduced from **4 hours → 12 minutes** 🚀

---

## 📁 Project Structure

```text
VigilOps-AI/
├── src/
│   ├── agents/
│   │   ├── sentinel/          # Monitoring & anomaly detection agent
│   │   ├── diagnostics/       # Root cause analysis agent
│   │   ├── remediation/       # Auto-remediation agent
│   │   ├── communication/     # Notification & reporting agent
│   │   └── orchestrator/      # Multi-agent coordinator
│   ├── core/                  # Shared core utilities
│   ├── integrations/
│   │   ├── nvidia_nim/        # NVIDIA NIM API client
│   │   ├── nvidia_riva/       # NVIDIA RIVA TTS/ASR
│   │   ├── nvidia_guardrails/ # NeMo Guardrails config
│   │   └── observability/     # Prometheus, Grafana, PagerDuty
│   ├── config/                # Configuration files
│   └── utils/                 # Helper utilities
├── tests/                     # Unit & integration tests
├── deployment/
│   ├── docker/                # Dockerfiles
│   └── k8s/                   # Kubernetes manifests
├── docs/
│   ├── architecture/          # Architecture diagrams
│   └── pitch-deck/            # Hackathon presentation
├── scripts/                   # Setup & utility scripts
├── examples/                  # Example configurations
└── data/                      # Sample data for demos
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **LLM Inference** | NVIDIA NIM (Nemotron-4-340B, Llama-3.1-70B) |
| **Vision** | NVIDIA NIM VLM (NeVA / LLaVA-Next) |
| **Guardrails** | NVIDIA NeMo Guardrails |
| **Voice** | NVIDIA RIVA (TTS + ASR) |
| **Orchestration** | NVIDIA AgentIQ / NemoClaw |
| **Agent Framework** | LangGraph + Custom Multi-Agent Protocol |
| **Vector Store** | Milvus (incident memory / RAG) |
| **Observability** | Prometheus, Grafana, OpenTelemetry |
| **Infrastructure** | Kubernetes, Docker, Terraform |

---

## 🏆 Hackathon Submission

| Field | Details |
|-------|---------|
| **Track** | A — Agentic Workflows |
| **Team** | Arihant Jain |
| **Event** | India Agentic AI Open Hackathon 2026 (NVIDIA × OpenACC) |

### Key Differentiators

1. **🖼️ "Eyes on the Dashboard"** — Vision agent reads Grafana screenshots (no API integration needed)
2. **🛡️ Self-Healing with Safety** — NeMo Guardrails ensures no destructive action without approval
3. **🧠 Incident Memory** — RAG over past incidents for faster diagnosis
4. **🗣️ Voice-First Escalation** — RIVA-powered voice call to on-call with full context
5. **📡 Telecom Domain Focus** — Optimized for network operations (BGP, MPLS, 5G core)

---

## 📊 Impact Metrics (Target)

| Metric | Before | After VigilOps AI |
|--------|--------|-------------------|
| MTTR | 4+ hours | < 15 minutes |
| Alert noise | 90%+ false positives | < 10% (intelligent filtering) |
| Manual runbook execution | 100% | 80% automated |
| After-hours escalation | Every incident | Only critical (human-in-loop) |
| RCA documentation | Often skipped | Auto-generated every time |

---

## 🤝 Contributing

This project is under active development for the hackathon. Contributions welcome!

```bash
# Run tests
pytest tests/ -v

# Run linting
ruff check src/
```

---

## 📝 License

MIT License — see [LICENSE](LICENSE) for details.

---

## 👤 Author

**Arihant Jain** — [@xrihnt](https://github.com/xrihnt)  
Project Author | VigilOps AI

---

<div align="center">

**Built with 💚 using NVIDIA AI Stack**

</div>
