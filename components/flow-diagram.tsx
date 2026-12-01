import { ArrowRight, GitBranch } from "lucide-react";
import type { FlowDiagramPresentation } from "@/data/case-studies/types";
import styles from "./flow-diagram.module.css";

// Round the bends without moving the source/target ports or routing across nodes.
function connectorPath(points: [number, number][]) {
  let path = `M${points[0].join(" ")}`;
  for (let i = 1; i < points.length - 1; i++) {
    const previous = points[i - 1], corner = points[i], next = points[i + 1];
    const incoming = Math.hypot(corner[0] - previous[0], corner[1] - previous[1]);
    const outgoing = Math.hypot(next[0] - corner[0], next[1] - corner[1]);
    const radius = Math.min(12, incoming / 2, outgoing / 2);
    if (!incoming || !outgoing) continue;
    const before = corner.map((value, axis) => value + (previous[axis] - value) * radius / incoming);
    const after = corner.map((value, axis) => value + (next[axis] - value) * radius / outgoing);
    path += ` L${before.join(" ")} Q${corner.join(" ")} ${after.join(" ")}`;
  }
  return `${path} L${points.at(-1)!.join(" ")}`;
}

export function FlowDiagram({ id, caption, diagram }: { id: string; caption: string; diagram: FlowDiagramPresentation }) {
  const nodes = new Map(diagram.nodes.map((node) => [node.id, node]));
  const destinations = (nodeId: string) => diagram.edges.filter((edge) => edge.from === nodeId);
  return (
    <div className={styles.diagram} data-flow-diagram={id}>
      <div className={styles.toolbar}>
        <p className={styles.hint}>Flow overview</p>
        <ul className={styles.legend} aria-label="Diagram key">
          <li><span className={styles.actionKey} aria-hidden="true" />Action</li>
          <li><GitBranch size={13} aria-hidden="true" />Decision</li>
          <li><span className={styles.terminalKey} aria-hidden="true" />Start / End</li>
        </ul>
      </div>
      <svg className={styles.fitCanvas} viewBox={`0 0 ${diagram.width} ${diagram.height}`} role="group" aria-label={caption}>
        <foreignObject width={diagram.width} height={diagram.height}>
          <div className={styles.canvas} style={{ width: diagram.width, height: diagram.height }}>
            {diagram.stages.map((stage, i) => (
              <div key={stage.title} className={styles.stage} style={{ left: stage.x, width: stage.width }} aria-hidden="true">
                <p><span>{String(i + 1).padStart(2, "0")}</span>{stage.title}</p>
              </div>
            ))}
            <svg className={styles.connectors} width={diagram.width} height={diagram.height} viewBox={`0 0 ${diagram.width} ${diagram.height}`} aria-hidden="true">
              <defs>{["default", "Yes", "No"].map((tone) => (
                <marker key={tone} id={`${id}-arrow-${tone}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                  <path className={styles.arrowHead} data-tone={tone} d="M2 1L9 5L2 9" />
                </marker>
              ))}</defs>
              {diagram.edges.map((edge) => (
                <path key={`${edge.from}-${edge.to}`} data-flow-from={edge.from} data-flow-to={edge.to} data-tone={edge.label ?? "default"} d={connectorPath(edge.points)} markerEnd={`url(#${id}-arrow-${edge.label ?? "default"})`} />
              ))}
            </svg>
            <ol className={styles.nodes} aria-label="Flow steps">
              {diagram.nodes.map((node) => (
                <li key={node.id} id={`${id}-node-${node.id}`} className={styles.node} data-flow-node={node.id} data-kind={node.kind} tabIndex={-1} style={{ left: node.x, top: node.y, width: node.width, height: node.height }}>
                  {node.kind === "decision" && <span className={styles.decisionLabel}><GitBranch size={12} aria-hidden="true" />Decision</span>}
                  <span className={styles.nodeTitle}>{node.title}</span>
                  <span className="sr-only">{destinations(node.id).map((edge) => `${edge.label ? `${edge.label}: ` : "Next: "}${nodes.get(edge.to)!.title}.`).join(" ") || "End of flow."}</span>
                </li>
              ))}
            </ol>
            {diagram.edges.filter((edge) => edge.label && edge.labelPosition).map((edge) => (
              <span key={`${edge.from}-${edge.to}-label`} className={styles.edgeLabel} data-tone={edge.label} style={{ left: edge.labelPosition![0], top: edge.labelPosition![1] }} aria-hidden="true">{edge.label}</span>
            ))}
          </div>
        </foreignObject>
      </svg>
      <details className={styles.outline}>
        <summary>Read flow as steps</summary>
        <ol>{diagram.nodes.map((node) => (
          <li key={node.id}>
            <p><span>{node.kind === "decision" ? "Decision · " : ""}</span>{node.title}</p>
            {destinations(node.id).length ? <ul>{destinations(node.id).map((edge) => (
              <li key={edge.to}><a href={`#${id}-node-${edge.to}`}>{edge.label && <strong>{edge.label}</strong>}<span>{nodes.get(edge.to)!.title}</span><ArrowRight size={14} aria-hidden="true" /></a></li>
            ))}</ul> : <p className={styles.endNote}>End of flow.</p>}
          </li>
        ))}</ol>
      </details>
    </div>
  );
}
