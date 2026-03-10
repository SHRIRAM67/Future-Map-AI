import React, { useState, useEffect, useRef } from 'react';
import { generateKnowledgeGraph, KnowledgeGraphResult, GraphNode } from './genaiService';
import { Network, Loader2, Info, ArrowRight, Brain, AlertTriangle, Rocket, Shield } from 'lucide-react';
import * as d3 from 'd3';

function ForceGraph({ data, onNodeClick }: { data: KnowledgeGraphResult, onNodeClick: (node: GraphNode) => void }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !data) return;

    const width = containerRef.current.clientWidth;
    const height = 500;

    // Clear previous graph
    d3.select(containerRef.current).selectAll('*').remove();

    const svg = d3.select(containerRef.current)
      .append('svg')
      .attr('width', width)
      .attr('height', height)
      .attr('viewBox', [0, 0, width, height])
      .attr('style', 'max-width: 100%; height: auto;');

    // Add a group for zooming/panning
    const g = svg.append('g');

    // Zoom behavior
    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.1, 4])
      .on('zoom', (event) => {
        g.attr('transform', event.transform);
      });

    svg.call(zoom);

    // Add arrow marker for directed edges
    svg.append('defs').append('marker')
      .attr('id', 'arrowhead')
      .attr('viewBox', '-0 -5 10 10')
      .attr('refX', 22) // Offset to account for node radius
      .attr('refY', 0)
      .attr('orient', 'auto')
      .attr('markerWidth', 6)
      .attr('markerHeight', 6)
      .attr('xoverflow', 'visible')
      .append('svg:path')
      .attr('d', 'M 0,-5 L 10 ,0 L 0,5')
      .attr('fill', '#94a3b8')
      .style('stroke', 'none');

    // Color scale for clusters
    const clusterColors: Record<string, string> = {
      'Theoretical Foundations': '#3b82f6', // blue-500
      'Core Programming': '#22c55e', // green-500
      'Data Architecture': '#eab308', // yellow-500
      'System Design': '#a855f7', // purple-500
      'Application Layer': '#ec4899', // pink-500
      'Intelligent Systems': '#ef4444', // red-500
      'DevOps & Tooling': '#06b6d4', // cyan-500
      'Professional Practice': '#64748b', // slate-500
    };
    
    const getColor = (cluster: string) => clusterColors[cluster] || '#94a3b8';

    // Prepare data for D3 (D3 modifies the objects, so we deep copy)
    const nodes = data.nodes.map(d => ({ ...d }));
    const links = data.edges.map(d => ({ ...d }));

    const simulation = d3.forceSimulation(nodes as any)
      .force('link', d3.forceLink(links).id((d: any) => d.id).distance(120))
      .force('charge', d3.forceManyBody().strength(-400))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collide', d3.forceCollide().radius(40));

    // Draw links
    const link = g.append('g')
      .attr('stroke', '#94a3b8')
      .attr('stroke-opacity', 0.6)
      .selectAll('line')
      .data(links)
      .join('line')
      .attr('stroke-width', 1.5)
      .attr('marker-end', 'url(#arrowhead)');

    // Draw edge labels
    const edgeLabels = g.append('g')
      .selectAll('text')
      .data(links)
      .join('text')
      .attr('font-size', '8px')
      .attr('fill', '#64748b')
      .attr('text-anchor', 'middle')
      .text((d: any) => d.label);

    // Draw nodes
    const node = g.append('g')
      .attr('stroke', '#fff')
      .attr('stroke-width', 2)
      .selectAll('circle')
      .data(nodes)
      .join('circle')
      .attr('r', (d: any) => d.size || 14)
      .attr('fill', (d: any) => getColor(d.cluster))
      .style('cursor', 'pointer')
      .call(drag(simulation) as any)
      .on('click', (event, d: any) => {
        onNodeClick(d);
      });

    // Add node labels
    const label = g.append('g')
      .selectAll('text')
      .data(nodes)
      .join('text')
      .attr('dy', 24)
      .attr('text-anchor', 'middle')
      .text((d: any) => d.label)
      .attr('font-size', '11px')
      .attr('font-weight', '500')
      .attr('fill', '#334155')
      .style('pointer-events', 'none');

    simulation.on('tick', () => {
      link
        .attr('x1', (d: any) => d.source.x)
        .attr('y1', (d: any) => d.source.y)
        .attr('x2', (d: any) => d.target.x)
        .attr('y2', (d: any) => d.target.y);

      edgeLabels
        .attr('x', (d: any) => (d.source.x + d.target.x) / 2)
        .attr('y', (d: any) => (d.source.y + d.target.y) / 2 - 4);

      node
        .attr('cx', (d: any) => d.x)
        .attr('cy', (d: any) => d.y);

      label
        .attr('x', (d: any) => d.x)
        .attr('y', (d: any) => d.y);
    });

    function drag(simulation: any) {
      function dragstarted(event: any) {
        if (!event.active) simulation.alphaTarget(0.3).restart();
        event.subject.fx = event.subject.x;
        event.subject.fy = event.subject.y;
      }
      
      function dragged(event: any) {
        event.subject.fx = event.x;
        event.subject.fy = event.y;
      }
      
      function dragended(event: any) {
        if (!event.active) simulation.alphaTarget(0);
        event.subject.fx = null;
        event.subject.fy = null;
      }
      
      return d3.drag()
        .on('start', dragstarted)
        .on('drag', dragged)
        .on('end', dragended);
    }

    return () => {
      simulation.stop();
    };
  }, [data, onNodeClick]);

  return (
    <div className="relative">
      <div ref={containerRef} className="w-full h-[500px] bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden cursor-grab active:cursor-grabbing" />
      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm text-xs text-slate-500 font-medium">
        Scroll to zoom, drag to pan
      </div>
    </div>
  );
}

