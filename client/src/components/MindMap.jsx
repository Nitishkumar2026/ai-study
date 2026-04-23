import React, { useEffect, useRef } from "react";
import mermaid from "mermaid";

mermaid.initialize({
  startOnLoad: true,
  theme: 'dark',
  securityLevel: 'loose',
  flowchart: { useMaxWidth: true, htmlLabels: true, curve: 'basis' },
});

const MindMap = ({ chart }) => {
  const ref = useRef(null);

  useEffect(() => {
    if (chart && ref.current) {
      ref.current.removeAttribute("data-processed");
      mermaid.contentLoaded();
    }
  }, [chart]);

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-display font-bold text-white mb-0">Structural Mind Map</h2>
      <div className="p-6 rounded-3xl glass-panel-elevated tonal-border bg-white/5 overflow-auto">
        <div key={chart} className="mermaid flex justify-center" ref={ref}>
          {chart}
        </div>
      </div>
    </div>
  );
};

export default MindMap;
