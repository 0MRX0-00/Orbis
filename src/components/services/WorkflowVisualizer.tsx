"use client";

import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  CheckCircle2,
  GitBranch,
  Play,
  RotateCcw,
  Terminal,
  Zap,
} from "lucide-react";
import {
  automationWorkflows,
  type AutomationWorkflow,
  type WorkflowNode,
  type WorkflowNodeRole,
} from "@/data/services";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

type NodeSimStatus = "idle" | "queued" | "running" | "done";

const ROLE_META: Record<
  WorkflowNodeRole,
  { label: string; icon: React.ComponentType<{ className?: string }>; accent: string }
> = {
  trigger: {
    label: "Trigger",
    icon: Zap,
    accent: "text-[var(--accent-vermilion-text)] bg-[var(--accent-vermilion)]/10 border-[var(--accent-vermilion)]/25",
  },
  logic: {
    label: "Logic / Transform",
    icon: GitBranch,
    accent: "text-[var(--ink-primary)] bg-[var(--bg-surface)] border-[var(--border-light)]",
  },
  action: {
    label: "Action",
    icon: CheckCircle2,
    accent: "text-[var(--accent-pine)] bg-[var(--accent-pine)]/10 border-[var(--accent-pine)]/25",
  },
};

function getStatusBadge(status: NodeSimStatus, role: WorkflowNodeRole) {
  switch (status) {
    case "queued":
      return {
        text: "Queued",
        classes: "bg-[var(--bg-surface)] text-[var(--ink-muted)] border-[var(--border-light)]",
      };
    case "running":
      return {
        text: "Running",
        classes:
          "bg-[var(--accent-vermilion)]/12 text-[var(--accent-vermilion-text)] border-[var(--accent-vermilion)]/40",
      };
    case "done":
      return {
        text: role === "action" ? "Synced" : "200 OK",
        classes:
          "bg-[var(--accent-pine)]/12 text-[var(--accent-pine)] border-[var(--accent-pine)]/40",
      };
    default:
      return {
        text: "Ready",
        classes: "bg-transparent text-[var(--ink-muted)] border-[var(--border-light)]",
      };
  }
}

interface BezierEdgeSpec {
  id: string;
  d: string;
  label?: string;
  labelX: number;
  labelY: number;
  activeStage: 1 | 2;
}

function computeDesktopEdges(workflow: AutomationWorkflow): BezierEdgeSpec[] {
  const actionNodes = workflow.nodes.filter((n) => n.role === "action");
  const hasTwoActions = actionNodes.length > 1;

  // Coordinates match the 900x280 viewBox and percentage-positioned columns:
  // Trigger right: x=252 (28%), Logic left: x=333 (37%), Logic right: x=567 (63%), Action left: x=648 (72%)
  return workflow.edges.map((edge) => {
    const isFromTrigger = edge.from === "trigger";
    if (isFromTrigger) {
      return {
        id: `${edge.from}-${edge.to}`,
        d: "M 252 140 C 288 140, 297 140, 333 140",
        label: edge.label,
        labelX: 292.5,
        labelY: 126,
        activeStage: 1,
      };
    }

    const actionIndex = actionNodes.findIndex((n) => n.id === edge.to);
    const targetY = hasTwoActions ? (actionIndex === 0 ? 70 : 210) : 140;
    const labelY = hasTwoActions ? (actionIndex === 0 ? 86 : 196) : 126;

    return {
      id: `${edge.from}-${edge.to}`,
      d: `M 567 140 C 605 140, 610 ${targetY}, 648 ${targetY}`,
      label: edge.label,
      labelX: 607.5,
      labelY,
      activeStage: 2,
    };
  });
}

