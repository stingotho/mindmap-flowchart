import React, { useRef, useEffect, useState, useCallback } from 'react';
import Node from './Node';
import Edge from './Edge';
import './Canvas.css';

function Canvas({ nodes, edges, setNodes, setEdges, selectedNode, selectedEdge, onNodeSelect, onEdgeSelect, onNodeUpdate, tool, selectedShape, canvasBackground, showGrid }) {
  const canvasRef = useRef(null);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [connectingFrom, setConnectingFrom] = useState(null);
  const [tempEdge, setTempEdge] = useState(null);

  // Handle canvas panning
  const handleMouseDown = useCallback((e) => {
    if (e.button !== 1 && tool !== 'pan') return; // Middle mouse button or pan tool
    
    if (tool === 'pan' || e.button === 1) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
      e.preventDefault();
    }
  }, [pan, tool]);

  const handleMouseMove = useCallback((e) => {
    if (isDragging && (tool === 'pan' || e.buttons === 4)) {
      setPan({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }

    // Handle temporary edge drawing
    if (connectingFrom && canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left - pan.x) / zoom;
      const y = (e.clientY - rect.top - pan.y) / zoom;
      setTempEdge({ x, y });
    }
  }, [isDragging, dragStart, pan, zoom, connectingFrom, tool]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
    if (connectingFrom && tempEdge) {
      // Check if we're connecting to a node
      const targetNode = nodes.find(node => {
        const nodeX = node.x + node.width / 2;
        const nodeY = node.y + node.height / 2;
        const dist = Math.sqrt(
          Math.pow(tempEdge.x - nodeX, 2) + Math.pow(tempEdge.y - nodeY, 2)
        );
        return dist < 50; // Connection threshold
      });

      if (targetNode && connectingFrom !== targetNode.id) {
        const newEdge = {
          id: `edge-${Date.now()}`,
          from: connectingFrom,
          to: targetNode.id,
          label: ''
        };
        setEdges([...edges, newEdge]);
      }
    }
    setConnectingFrom(null);
    setTempEdge(null);
  }, [connectingFrom, tempEdge, nodes, edges, setEdges]);

  // Handle zoom with mouse wheel
  const handleWheel = useCallback((e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    const newZoom = Math.max(0.5, Math.min(2, zoom * delta));
    setZoom(newZoom);
  }, [zoom]);

  // Handle canvas click for node creation
  const handleCanvasClick = useCallback((e) => {
    // Don't create node if clicking on a node element
    if (e.target.closest('.node') || e.target.classList.contains('node')) {
      return;
    }
    
    // Check if click is on canvas background
    const isCanvasClick = e.target === canvasRef.current || 
                         e.target.id === 'canvas' ||
                         (e.target.classList && e.target.classList.contains('canvas')) ||
                         (e.target.tagName === 'svg' && !e.target.closest('.node'));
    
    if (tool === 'node' && isCanvasClick) {
      e.stopPropagation();
      const rect = canvasRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left - pan.x) / zoom;
      const y = (e.clientY - rect.top - pan.y) / zoom;

      const newNode = {
        id: `node-${Date.now()}`,
        x: x - 75,
        y: y - 25,
        width: 150,
        height: 50,
        text: 'New Node',
        color: '#4A90E2',
        borderColor: '#2E5C8A',
        borderWidth: 2,
        shape: selectedShape || 'rectangle',
        fontSize: 14,
        fontFamily: 'Inter, system-ui, sans-serif',
        fontColor: '#ffffff',
        fontWeight: 'normal',
        fontStyle: 'normal'
      };
      setNodes([...nodes, newNode]);
    } else if (tool === 'select' && isCanvasClick) {
      // Only deselect if clicking on canvas background
      onNodeSelect(null);
      onEdgeSelect(null);
    }
  }, [tool, pan, zoom, nodes, setNodes, selectedShape, onNodeSelect, onEdgeSelect]);

  // Handle node drag
  const handleNodeDrag = useCallback((nodeId, newX, newY) => {
    setNodes(nodes.map(node =>
      node.id === nodeId ? { ...node, x: newX, y: newY } : node
    ));
  }, [nodes, setNodes]);

  // Handle node connection start
  const handleNodeConnectStart = useCallback((nodeId) => {
    if (tool === 'edge') {
      setConnectingFrom(nodeId);
      const node = nodes.find(n => n.id === nodeId);
      if (node) {
        setTempEdge({
          x: node.x + node.width / 2,
          y: node.y + node.height / 2
        });
      }
    }
  }, [tool, nodes]);

  // Handle node deletion
  const handleNodeDelete = useCallback((nodeId) => {
    setNodes(nodes.filter(node => node.id !== nodeId));
    setEdges(edges.filter(edge => edge.from !== nodeId && edge.to !== nodeId));
  }, [nodes, edges, setNodes, setEdges]);

  // Handle edge deletion
  const handleEdgeDelete = useCallback((edgeId) => {
    setEdges(edges.filter(edge => edge.id !== edgeId));
  }, [edges, setEdges]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Delete' || e.key === 'Backspace') {
        if (selectedNode) {
          handleNodeDelete(selectedNode.id);
          onNodeSelect(null);
        } else if (selectedEdge) {
          handleEdgeDelete(selectedEdge.id);
          onEdgeSelect(null);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedNode, selectedEdge, handleNodeDelete, handleEdgeDelete, onNodeSelect, onEdgeSelect]);

  return (
    <div
      ref={canvasRef}
      id="canvas"
      className="canvas"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onWheel={handleWheel}
      onClick={handleCanvasClick}
      style={{ 
        cursor: tool === 'pan' ? 'grab' : tool === 'node' ? 'crosshair' : tool === 'delete' ? 'not-allowed' : 'default',
        backgroundColor: canvasBackground || '#1e1e1e'
      }}
    >
      <svg
        className="canvas-svg"
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          transformOrigin: '0 0'
        }}
      >
        {/* Render edges */}
        {edges.map(edge => {
          const fromNode = nodes.find(n => n.id === edge.from);
          const toNode = nodes.find(n => n.id === edge.to);
          
          if (!fromNode || !toNode) return null;

          const fromX = fromNode.x + fromNode.width / 2;
          const fromY = fromNode.y + fromNode.height / 2;
          const toX = toNode.x + toNode.width / 2;
          const toY = toNode.y + toNode.height / 2;

          return (
            <Edge
              key={edge.id}
              edge={edge}
              fromX={fromX}
              fromY={fromY}
              toX={toX}
              toY={toY}
              selected={selectedEdge?.id === edge.id}
              onClick={() => onEdgeSelect(edge)}
            />
          );
        })}

        {/* Render temporary edge */}
        {tempEdge && connectingFrom && (() => {
          const fromNode = nodes.find(n => n.id === connectingFrom);
          if (!fromNode) return null;
          const fromX = fromNode.x + fromNode.width / 2;
          const fromY = fromNode.y + fromNode.height / 2;
          return (
            <Edge
              key="temp-edge"
              edge={{ id: 'temp' }}
              fromX={fromX}
              fromY={fromY}
              toX={tempEdge.x}
              toY={tempEdge.y}
              isTemporary={true}
            />
          );
        })()}
      </svg>

      {/* Render nodes */}
      <div
        className="canvas-nodes"
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          transformOrigin: '0 0'
        }}
      >
        {nodes.map(node => (
          <Node
            key={node.id}
            node={node}
            selected={selectedNode?.id === node.id}
            onSelect={() => onNodeSelect(node)}
            onDrag={handleNodeDrag}
            onConnectStart={handleNodeConnectStart}
            onDelete={handleNodeDelete}
            onUpdate={onNodeUpdate}
            tool={tool}
            pan={pan}
            zoom={zoom}
            shape={node.shape || 'rectangle'}
          />
        ))}
      </div>
    </div>
  );
}

export default Canvas;

