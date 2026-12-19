const path = require("path");
const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const { FaRobot, FaEye, FaBrain, FaWrench, FaComments, FaNetworkWired, FaShieldAlt, FaChartLine, FaUsers, FaClock, FaCheckCircle, FaExclamationTriangle, FaRocket, FaServer, FaCloud, FaMicrophone } = require("react-icons/fa");

// --- Color Palette: NVIDIA Green + Dark Tech ---
const COLORS = {
  nvGreen: "76B900",
  darkBg: "1A1A2E",
  deepNavy: "16213E",
  mediumBg: "0F3460",
  white: "FFFFFF",
  lightGray: "E8E8E8",
  dimText: "B0B0B0",
  accent: "76B900",
  warning: "FF6B35",
  highlight: "00D4AA",
  gridLine: "2A2A4E",
};

// Helper: render react-icon to base64 PNG
function renderIconSvg(IconComponent, color = "#FFFFFF", size = 256) {
  return ReactDOMServer.renderToStaticMarkup(
    React.createElement(IconComponent, { color, size: String(size) })
  );
}

async function iconToBase64Png(IconComponent, color, size = 256) {
  const svg = renderIconSvg(IconComponent, color, size);
  const pngBuffer = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + pngBuffer.toString("base64");
}

// Helper: fresh shadow factory
const makeShadow = () => ({ type: "outer", blur: 8, offset: 3, color: "000000", opacity: 0.3, angle: 135 });

