import React from 'react';
import './Edge.css';

function Edge({ edge, fromX, fromY, toX, toY, selected, onClick, isTemporary = false }) {
  // Calculate control points for bezier curve
  const dx = toX - fromX;
  const dy = toY - fromY;
  const controlPoint1X = fromX + dx * 0.5;
  const controlPoint1Y = fromY;
  const controlPoint2X = fromX + dx * 0.5;
  const controlPoint2Y = toY;

  const pathData = `M ${fromX} ${fromY} C ${controlPoint1X} ${controlPoint1Y}, ${controlPoint2X} ${controlPoint2Y}, ${toX} ${toY}`;

  return (
    <g className={`edge-group ${selected ? 'edge-selected' : ''} ${isTemporary ? 'edge-temporary' : ''}`}>
      <path
        d={pathData}
        className="edge-path"
        stroke={isTemporary ? '#999' : selected ? '#4A90E2' : '#666'}
        strokeWidth={selected ? 3 : 2}
        fill="none"
        markerEnd={isTemporary ? 'none' : 'url(#arrowhead)'}
        onClick={onClick}
      />
      {!isTemporary && edge.label && (
        <text
          x={(fromX + toX) / 2}
          y={(fromY + toY) / 2 - 5}
          className="edge-label"
          textAnchor="middle"
          fontSize="12"
          fill="#333"
        >
          {edge.label}
        </text>
      )}
      <defs>
        <marker
          id="arrowhead"
          markerWidth="10"
          markerHeight="10"
          refX="9"
          refY="3"
          orient="auto"
        >
          <polygon
            points="0 0, 10 3, 0 6"
            fill={selected ? '#4A90E2' : '#666'}
          />
        </marker>
      </defs>
    </g>
  );
}

export default Edge;