export function KnowledgeGraphMode() {
  const [topics, setTopics] = useState('Calculus\nLinear Algebra\nProbability\nData Structures\nAlgorithms\nMachine Learning\nDeep Learning\nDatabase Systems\nWeb Development');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<KnowledgeGraphResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(null);

  const handleGenerate = async () => {
    if (!topics.trim()) return;
    setLoading(true);
    setError(null);
    setSelectedNode(null);
    try {
      const res = await generateKnowledgeGraph(topics);
      setResult(res);
    } catch (err: any) {
      setError(err.message || 'Failed to generate knowledge graph');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-semibold text-slate-800 mb-4">The Cognitive Domain Map</h2>
        <p className="text-sm text-slate-500 mb-6">Map your syllabus topics into specific technology clusters and explore deep, systemic analysis.</p>
        
        <div className="space-y-4 mb-6">
          <label className="text-sm font-medium text-slate-700">Module/Topic List (one per line)</label>
          <textarea
            value={topics}
            onChange={(e) => setTopics(e.target.value)}
            placeholder="e.g., Calculus&#10;Linear Algebra&#10;Data Structures..."
            className="w-full h-40 px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all resize-none"
          />
        </div>
        
        <div className="flex justify-end">
          <button
            onClick={handleGenerate}
            disabled={loading || !topics.trim()}
            className="px-6 py-3 bg-purple-600 text-white font-medium rounded-xl hover:bg-purple-700 focus:ring-4 focus:ring-purple-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Network className="w-5 h-5" />}
            Generate Graph
          </button>
        </div>
        {error && <p className="text-red-500 mt-4 text-sm text-right">{error}</p>}
      </div>

      {result && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          
          {/* Graph Visualization */}
          <div className="lg:col-span-2">
            <ForceGraph data={result} onNodeClick={setSelectedNode} />
          </div>

          {/* Node Details Panel */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
                  <Info className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-slate-800">Topic Insights</h3>
              </div>

              {selectedNode ? (
                <div className="space-y-6 animate-in fade-in duration-300">
                  <div>
                    <h4 className="text-2xl font-bold text-slate-900 mb-2">{selectedNode.label}</h4>
                    <div className="inline-flex items-center px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-semibold uppercase tracking-wider">
                      {selectedNode.cluster}
                    </div>
                  </div>
                  
                  <div className="space-y-4 pt-4 border-t border-slate-100">
                    <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100">
                      <div className="flex items-center gap-2 mb-2 text-blue-700 font-semibold">
                        <Brain className="w-4 h-4" />
                        <h5 className="text-sm">The Role</h5>
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed">{selectedNode.deep_analysis?.the_role}</p>
                    </div>

                    <div className="bg-red-50/50 p-4 rounded-xl border border-red-100">
                      <div className="flex items-center gap-2 mb-2 text-red-700 font-semibold">
                        <AlertTriangle className="w-4 h-4" />
                        <h5 className="text-sm">Cascade Effect</h5>
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed">{selectedNode.deep_analysis?.cascade_effect}</p>
                    </div>

                    <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-100">
                      <div className="flex items-center gap-2 mb-2 text-emerald-700 font-semibold">
                        <Rocket className="w-4 h-4" />
                        <h5 className="text-sm">Career Velocity</h5>
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed">{selectedNode.deep_analysis?.career_velocity}</p>
                    </div>

                    <div className="bg-purple-50/50 p-4 rounded-xl border border-purple-100">
                      <div className="flex items-center gap-2 mb-2 text-purple-700 font-semibold">
                        <Shield className="w-4 h-4" />
                        <h5 className="text-sm">Future Proofing</h5>
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed">{selectedNode.deep_analysis?.future_proofing}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="h-48 flex flex-col items-center justify-center text-center space-y-3 text-slate-400">
                  <Network className="w-12 h-12 opacity-20" />
                  <p className="text-sm">Click on any node in the graph to see its deep analysis.</p>
                </div>
              )}
            </div>
          </div>

        </div>
      )}
    </div>
  );
}
