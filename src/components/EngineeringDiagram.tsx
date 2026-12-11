import { useState } from 'react';
import { motion } from 'motion/react';
import { AlertTriangle, ArrowRight, Cpu, Layers } from 'lucide-react';
import { ProjectCaseStudy } from '../data/portfolioData';

interface EngineeringDiagramProps {
  project: ProjectCaseStudy;
  interactiveSandbox?: boolean;
}

export default function EngineeringDiagram({
  project,
  interactiveSandbox = false,
}: EngineeringDiagramProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    project.architectureNodes[0]?.id ?? ''
  );
  const [binFillLevel, setBinFillLevel] = useState<number>(45);

  const selectedNode =
    project.architectureNodes.find((n) => n.id === selectedNodeId) ||
    project.architectureNodes[0];

  const currentNodes = project.architectureNodes.filter((n) => n.scope === 'current');
  const futureNodes = project.architectureNodes.filter((n) => n.scope === 'future');

  const binState =
    binFillLevel >= 85 ? 'Full' : binFillLevel >= 40 ? 'Half' : 'Empty';

  return (
    <div className="rounded-2xl border border-[var(--nx-border)] bg-[var(--nx-bg)]/85 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--nx-border)] pb-4">
        <div>
          <p className="font-mono-tech text-xs text-[var(--nx-cyan)]">
            System Architecture Flow
          </p>
          <h4 className="mt-1 font-display text-base font-semibold text-[var(--nx-text)]">
            {project.shortTitle}
          </h4>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--nx-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#00F5FF]" />
            <span>Current / Academic Scope</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm border border-dashed border-[#8B5CF6] bg-[#8B5CF6]/20" />
            <span>Proposed Future Scope</span>
          </span>
        </div>
      </div>

      {/* Current Pipeline Row */}
      <div className="mt-5">
        <p className="mb-3 text-xs font-medium text-[var(--nx-muted)]">
          01. Current Implementation / Academic Model
        </p>
        <div className="flex flex-col items-stretch gap-3 md:flex-row md:items-center">
          {currentNodes.map((node, idx) => {
            const active = selectedNode?.id === node.id;
            return (
              <div key={node.id} className="flex flex-1 flex-col items-center gap-3 md:flex-row">
                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  onClick={() => setSelectedNodeId(node.id)}
                  className={`w-full flex-1 rounded-xl border p-3.5 text-left transition-colors ${
                    active
                      ? 'border-[#00F5FF] bg-[#00F5FF]/10'
                      : 'border-[var(--nx-border)] bg-[var(--nx-surface)] hover:border-[#00F5FF]/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono-tech text-[var(--nx-cyan)]">
                    <span>Current</span>
                    <Cpu className="h-3.5 w-3.5" />
                  </div>
                  <p className="mt-1.5 font-display text-sm font-semibold text-[var(--nx-text)]">
                    {node.label}
                  </p>
                </motion.button>
                {idx < currentNodes.length - 1 && (
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 rotate-90 text-[var(--nx-cyan)] md:rotate-0"
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Future Scope Row */}
      {futureNodes.length > 0 && (
        <div className="mt-6 border-t border-dashed border-[var(--nx-border)] pt-5">
          <p className="mb-3 text-xs font-medium text-[var(--nx-violet)]">
            02. Proposed Future Hardware / Extended Scope (Not Yet Implemented)
          </p>
          <div className="flex flex-col items-stretch gap-3 md:flex-row md:items-center">
            {futureNodes.map((node, idx) => {
              const active = selectedNode?.id === node.id;
              return (
                <div key={node.id} className="flex flex-1 flex-col items-center gap-3 md:flex-row">
                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`w-full flex-1 rounded-xl border border-dashed p-3.5 text-left transition-colors ${
                      active
                        ? 'border-[#8B5CF6] bg-[#8B5CF6]/15'
                        : 'border-[#8B5CF6]/45 bg-[var(--nx-surface)]/70 hover:border-[#8B5CF6]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono-tech text-[var(--nx-violet)]">
                      <span>Future Scope</span>
                      <Layers className="h-3.5 w-3.5" />
                    </div>
                    <p className="mt-1.5 font-display text-sm font-semibold text-[var(--nx-text)]">
                      {node.label}
                    </p>
                  </motion.button>
                  {idx < futureNodes.length - 1 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 rotate-90 text-[var(--nx-violet)] md:rotate-0"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Selected Component Explanation */}
      {selectedNode && (
        <div className="mt-5 rounded-xl border border-[var(--nx-border)] bg-[var(--nx-surface)] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-[var(--nx-text)]">{selectedNode.label}</span>
            <span
              className={`font-mono-tech ${
                selectedNode.scope === 'future' ? 'text-[var(--nx-violet)]' : 'text-[var(--nx-cyan)]'
              }`}
            >
              {selectedNode.scope === 'future' ? 'Proposed Future Component' : 'Current Scope'}
            </span>
          </div>
          <p className="mt-1.5 text-sm text-[var(--nx-muted)]">{selectedNode.detail}</p>
        </div>
      )}

      {/* Interactive Fill-Level Simulation Sandbox for Smart Plastic Waste Project */}
      {interactiveSandbox && project.id === 'smart-plastic-waste' && (
        <div className="mt-5 rounded-xl border border-[var(--nx-border)] bg-[var(--nx-surface)] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold text-[var(--nx-text)]">
              Interactive Simulation Preview (Manual Bin-Fill Input)
            </p>
            <span className="font-mono-tech text-xs text-[var(--nx-cyan)] tabular-nums">
              {binFillLevel}% · State: {binState}
            </span>
          </div>

          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
            <label htmlFor="waste-sim-range" className="sr-only">
              Simulated Plastic Bin Fill Percentage
            </label>
            <input
              id="waste-sim-range"
              type="range"
              min={0}
              max={100}
              value={binFillLevel}
              onChange={(e) => setBinFillLevel(Number(e.target.value))}
              className="w-full accent-[#00F5FF]"
            />
            <div className="flex shrink-0 items-center gap-2">
              {[
                { label: 'Empty', val: 15 },
                { label: 'Half', val: 55 },
                { label: 'Full', val: 92 },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setBinFillLevel(preset.val)}
                  className="rounded-lg border border-[var(--nx-border)] px-2.5 py-1 text-xs font-medium text-[var(--nx-text)] hover:border-[var(--nx-cyan)]"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-[var(--nx-bg)]">
            <div
              className={`h-full transition-all duration-200 ${
                binState === 'Full'
                  ? 'bg-[#D946EF]'
                  : binState === 'Half'
                  ? 'bg-[#2563EB]'
                  : 'bg-[#00F5FF]'
              }`}
              style={{ width: `${binFillLevel}%` }}
            />
          </div>

          {binState === 'Full' && (
            <div className="mt-3 flex items-center gap-2 text-xs font-medium text-[#D946EF]">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <span>Full-Bin Alert Triggered: Simulated plastic bin has reached capacity.</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
