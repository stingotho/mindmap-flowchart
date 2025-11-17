import React, { useState, useEffect } from 'react';
import Canvas from './components/Canvas';
import Toolbar from './components/Toolbar';
import PropertiesPanel from './components/PropertiesPanel';
import { useFileOperations } from './hooks/useFileOperations';

function App() {
  const [selectedNode, setSelectedNode] = useState(null);
  const [selectedEdge, setSelectedEdge] = useState(null);
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);
  const [tool, setTool] = useState('select'); // select, node, edge, delete
  const [selectedShape, setSelectedShape] = useState('rectangle'); // rectangle, circle, diamond, rounded
  const [canvasBackground, setCanvasBackground] = useState('#1e1e1e');
  const [showGrid, setShowGrid] = useState(false);

  const { handleSave, handleLoad, handleExport } = useFileOperations(
    nodes,
    edges,
    setNodes,
    setEdges,
    canvasBackground,
    setCanvasBackground
  );

  useEffect(() => {
    // Listen for menu events
    if (window.electronAPI) {
      window.electronAPI.onMenuNewFile(() => {
        setNodes([]);
        setEdges([]);
        setSelectedNode(null);
        setSelectedEdge(null);
      });

      window.electronAPI.onMenuSaveFile((event, filePath) => {
        handleSave(filePath);
      });

      window.electronAPI.onFileOpened((event, { data, filePath }) => {
        try {
          const parsed = JSON.parse(data);
          if (parsed.nodes && parsed.edges) {
            setNodes(parsed.nodes);
            setEdges(parsed.edges);
            if (parsed.canvasBackground) {
              setCanvasBackground(parsed.canvasBackground);
            }
          }
        } catch (error) {
          console.error('Error loading file:', error);
        }
      });

      window.electronAPI.onMenuExport((event, format) => {
        handleExport(format);
      });

      return () => {
        window.electronAPI.removeAllListeners('menu-new-file');
        window.electronAPI.removeAllListeners('menu-save-file');
        window.electronAPI.removeAllListeners('file-opened');
        window.electronAPI.removeAllListeners('menu-export');
      };
    }
  }, [handleSave, handleLoad, handleExport]);

  const handleNodeSelect = (node) => {
    setSelectedNode(node);
    setSelectedEdge(null);
  };

  const handleEdgeSelect = (edge) => {
    setSelectedEdge(edge);
    setSelectedNode(null);
  };

  const handleNodeUpdate = (nodeId, updates) => {
    setNodes(nodes.map(node => 
      node.id === nodeId ? { ...node, ...updates } : node
    ));
  };

  const handleEdgeUpdate = (edgeId, updates) => {
    setEdges(edges.map(edge =>
      edge.id === edgeId ? { ...edge, ...updates } : edge
    ));
  };

  return (
    <div className="app">
      <Toolbar 
        tool={tool} 
        onToolChange={setTool}
        selectedShape={selectedShape}
        onShapeChange={setSelectedShape}
        onSave={() => handleSave()}
        onLoad={() => handleLoad()}
        onExport={handleExport}
        showGrid={showGrid}
        onToggleGrid={() => setShowGrid(!showGrid)}
      />
      <div className="app-content">
        <Canvas
          nodes={nodes}
          edges={edges}
          setNodes={setNodes}
          setEdges={setEdges}
          selectedNode={selectedNode}
          selectedEdge={selectedEdge}
          onNodeSelect={handleNodeSelect}
          onEdgeSelect={handleEdgeSelect}
          onNodeUpdate={handleNodeUpdate}
          tool={tool}
          selectedShape={selectedShape}
          canvasBackground={canvasBackground}
          showGrid={showGrid}
        />
        <PropertiesPanel
          selectedNode={selectedNode}
          selectedEdge={selectedEdge}
          onNodeUpdate={handleNodeUpdate}
          onEdgeUpdate={handleEdgeUpdate}
          canvasBackground={canvasBackground}
          onCanvasBackgroundChange={setCanvasBackground}
        />
      </div>
    </div>
  );
}

export default App;

