import React, { useEffect, useRef } from 'react';
import mermaid from 'mermaid';

// Initialize mermaid
mermaid.initialize({
  startOnLoad: true,
  theme: 'dark',
  securityLevel: 'loose',
  fontFamily: 'Inter',
});

const FlowchartRenderer = ({ code }) => {
  const chartRef = useRef(null);

  useEffect(() => {
    if (chartRef.current && code) {
      // Clear previous content
      chartRef.current.removeAttribute('data-processed');
      chartRef.current.innerHTML = code;
      
      // Render the chart
      try {
        mermaid.contentLoaded();
      } catch (error) {
        console.error("Mermaid execution error:", error);
      }
    }
  }, [code]);

  return (
    <div className="w-full bg-slate-900/50 rounded-2xl p-6 border border-white/5 overflow-hidden shadow-inner">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider">System Flowchart / ER Diagram</h3>
        <button 
          className="p-1.5 hover:bg-slate-700 rounded-lg text-slate-500 hover:text-slate-300 transition-colors"
          title="Download SVG"
          onClick={() => {
            const svg = chartRef.current.innerHTML;
            const blob = new Blob([svg], { type: 'image/svg+xml' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'flowchart.svg';
            a.click();
          }}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
        </button>
      </div>
      <div className="overflow-x-auto py-4 flex justify-center custom-scrollbar">
        <div ref={chartRef} className="mermaid w-full text-center">
          {code}
        </div>
      </div>
    </div>
  );
};

export default FlowchartRenderer;
