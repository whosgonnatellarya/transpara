import type { SupplyNode } from "@transpara/shared";

type Props = {
  nodes: SupplyNode[];
};

export function SupplyPath({ nodes }: Props) {
  if (!nodes.length) {
    return <p className="text-sm text-slate-300">No supply path data available.</p>;
  }

  return (
    <ol className="space-y-2" aria-label="Supply path">
      {nodes.map((node) => (
        <li key={`${node.stage}-${node.location}`} className="rounded-lg border border-slate-700 bg-slate-900/70 p-3">
          <p className="font-medium text-slate-100">{node.stage}</p>
          <p className="text-sm text-slate-300">{node.location}</p>
          <p className="text-xs uppercase tracking-wide text-cyan-300">Confidence: {node.confidence}</p>
        </li>
      ))}
    </ol>
  );
}
