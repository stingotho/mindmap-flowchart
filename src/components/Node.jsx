import React, { useState, useRef, useEffect } from 'react';
import './Node.css';

function Node({ node, selected, onSelect, onDrag, onConnectStart, onDelete, onUpdate, tool, pan, zoom, shape }) {
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(node.text);
  const nodeRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    setEditText(node.text);
  }, [node.text]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleMouseDown = (e) => {
    if (tool === 'delete') {
      e.stopPropagation();
      if (onDelete) {
        onDelete(node.id);
      }
      return;
    }
    
    if (tool === 'select' || tool === 'edge') {
      e.stopPropagation();
      onSelect();
      
      if (tool === 'select') {
        setIsDragging(true);
        const canvas = document.getElementById('canvas');
        const canvasRect = canvas.getBoundingClientRect();
        
        setDragOffset({
          x: (e.clientX - canvasRect.left - pan.x) / zoom - node.x - node.width / 2,
          y: (e.clientY - canvasRect.top - pan.y) / zoom - node.y - node.height / 2
        });
      } else if (tool === 'edge') {
        onConnectStart(node.id);
      }
    }
  };

  const handleMouseMove = (e) => {
    if (isDragging && tool === 'select' && pan !== undefined && zoom !== undefined) {
      const canvas = document.getElementById('canvas');
      const canvasRect = canvas.getBoundingClientRect();
      
      const newX = (e.clientX - canvasRect.left - pan.x) / zoom - dragOffset.x;
      const newY = (e.clientY - canvasRect.top - pan.y) / zoom - dragOffset.y;
      
      onDrag(node.id, newX, newY);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, dragOffset, tool, pan, zoom]);

  const handleDoubleClick = () => {
    if (tool === 'select') {
      setIsEditing(true);
    }
  };

  const handleTextChange = (e) => {
    setEditText(e.target.value);
  };

  const handleTextBlur = () => {
    setIsEditing(false);
    if (editText !== node.text && onUpdate) {
      onUpdate(node.id, { text: editText });
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      setIsEditing(false);
      if (editText !== node.text && onUpdate) {
        onUpdate(node.id, { text: editText });
      }
    } else if (e.key === 'Escape') {
      setEditText(node.text);
      setIsEditing(false);
    }
  };

  const nodeShape = shape || node.shape || 'rectangle';
  const getShapeStyle = () => {
    const baseStyle = {
      left: `${node.x}px`,
      top: `${node.y}px`,
      width: `${node.width}px`,
      height: `${node.height}px`,
      backgroundColor: node.color || '#4A90E2',
      borderColor: node.borderColor || '#2E5C8A',
      borderWidth: `${node.borderWidth || 2}px`,
      borderStyle: 'solid'
    };

    switch (nodeShape) {
      case 'circle':
        return {
          ...baseStyle,
          borderRadius: '50%',
          width: `${Math.max(node.width, node.height)}px`,
          height: `${Math.max(node.width, node.height)}px`
        };
      case 'diamond':
        return {
          ...baseStyle,
          borderRadius: '0',
          transform: 'rotate(45deg)',
          transformOrigin: 'center'
        };
      case 'rounded':
        return {
          ...baseStyle,
          borderRadius: '20px'
        };
      default: // rectangle
        return {
          ...baseStyle,
          borderRadius: '8px'
        };
    }
  };

  return (
    <div
      ref={nodeRef}
      className={`node node-${nodeShape} ${selected ? 'node-selected' : ''}`}
      style={getShapeStyle()}
      onMouseDown={handleMouseDown}
      onDoubleClick={handleDoubleClick}
    >
      {isEditing ? (
        <input
          ref={inputRef}
          type="text"
          value={editText}
          onChange={handleTextChange}
          onBlur={handleTextBlur}
          onKeyDown={handleKeyDown}
          className="node-input"
          style={{
            width: '100%',
            height: '100%',
            border: 'none',
            background: 'transparent',
            color: node.fontColor || '#ffffff',
            fontSize: `${node.fontSize || 14}px`,
            fontFamily: node.fontFamily || 'Inter, system-ui, sans-serif',
            fontWeight: node.fontWeight || 'normal',
            fontStyle: node.fontStyle || 'normal',
            textAlign: 'center',
            outline: '2px solid rgba(255, 255, 255, 0.3)'
          }}
        />
      ) : (
        <div 
          className={`node-text ${nodeShape === 'diamond' ? 'node-text-diamond' : ''}`}
          style={{
            color: node.fontColor || '#ffffff',
            fontSize: `${node.fontSize || 14}px`,
            fontFamily: node.fontFamily || 'Inter, system-ui, sans-serif',
            fontWeight: node.fontWeight || 'normal',
            fontStyle: node.fontStyle || 'normal'
          }}
        >
          {node.text}
        </div>
      )}
    </div>
  );
}

export default Node;