async function createDeck() {
  let pres = new pptxgen();
  pres.layout = "LAYOUT_16x9";
  pres.author = "Arihant Jain";
  pres.title = "VigilOps AI — India Agentic AI Open Hackathon 2026";

  // Pre-render icons
  const icons = {
    robot: await iconToBase64Png(FaRobot, "#76B900"),
    eye: await iconToBase64Png(FaEye, "#76B900"),
    brain: await iconToBase64Png(FaBrain, "#76B900"),
    wrench: await iconToBase64Png(FaWrench, "#76B900"),
    comments: await iconToBase64Png(FaComments, "#76B900"),
    network: await iconToBase64Png(FaNetworkWired, "#76B900"),
    shield: await iconToBase64Png(FaShieldAlt, "#76B900"),
    chart: await iconToBase64Png(FaChartLine, "#76B900"),
    users: await iconToBase64Png(FaUsers, "#FFFFFF"),
    clock: await iconToBase64Png(FaClock, "#FF6B35"),
    check: await iconToBase64Png(FaCheckCircle, "#76B900"),
    warning: await iconToBase64Png(FaExclamationTriangle, "#FF6B35"),
    rocket: await iconToBase64Png(FaRocket, "#00D4AA"),
    server: await iconToBase64Png(FaServer, "#76B900"),
    cloud: await iconToBase64Png(FaCloud, "#76B900"),
    mic: await iconToBase64Png(FaMicrophone, "#76B900"),
  };

  // ======================= SLIDE 1: Title =======================
  let slide1 = pres.addSlide();
  slide1.background = { color: COLORS.darkBg };

  slide1.addImage({ data: icons.robot, x: 4.5, y: 0.4, w: 1.0, h: 1.0 });

  slide1.addText("VigilOps AI", {
    x: 0.5, y: 1.5, w: 9, h: 1.2,
    fontSize: 48, fontFace: "Arial Black", color: COLORS.white,
    align: "center", bold: true,
  });

  slide1.addText("Multimodal Enterprise IT Operations Agent", {
    x: 0.5, y: 2.6, w: 9, h: 0.6,
    fontSize: 20, fontFace: "Calibri", color: COLORS.highlight,
    align: "center",
  });

  slide1.addText("Powered by NVIDIA Agentic AI Stack", {
    x: 0.5, y: 3.2, w: 9, h: 0.5,
    fontSize: 14, fontFace: "Calibri", color: COLORS.dimText,
    align: "center", italic: true,
  });

  // Bottom info
  slide1.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 4.6, w: 10, h: 1.025,
    fill: { color: COLORS.mediumBg },
  });

  slide1.addText([
    { text: "India Agentic AI Open Hackathon 2026", options: { bold: true, breakLine: true } },
    { text: "Track A: Agentic Workflows  |  NVIDIA × OpenACC", options: { breakLine: true } },
    { text: "Team: Arihant Jain  |  @xrihnt" },
  ], {
    x: 0.5, y: 4.7, w: 9, h: 0.9,
    fontSize: 12, fontFace: "Calibri", color: COLORS.lightGray,
    align: "center", valign: "middle",
  });

  // ======================= SLIDE 2: Problem =======================
  let slide2 = pres.addSlide();
  slide2.background = { color: COLORS.deepNavy };

  slide2.addImage({ data: icons.warning, x: 0.4, y: 0.3, w: 0.5, h: 0.5 });
  slide2.addText("The Problem", {
    x: 1.0, y: 0.3, w: 8, h: 0.6,
    fontSize: 32, fontFace: "Arial Black", color: COLORS.white, margin: 0,
  });

  const problems = [
    { stat: "1000+", desc: "Daily alerts → 90% are noise (Alert Fatigue)" },
    { stat: "4+ hrs", desc: "Average MTTR for critical incidents" },
    { stat: "3 AM", desc: "Outages escalated to exhausted on-call engineers" },
    { stat: "80%", desc: "Runbooks scattered, tribal knowledge lost" },
    { stat: "$50B+", desc: "AIOps market — massive enterprise demand" },
  ];

  problems.forEach((p, i) => {
    const y = 1.2 + i * 0.85;
    slide2.addShape(pres.shapes.RECTANGLE, {
      x: 0.5, y: y, w: 9, h: 0.7,
      fill: { color: COLORS.mediumBg },
      shadow: makeShadow(),
    });
    slide2.addText(p.stat, {
      x: 0.7, y: y + 0.05, w: 1.5, h: 0.6,
      fontSize: 20, fontFace: "Arial Black", color: COLORS.warning, bold: true,
      valign: "middle",
    });
    slide2.addText(p.desc, {
      x: 2.3, y: y + 0.05, w: 7, h: 0.6,
      fontSize: 14, fontFace: "Calibri", color: COLORS.lightGray,
      valign: "middle",
    });
  });

  // ======================= SLIDE 3: Solution =======================
  let slide3 = pres.addSlide();
  slide3.background = { color: COLORS.darkBg };

  slide3.addImage({ data: icons.rocket, x: 0.4, y: 0.3, w: 0.5, h: 0.5 });
  slide3.addText("Our Solution: VigilOps AI", {
    x: 1.0, y: 0.3, w: 8, h: 0.6,
    fontSize: 30, fontFace: "Arial Black", color: COLORS.white, margin: 0,
  });

  slide3.addText("Autonomous multi-agent AIOps system that detects, diagnoses, and resolves IT incidents using multimodal inputs", {
    x: 0.5, y: 1.0, w: 9, h: 0.6,
    fontSize: 14, fontFace: "Calibri", color: COLORS.highlight, italic: true, align: "center",
  });

  // Key capabilities grid (2x2)
  const caps = [
    { icon: icons.eye, title: "Vision Agent", desc: "Reads dashboards via screenshots\n— no API integration needed" },
    { icon: icons.brain, title: "RCA Engine", desc: "Chain-of-thought reasoning\nfor root cause analysis" },
    { icon: icons.shield, title: "Guardrailed Fixes", desc: "NeMo Guardrails ensure safe\nauto-remediation" },
    { icon: icons.mic, title: "Voice Alerts", desc: "RIVA TTS calls on-call\nwith full incident context" },
  ];

  caps.forEach((c, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 0.5 + col * 4.8;
    const y = 1.8 + row * 1.8;

    slide3.addShape(pres.shapes.RECTANGLE, {
      x: x, y: y, w: 4.5, h: 1.5,
      fill: { color: COLORS.mediumBg },
      shadow: makeShadow(),
    });
    slide3.addImage({ data: c.icon, x: x + 0.2, y: y + 0.35, w: 0.6, h: 0.6 });
    slide3.addText(c.title, {
      x: x + 1.0, y: y + 0.15, w: 3.2, h: 0.5,
      fontSize: 16, fontFace: "Arial Black", color: COLORS.nvGreen,
    });
    slide3.addText(c.desc, {
      x: x + 1.0, y: y + 0.65, w: 3.2, h: 0.7,
      fontSize: 11, fontFace: "Calibri", color: COLORS.dimText,
    });
  });

  // ======================= SLIDE 4: Architecture =======================
  let slide4 = pres.addSlide();
  slide4.background = { color: COLORS.deepNavy };

  slide4.addImage({ data: icons.network, x: 0.4, y: 0.2, w: 0.5, h: 0.5 });
  slide4.addText("Multi-Agent Architecture", {
    x: 1.0, y: 0.2, w: 8, h: 0.6,
    fontSize: 30, fontFace: "Arial Black", color: COLORS.white, margin: 0,
  });

  // Orchestrator bar at top
  slide4.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 0.95, w: 9, h: 0.7,
    fill: { color: COLORS.nvGreen },
    shadow: makeShadow(),
  });
  slide4.addText("📊 ORCHESTRATOR (NVIDIA AgentIQ / NemoClaw)", {
    x: 0.5, y: 0.95, w: 9, h: 0.7,
    fontSize: 14, fontFace: "Arial Black", color: COLORS.darkBg,
    align: "center", valign: "middle",
  });

  // Agent boxes
  const agents = [
    { icon: "🔍", name: "SENTINEL", tech: "NIM VLM", desc: "Monitor\nDetect" },
    { icon: "🧠", name: "DIAGNOSTICS", tech: "NIM LLM", desc: "Analyze\nCorrelate" },
    { icon: "🔧", name: "REMEDIATION", tech: "Guardrails", desc: "Fix\nRollback" },
    { icon: "💬", name: "COMMUNICATION", tech: "RIVA", desc: "Notify\nReport" },
  ];

  agents.forEach((a, i) => {
    const x = 0.5 + i * 2.35;
    slide4.addShape(pres.shapes.RECTANGLE, {
      x: x, y: 1.9, w: 2.15, h: 2.2,
      fill: { color: COLORS.mediumBg },
      shadow: makeShadow(),
    });
    slide4.addText(a.icon + " " + a.name, {
      x: x, y: 2.0, w: 2.15, h: 0.5,
      fontSize: 10, fontFace: "Arial Black", color: COLORS.nvGreen,
      align: "center",
    });
    slide4.addText(a.tech, {
      x: x, y: 2.5, w: 2.15, h: 0.4,
      fontSize: 9, fontFace: "Calibri", color: COLORS.highlight,
      align: "center", italic: true,
    });
    slide4.addText(a.desc, {
      x: x, y: 2.9, w: 2.15, h: 0.9,
      fontSize: 11, fontFace: "Calibri", color: COLORS.dimText,
      align: "center",
    });
  });

  // NVIDIA Foundation bar at bottom
  slide4.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 4.4, w: 9, h: 0.9,
    fill: { color: "0D3300" },
    shadow: makeShadow(),
  });
  slide4.addText("NVIDIA AI Foundation: NIM (LLM + VLM) | NeMo Guardrails | RIVA TTS/ASR | AgentIQ", {
    x: 0.5, y: 4.4, w: 9, h: 0.9,
    fontSize: 12, fontFace: "Calibri", color: COLORS.nvGreen,
    align: "center", valign: "middle", bold: true,
  });

  // ======================= SLIDE 5: NVIDIA Tech Stack =======================
  let slide5 = pres.addSlide();
  slide5.background = { color: COLORS.darkBg };

  slide5.addText("NVIDIA Technology Stack", {
    x: 0.5, y: 0.3, w: 9, h: 0.6,
    fontSize: 30, fontFace: "Arial Black", color: COLORS.white,
  });

  const techStack = [
    { tech: "NVIDIA NIM", usage: "LLM Inference (Nemotron-4-340B, Llama-3.1-70B)", icon: icons.server },
    { tech: "NVIDIA NIM VLM", usage: "Dashboard screenshot analysis (NeVA/LLaVA-Next)", icon: icons.eye },
    { tech: "NeMo Guardrails", usage: "Safety boundaries for auto-remediation", icon: icons.shield },
    { tech: "NVIDIA RIVA", usage: "TTS voice alerts + ASR for verbal commands", icon: icons.mic },
    { tech: "AgentIQ/NemoClaw", usage: "Multi-agent orchestration & task routing", icon: icons.network },
  ];

  techStack.forEach((t, i) => {
    const y = 1.1 + i * 0.85;
    slide5.addShape(pres.shapes.RECTANGLE, {
      x: 0.5, y: y, w: 9, h: 0.7,
      fill: { color: COLORS.mediumBg },
      shadow: makeShadow(),
    });
    slide5.addImage({ data: t.icon, x: 0.7, y: y + 0.1, w: 0.45, h: 0.45 });
    slide5.addText(t.tech, {
      x: 1.3, y: y + 0.05, w: 2.5, h: 0.6,
      fontSize: 14, fontFace: "Arial Black", color: COLORS.nvGreen,
      valign: "middle",
    });
    slide5.addText(t.usage, {
      x: 3.8, y: y + 0.05, w: 5.5, h: 0.6,
      fontSize: 12, fontFace: "Calibri", color: COLORS.lightGray,
      valign: "middle",
    });
  });

  // ======================= SLIDE 6: Demo Scenario =======================
  let slide6 = pres.addSlide();
  slide6.background = { color: COLORS.deepNavy };

  slide6.addImage({ data: icons.clock, x: 0.4, y: 0.2, w: 0.5, h: 0.5 });
  slide6.addText("Demo: 3 AM Telecom Outage", {
    x: 1.0, y: 0.2, w: 8, h: 0.6,
    fontSize: 28, fontFace: "Arial Black", color: COLORS.white, margin: 0,
  });

  const steps = [
    { step: "1", text: "Sentinel detects anomaly in Grafana (vision) + Prometheus alert", color: COLORS.nvGreen },
    { step: "2", text: "Diagnostics correlates with syslogs → BGP route flap from config push", color: COLORS.highlight },
    { step: "3", text: "Remediation reverts config via Ansible (guardrails-approved)", color: COLORS.warning },
    { step: "4", text: "Communication generates RCA + voice-calls NOC lead", color: "4A9EFF" },
    { step: "5", text: "Orchestrator validates recovery → closes incident", color: COLORS.nvGreen },
  ];

  steps.forEach((s, i) => {
    const y = 1.0 + i * 0.85;
    // Step number circle
    slide6.addShape(pres.shapes.OVAL, {
      x: 0.7, y: y + 0.1, w: 0.5, h: 0.5,
      fill: { color: s.color },
    });
    slide6.addText(s.step, {
      x: 0.7, y: y + 0.1, w: 0.5, h: 0.5,
      fontSize: 16, fontFace: "Arial Black", color: COLORS.darkBg,
      align: "center", valign: "middle",
    });
    // Step text
    slide6.addText(s.text, {
      x: 1.4, y: y + 0.05, w: 8, h: 0.6,
      fontSize: 14, fontFace: "Calibri", color: COLORS.lightGray,
      valign: "middle",
    });
  });

  // Result callout
  slide6.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 5.0, w: 9, h: 0.5,
    fill: { color: COLORS.nvGreen },
  });
  slide6.addText("⚡ RESULT: MTTR reduced from 4 hours → 12 minutes", {
    x: 0.5, y: 5.0, w: 9, h: 0.5,
    fontSize: 16, fontFace: "Arial Black", color: COLORS.darkBg,
    align: "center", valign: "middle",
  });

  // ======================= SLIDE 7: Impact Metrics =======================
  let slide7 = pres.addSlide();
  slide7.background = { color: COLORS.darkBg };

  slide7.addImage({ data: icons.chart, x: 0.4, y: 0.2, w: 0.5, h: 0.5 });
  slide7.addText("Impact & Metrics", {
    x: 1.0, y: 0.2, w: 8, h: 0.6,
    fontSize: 30, fontFace: "Arial Black", color: COLORS.white, margin: 0,
  });

  // Metrics in big number cards
  const metrics = [
    { value: "93%", label: "Faster MTTR\n(4hrs → 12min)", color: COLORS.nvGreen },
    { value: "90%", label: "Alert Noise\nReduction", color: COLORS.highlight },
    { value: "80%", label: "Runbook\nAutomation", color: COLORS.warning },
    { value: "100%", label: "Auto-Generated\nRCA Reports", color: "4A9EFF" },
  ];

  metrics.forEach((m, i) => {
    const x = 0.4 + i * 2.4;
    slide7.addShape(pres.shapes.RECTANGLE, {
      x: x, y: 1.1, w: 2.2, h: 2.5,
      fill: { color: COLORS.mediumBg },
      shadow: makeShadow(),
    });
    slide7.addText(m.value, {
      x: x, y: 1.3, w: 2.2, h: 1.2,
      fontSize: 40, fontFace: "Arial Black", color: m.color,
      align: "center", valign: "middle",
    });
    slide7.addText(m.label, {
      x: x, y: 2.5, w: 2.2, h: 0.9,
      fontSize: 11, fontFace: "Calibri", color: COLORS.dimText,
      align: "center", valign: "top",
    });
  });

  // Before/After table
  slide7.addText("Before vs After VigilOps AI", {
    x: 0.5, y: 3.8, w: 9, h: 0.4,
    fontSize: 14, fontFace: "Arial Black", color: COLORS.nvGreen,
  });

  slide7.addTable([
    [
      { text: "Metric", options: { fill: { color: COLORS.nvGreen }, color: COLORS.darkBg, bold: true } },
      { text: "Before", options: { fill: { color: COLORS.nvGreen }, color: COLORS.darkBg, bold: true } },
      { text: "After VigilOps AI", options: { fill: { color: COLORS.nvGreen }, color: COLORS.darkBg, bold: true } },
    ],
    [
      { text: "MTTR", options: { color: COLORS.lightGray } },
      { text: "4+ hours", options: { color: COLORS.warning } },
      { text: "< 15 minutes", options: { color: COLORS.nvGreen } },
    ],
    [
      { text: "Alert Noise", options: { color: COLORS.lightGray } },
      { text: "90% false positives", options: { color: COLORS.warning } },
      { text: "< 10%", options: { color: COLORS.nvGreen } },
    ],
  ], {
    x: 0.5, y: 4.2, w: 9, h: 1.2,
    border: { type: "solid", pt: 0.5, color: COLORS.gridLine },
    fill: { color: COLORS.mediumBg },
    fontSize: 11, fontFace: "Calibri",
    colW: [3, 3, 3],
  });

  // ======================= SLIDE 8: Differentiators =======================
  let slide8 = pres.addSlide();
  slide8.background = { color: COLORS.deepNavy };

  slide8.addText("Key Differentiators", {
    x: 0.5, y: 0.3, w: 9, h: 0.6,
    fontSize: 30, fontFace: "Arial Black", color: COLORS.white,
  });

  const diffs = [
    { emoji: "🖼️", title: "Eyes on the Dashboard", desc: "Vision agent reads Grafana screenshots — no API integration needed" },
    { emoji: "🛡️", title: "Self-Healing with Safety", desc: "NeMo Guardrails ensures no destructive action without human approval" },
    { emoji: "🧠", title: "Incident Memory (RAG)", desc: "Vector store of past incidents for faster diagnosis via similar-case retrieval" },
    { emoji: "🗣️", title: "Voice-First Escalation", desc: "RIVA-powered voice call to on-call engineers with full incident context" },
    { emoji: "📡", title: "Telecom Domain Focus", desc: "Optimized for network ops — BGP, MPLS, 5G core, NOC workflows" },
  ];

  diffs.forEach((d, i) => {
    const y = 1.0 + i * 0.88;
    slide8.addShape(pres.shapes.RECTANGLE, {
      x: 0.5, y: y, w: 9, h: 0.75,
      fill: { color: COLORS.mediumBg },
      shadow: makeShadow(),
    });
    slide8.addText(d.emoji, {
      x: 0.7, y: y + 0.05, w: 0.6, h: 0.65,
      fontSize: 22, align: "center", valign: "middle",
    });
    slide8.addText(d.title, {
      x: 1.4, y: y + 0.05, w: 3.0, h: 0.65,
      fontSize: 14, fontFace: "Arial Black", color: COLORS.nvGreen,
      valign: "middle",
    });
    slide8.addText(d.desc, {
      x: 4.4, y: y + 0.05, w: 4.8, h: 0.65,
      fontSize: 11, fontFace: "Calibri", color: COLORS.dimText,
      valign: "middle",
    });
  });

  // ======================= SLIDE 9: Team & Timeline =======================
  let slide9 = pres.addSlide();
  slide9.background = { color: COLORS.darkBg };

  slide9.addImage({ data: icons.users, x: 0.4, y: 0.2, w: 0.5, h: 0.5 });
  slide9.addText("Team & Timeline", {
    x: 1.0, y: 0.2, w: 8, h: 0.6,
    fontSize: 30, fontFace: "Arial Black", color: COLORS.white, margin: 0,
  });

  // Team
  slide9.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 1.0, w: 4.2, h: 2.5,
    fill: { color: COLORS.mediumBg },
    shadow: makeShadow(),
  });
  slide9.addText("Team Lead", {
    x: 0.7, y: 1.1, w: 3.8, h: 0.4,
    fontSize: 12, fontFace: "Calibri", color: COLORS.nvGreen, bold: true,
  });
  slide9.addText([
    { text: "Arihant Jain", options: { bold: true, fontSize: 18, breakLine: true } },
    { text: "GitHub: @xrihnt", options: { breakLine: true, fontSize: 11 } },
    { text: "github.com/xrihnt/VigilOps-AI", options: { breakLine: true, fontSize: 11 } },
    { text: "Project Author — VigilOps AI", options: { breakLine: true, fontSize: 11 } },
    { text: "NVIDIA NIM + Multi-Agent Orchestration", options: { fontSize: 11 } },
  ], {
    x: 0.7, y: 1.5, w: 3.8, h: 2.0,
    fontFace: "Calibri", color: COLORS.lightGray,
  });

  // Timeline
  slide9.addShape(pres.shapes.RECTANGLE, {
    x: 5.0, y: 1.0, w: 4.5, h: 2.5,
    fill: { color: COLORS.mediumBg },
    shadow: makeShadow(),
  });
  slide9.addText("Hackathon Timeline", {
    x: 5.2, y: 1.1, w: 4.1, h: 0.4,
    fontSize: 12, fontFace: "Calibri", color: COLORS.nvGreen, bold: true,
  });

  const timeline = [
    { date: "Jun 19", event: "Application deadline" },
    { date: "Jun 26", event: "Workshop (Pune/BLR/HYD)" },
    { date: "Jul 16", event: "Online kickoff" },
    { date: "Jul 24-25", event: "Final event — Bangalore" },
  ];

  timeline.forEach((t, i) => {
    const y = 1.55 + i * 0.47;
    slide9.addText(t.date, {
      x: 5.2, y: y, w: 1.2, h: 0.4,
      fontSize: 11, fontFace: "Arial Black", color: COLORS.highlight,
    });
    slide9.addText(t.event, {
      x: 6.5, y: y, w: 2.8, h: 0.4,
      fontSize: 11, fontFace: "Calibri", color: COLORS.lightGray,
    });
  });

  // GitHub repo
  slide9.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 3.8, w: 9, h: 0.7,
    fill: { color: COLORS.mediumBg },
    shadow: makeShadow(),
  });
  slide9.addText("🔗  github.com/xrihnt/VigilOps-AI", {
    x: 0.5, y: 3.8, w: 9, h: 0.7,
    fontSize: 16, fontFace: "Consolas", color: COLORS.nvGreen,
    align: "center", valign: "middle",
  });

  // ======================= SLIDE 10: CTA =======================
  let slide10 = pres.addSlide();
  slide10.background = { color: COLORS.darkBg };

  slide10.addImage({ data: icons.robot, x: 4.5, y: 0.6, w: 1.0, h: 1.0 });

  slide10.addText("Let's Build the Future of AIOps", {
    x: 0.5, y: 1.8, w: 9, h: 0.8,
    fontSize: 32, fontFace: "Arial Black", color: COLORS.white,
    align: "center",
  });

  slide10.addText("VigilOps AI — Where Agents Fix What Humans Miss", {
    x: 0.5, y: 2.6, w: 9, h: 0.5,
    fontSize: 16, fontFace: "Calibri", color: COLORS.highlight,
    align: "center", italic: true,
  });

  slide10.addShape(pres.shapes.RECTANGLE, {
    x: 2.5, y: 3.5, w: 5, h: 1.5,
    fill: { color: COLORS.mediumBg },
    shadow: makeShadow(),
  });

  slide10.addText([
    { text: "Arihant Jain", options: { bold: true, fontSize: 18, breakLine: true } },
    { text: "@xrihnt", options: { breakLine: true, fontSize: 14, color: COLORS.nvGreen } },
    { text: "github.com/xrihnt/VigilOps-AI", options: { fontSize: 12, color: COLORS.dimText } },
  ], {
    x: 2.5, y: 3.6, w: 5, h: 1.3,
    fontFace: "Calibri", color: COLORS.lightGray,
    align: "center", valign: "middle",
  });

  // Footer
  slide10.addText("Track A: Agentic Workflows  |  India Agentic AI Open Hackathon 2026  |  NVIDIA × OpenACC", {
    x: 0.5, y: 5.2, w: 9, h: 0.3,
    fontSize: 10, fontFace: "Calibri", color: COLORS.dimText,
    align: "center",
  });

  // ======================= SAVE =======================
  const outputPath = path.join(__dirname, "VigilOps_AI_Hackathon_Pitch.pptx");
  await pres.writeFile({ fileName: outputPath });
  console.log(`✅ Pitch deck saved: ${outputPath}`);
}

createDeck().catch(console.error);