export function WorkflowVisualizer() {
  const [selectedWorkflowId, setSelectedWorkflowId] = useState<string>(
    automationWorkflows[0].id
  );
  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    automationWorkflows[0].nodes[0].id
  );
  const [simStage, setSimStage] = useState<number>(-1); // -1 idle, 0 trigger, 1 logic, 2 actions, 3 complete
  const prefersReducedMotion = useReducedMotion();
  const timersRef = useRef<number[]>([]);

  const workflow =
    automationWorkflows.find((w) => w.id === selectedWorkflowId) ??
    automationWorkflows[0];

  const activeNode =
    workflow.nodes.find((n) => n.id === selectedNodeId) ?? workflow.nodes[0];

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const handleSelectWorkflow = (nextId: string) => {
    clearTimers();
    setSelectedWorkflowId(nextId);
    const nextWf = automationWorkflows.find((w) => w.id === nextId);
    setSelectedNodeId(nextWf?.nodes[0]?.id ?? "trigger");
    setSimStage(-1);
  };

  const handleSimulateFlow = () => {
    clearTimers();
    const triggerNode = workflow.nodes.find((n) => n.role === "trigger");
    const logicNode = workflow.nodes.find((n) => n.role === "logic");
    const firstActionNode = workflow.nodes.find((n) => n.role === "action");

    if (prefersReducedMotion) {
      setSimStage(3);
      if (firstActionNode) setSelectedNodeId(firstActionNode.id);
      return;
    }

    setSimStage(0);
    if (triggerNode) setSelectedNodeId(triggerNode.id);

    const t1 = window.setTimeout(() => {
      setSimStage(1);
      if (logicNode) setSelectedNodeId(logicNode.id);
    }, 650);

    const t2 = window.setTimeout(() => {
      setSimStage(2);
      if (firstActionNode) setSelectedNodeId(firstActionNode.id);
    }, 1350);

    const t3 = window.setTimeout(() => {
      setSimStage(3);
    }, 2050);

    timersRef.current = [t1, t2, t3];
  };

  const handleReset = () => {
    clearTimers();
    setSimStage(-1);
  };

  const getNodeStatus = (node: WorkflowNode): NodeSimStatus => {
    if (simStage === -1) return "idle";
    if (simStage === 3) return "done";

    if (node.role === "trigger") {
      return simStage === 0 ? "running" : "done";
    }
    if (node.role === "logic") {
      if (simStage < 1) return "queued";
      return simStage === 1 ? "running" : "done";
    }
    // action
    if (simStage < 2) return "queued";
    return simStage === 2 ? "running" : "done";
  };

  const triggerNode = workflow.nodes.find((n) => n.role === "trigger");
  const logicNode = workflow.nodes.find((n) => n.role === "logic");
  const actionNodes = workflow.nodes.filter((n) => n.role === "action");
  const edges = computeDesktopEdges(workflow);
  const isRunning = simStage >= 0 && simStage < 3;

  return (
    <div className="space-y-8">
      {/* 8-workflow selector tabs */}
      <div
        role="tablist"
        aria-label="Business automation workflows"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5"
      >
        {automationWorkflows.map((item) => {
          const isSelected = item.id === workflow.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleSelectWorkflow(item.id)}
              className={`text-left rounded-xl border p-3.5 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-vermilion)] focus-visible:outline-offset-2 ${
                isSelected
                  ? "bg-[var(--ink-primary)] text-[var(--bg-canvas)] border-[var(--ink-primary)]"
                  : "bg-[var(--bg-elevated)] text-[var(--ink-primary)] border-[var(--border-light)] hover:border-[var(--ink-primary)]/40 hover:bg-[var(--bg-surface)]/50"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`font-mono text-[11px] uppercase tracking-[0.08em] ${
                    isSelected
                      ? "text-[var(--accent-vermilion)]"
                      : "text-[var(--ink-muted)]"
                  }`}
                >
                  {item.index} · {item.category}
                </span>
              </div>
              <span className="mt-1.5 block text-sm font-medium leading-snug">
                {item.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main interactive workflow canvas + inspector */}
      <div className="rounded-2xl border border-[var(--border-light)] bg-[var(--bg-elevated)] overflow-hidden shadow-[0_1px_2px_rgba(17,17,16,0.04)]">
        {/* Canvas Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-[var(--border-light)] bg-[var(--bg-canvas)]/70">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="vermilion">{workflow.category}</Badge>
            <h3 className="text-lg sm:text-xl font-medium tracking-[-0.015em] text-[var(--ink-primary)]">
              {workflow.title}
            </h3>
            <span className="hidden md:inline-block font-mono text-xs text-[var(--ink-muted)]">
              · Trigger: {workflow.triggerLabel}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            {simStage !== -1 && (
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset simulation"
                className="inline-flex items-center gap-1.5 h-9 px-3 rounded-full border border-[var(--border-light)] bg-[var(--bg-elevated)] text-xs font-mono text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:border-[var(--ink-primary)]/40 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Reset
              </button>
            )}
            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={handleSimulateFlow}
              disabled={isRunning}
            >
              <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              {isRunning
                ? "Simulating..."
                : simStage === 3
                ? "Run Again"
                : "Simulate Flow"}
            </Button>
          </div>
        </div>

        {/* Desktop Node Graph (md+) */}
        <div
          className="hidden md:block relative w-full h-[290px] px-4 py-4"
          style={{
            backgroundImage:
              "radial-gradient(rgba(17, 17, 16, 0.11) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        >
          {/* SVG Bezier Edges */}
          <svg
            viewBox="0 0 900 280"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            {edges.map((edge) => {
              const isEdgeActive = simStage >= edge.activeStage;
              const isEdgePulsing = simStage === edge.activeStage && !prefersReducedMotion;

              return (
                <g key={edge.id}>
                  <path
                    d={edge.d}
                    fill="none"
                    stroke={
                      isEdgeActive
                        ? "var(--accent-pine)"
                        : "rgba(17, 17, 16, 0.22)"
                    }
                    strokeWidth={isEdgeActive ? 2.25 : 1.75}
                    strokeDasharray={isEdgeActive ? undefined : "4 4"}
                  />
                  {edge.label && (
                    <g>
                      <rect
                        x={edge.labelX - 30}
                        y={edge.labelY - 10}
                        width={60}
                        height={18}
                        rx={9}
                        fill="var(--bg-elevated)"
                        stroke={
                          isEdgeActive
                            ? "var(--accent-pine)"
                            : "rgba(17, 17, 16, 0.16)"
                        }
                        strokeWidth={1}
                      />
                      <text
                        x={edge.labelX}
                        y={edge.labelY + 2.5}
                        textAnchor="middle"
                        fontSize="9.5"
                        fontFamily="var(--font-mono)"
                        fill={
                          isEdgeActive
                            ? "var(--accent-pine)"
                            : "var(--ink-muted)"
                        }
                      >
                        {edge.label}
                      </text>
                    </g>
                  )}
                  {isEdgePulsing && (
                    <circle r="5" fill="var(--accent-vermilion)">
                      <animateMotion
                        dur="0.6s"
                        repeatCount="1"
                        path={edge.d}
                      />
                    </circle>
                  )}
                </g>
              );
            })}
          </svg>

          {/* Positioned Node Cards matching SVG coordinates */}
          <div className="relative w-full h-full">
            {triggerNode && (
              <div className="absolute left-[2%] top-1/2 -translate-y-1/2 w-[26%]">
                <NodeCard
                  node={triggerNode}
                  status={getNodeStatus(triggerNode)}
                  isSelected={activeNode.id === triggerNode.id}
                  onSelect={() => setSelectedNodeId(triggerNode.id)}
                />
              </div>
            )}

            {logicNode && (
              <div className="absolute left-[37%] top-1/2 -translate-y-1/2 w-[26%]">
                <NodeCard
                  node={logicNode}
                  status={getNodeStatus(logicNode)}
                  isSelected={activeNode.id === logicNode.id}
                  onSelect={() => setSelectedNodeId(logicNode.id)}
                />
              </div>
            )}

            {actionNodes.length === 1 && actionNodes[0] && (
              <div className="absolute left-[72%] top-1/2 -translate-y-1/2 w-[26%]">
                <NodeCard
                  node={actionNodes[0]}
                  status={getNodeStatus(actionNodes[0])}
                  isSelected={activeNode.id === actionNodes[0].id}
                  onSelect={() => setSelectedNodeId(actionNodes[0].id)}
                />
              </div>
            )}

            {actionNodes.length > 1 && (
              <>
                <div className="absolute left-[72%] top-[25%] -translate-y-1/2 w-[26%]">
                  <NodeCard
                    node={actionNodes[0]}
                    status={getNodeStatus(actionNodes[0])}
                    isSelected={activeNode.id === actionNodes[0].id}
                    onSelect={() => setSelectedNodeId(actionNodes[0].id)}
                  />
                </div>
                <div className="absolute left-[72%] top-[75%] -translate-y-1/2 w-[26%]">
                  <NodeCard
                    node={actionNodes[1]}
                    status={getNodeStatus(actionNodes[1])}
                    isSelected={activeNode.id === actionNodes[1].id}
                    onSelect={() => setSelectedNodeId(actionNodes[1].id)}
                  />
                </div>
              </>
            )}
          </div>
        </div>

        {/* Mobile / Small Screen Vertical Stack (< md) */}
        <div
          className="md:hidden p-5 space-y-3"
          style={{
            backgroundImage:
              "radial-gradient(rgba(17, 17, 16, 0.1) 1px, transparent 1px)",
            backgroundSize: "16px 16px",
          }}
        >
          {workflow.nodes.map((node, idx) => (
            <React.Fragment key={node.id}>
              <NodeCard
                node={node}
                status={getNodeStatus(node)}
                isSelected={activeNode.id === node.id}
                onSelect={() => setSelectedNodeId(node.id)}
              />
              {idx < workflow.nodes.length - 1 && (
                <div className="flex justify-center py-0.5" aria-hidden="true">
                  <ArrowDown className="w-4 h-4 text-[var(--ink-muted)]" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Payload Inspector Bar */}
        <div className="border-t border-[var(--border-dark)] bg-[var(--bg-dark-surface)] text-[var(--bg-canvas)] px-5 sm:px-7 py-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-5 space-y-2">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-dark-muted)]">
                <Terminal className="w-3.5 h-3.5 text-[var(--accent-vermilion)]" aria-hidden="true" />
                <span>Node Inspector · {ROLE_META[activeNode.role].label}</span>
              </div>
              <p className="text-base font-medium text-[var(--bg-canvas)]">
                {activeNode.label}
              </p>
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[var(--ink-dark-muted)]">
                <span>Layer: {activeNode.toolHint}</span>
                <span>·</span>
                <span className="text-[#7DD3B0]">{activeNode.statusText}</span>
              </div>
              <p className="text-xs text-[var(--ink-dark-muted)] pt-1">
                Click any node above to inspect its input/output payload.
              </p>
            </div>

            <div className="lg:col-span-7">
              <pre className="rounded-xl border border-[var(--border-dark)] bg-[var(--ink-primary)] p-4 font-mono text-xs leading-relaxed text-[#E7E3DA] overflow-x-auto">
                <code>{JSON.stringify(activeNode.samplePayload, null, 2)}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>

      {/* 3-part Business Breakdown + CTA */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
        <div className="rounded-2xl border border-[var(--border-light)] bg-[var(--bg-elevated)] p-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--accent-vermilion-text)]">
            01 · The Business Problem
          </span>
          <p className="mt-3 text-sm sm:text-base text-[var(--ink-primary)] leading-relaxed">
            {workflow.problem}
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--border-light)] bg-[var(--bg-elevated)] p-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
            02 · The Automation Process
          </span>
          <p className="mt-3 text-sm sm:text-base text-[var(--ink-primary)] leading-relaxed">
            {workflow.processSummary}
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--border-light)] bg-[var(--bg-elevated)] p-6 flex flex-col justify-between gap-5">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--accent-pine)]">
              03 · Expected Benefit
            </span>
            <p className="mt-3 text-sm sm:text-base text-[var(--ink-primary)] leading-relaxed">
              {workflow.benefit}
            </p>
          </div>

          <div className="pt-2">
            <Button
              href="/contact?service=Business+Automation"
              variant="primary"
              size="md"
              className="w-full sm:w-auto"
            >
              Automate This Workflow
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface NodeCardProps {
  node: WorkflowNode;
  status: NodeSimStatus;
  isSelected: boolean;
  onSelect: () => void;
}

function NodeCard({ node, status, isSelected, onSelect }: NodeCardProps) {
  const roleInfo = ROLE_META[node.role];
  const RoleIcon = roleInfo.icon;
  const statusBadge = getStatusBadge(status, node.role);

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={isSelected}
      className={`w-full text-left rounded-xl border p-3.5 transition-all duration-150 cursor-pointer bg-[var(--bg-elevated)] focus-visible:outline-2 focus-visible:outline-[var(--accent-vermilion)] focus-visible:outline-offset-2 ${
        status === "running"
          ? "border-[var(--accent-vermilion)] ring-2 ring-[var(--accent-vermilion)]/20 shadow-sm"
          : isSelected
          ? "border-[var(--ink-primary)] shadow-sm"
          : "border-[var(--border-light)] hover:border-[var(--ink-primary)]/45"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] ${roleInfo.accent}`}
        >
          <RoleIcon className="w-2.5 h-2.5" aria-hidden="true" />
          {node.role}
        </span>

        <span
          className={`inline-flex items-center rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.05em] ${statusBadge.classes}`}
        >
          {statusBadge.text}
        </span>
      </div>

      <p className="mt-2 text-sm font-medium text-[var(--ink-primary)] leading-snug">
        {node.label}
      </p>

      <p className="mt-1 font-mono text-[11px] text-[var(--ink-muted)] truncate">
        {node.toolHint}
      </p>
    </button>
  );
}
