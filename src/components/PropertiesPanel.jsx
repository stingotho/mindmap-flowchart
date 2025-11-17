import React, { useState, useEffect } from 'react';
import './PropertiesPanel.css';

function PropertiesPanel({ selectedNode, selectedEdge, onNodeUpdate, onEdgeUpdate, canvasBackground, onCanvasBackgroundChange }) {
  const [nodeText, setNodeText] = useState('');
  const [nodeColor, setNodeColor] = useState('#4A90E2');
  const [nodeBorderColor, setNodeBorderColor] = useState('#2E5C8A');
  const [nodeBorderWidth, setNodeBorderWidth] = useState(2);
  const [fontSize, setFontSize] = useState(14);
  const [fontFamily, setFontFamily] = useState('Inter, system-ui, sans-serif');
  const [fontColor, setFontColor] = useState('#ffffff');
  const [fontWeight, setFontWeight] = useState('normal');
  const [fontStyle, setFontStyle] = useState('normal');
  const [edgeLabel, setEdgeLabel] = useState('');

  useEffect(() => {
    if (selectedNode) {
      setNodeText(selectedNode.text || '');
      setNodeColor(selectedNode.color || '#4A90E2');
      setNodeBorderColor(selectedNode.borderColor || '#2E5C8A');
      setNodeBorderWidth(selectedNode.borderWidth || 2);
      setFontSize(selectedNode.fontSize || 14);
      setFontFamily(selectedNode.fontFamily || 'Inter, system-ui, sans-serif');
      setFontColor(selectedNode.fontColor || '#ffffff');
      setFontWeight(selectedNode.fontWeight || 'normal');
      setFontStyle(selectedNode.fontStyle || 'normal');
    }
  }, [selectedNode]);

  useEffect(() => {
    if (selectedEdge) {
      setEdgeLabel(selectedEdge.label || '');
    }
  }, [selectedEdge]);

  const handleNodeTextChange = (e) => {
    const newText = e.target.value;
    setNodeText(newText);
    if (selectedNode) {
      onNodeUpdate(selectedNode.id, { text: newText });
    }
  };

  const handleNodeColorChange = (e) => {
    const newColor = e.target.value;
    setNodeColor(newColor);
    if (selectedNode) {
      onNodeUpdate(selectedNode.id, { color: newColor });
    }
  };

  const handleNodeBorderColorChange = (e) => {
    const newColor = e.target.value;
    setNodeBorderColor(newColor);
    if (selectedNode) {
      onNodeUpdate(selectedNode.id, { borderColor: newColor });
    }
  };

  const handleEdgeLabelChange = (e) => {
    const newLabel = e.target.value;
    setEdgeLabel(newLabel);
    if (selectedEdge) {
      onEdgeUpdate(selectedEdge.id, { label: newLabel });
    }
  };

  if (!selectedNode && !selectedEdge) {
    return (
      <div className="properties-panel">
        <div className="properties-header">Properties</div>
        <div className="properties-content">
          <div className="properties-group">
            <label className="properties-label">Canvas Background</label>
            <div className="properties-color-input">
              <input
                type="color"
                value={canvasBackground || '#1e1e1e'}
                onChange={(e) => onCanvasBackgroundChange && onCanvasBackgroundChange(e.target.value)}
                className="properties-color-picker"
              />
              <input
                type="text"
                value={canvasBackground || '#1e1e1e'}
                onChange={(e) => onCanvasBackgroundChange && onCanvasBackgroundChange(e.target.value)}
                className="properties-color-text"
                placeholder="#1e1e1e"
              />
            </div>
          </div>
          <div className="properties-empty">
            <p>No selection</p>
            <p className="properties-hint">Select a node or edge to edit properties</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="properties-panel">
      <div className="properties-header">
        {selectedNode ? 'Node Properties' : 'Edge Properties'}
      </div>
      <div className="properties-content">
        {selectedNode && (
          <>
            <div className="properties-group">
              <label className="properties-label">Text</label>
              <input
                type="text"
                className="properties-input"
                value={nodeText}
                onChange={handleNodeTextChange}
                placeholder="Node text"
              />
            </div>

            <div className="properties-group">
              <label className="properties-label">Background Color</label>
              <div className="properties-color-input">
                <input
                  type="color"
                  value={nodeColor}
                  onChange={handleNodeColorChange}
                  className="properties-color-picker"
                />
                <input
                  type="text"
                  value={nodeColor}
                  onChange={(e) => {
                    setNodeColor(e.target.value);
                    if (selectedNode) {
                      onNodeUpdate(selectedNode.id, { color: e.target.value });
                    }
                  }}
                  className="properties-color-text"
                  placeholder="#4A90E2"
                />
              </div>
            </div>

            <div className="properties-group">
              <label className="properties-label">Border Color</label>
              <div className="properties-color-input">
                <input
                  type="color"
                  value={nodeBorderColor}
                  onChange={handleNodeBorderColorChange}
                  className="properties-color-picker"
                />
                <input
                  type="text"
                  value={nodeBorderColor}
                  onChange={(e) => {
                    setNodeBorderColor(e.target.value);
                    if (selectedNode) {
                      onNodeUpdate(selectedNode.id, { borderColor: e.target.value });
                    }
                  }}
                  className="properties-color-text"
                  placeholder="#2E5C8A"
                />
              </div>
            </div>

            <div className="properties-group">
              <label className="properties-label">Border Width</label>
              <input
                type="number"
                className="properties-input"
                value={nodeBorderWidth}
                onChange={(e) => {
                  const width = parseInt(e.target.value) || 0;
                  setNodeBorderWidth(width);
                  if (selectedNode) {
                    onNodeUpdate(selectedNode.id, { borderWidth: width });
                  }
                }}
                min="0"
                max="20"
              />
            </div>

            <div className="properties-group">
              <label className="properties-label">Font Family</label>
              <select
                className="properties-input"
                value={fontFamily}
                onChange={(e) => {
                  setFontFamily(e.target.value);
                  if (selectedNode) {
                    onNodeUpdate(selectedNode.id, { fontFamily: e.target.value });
                  }
                }}
              >
                <option value="Inter, system-ui, sans-serif">Inter</option>
                <option value="Arial, sans-serif">Arial</option>
                <option value="'Times New Roman', serif">Times New Roman</option>
                <option value="'Courier New', monospace">Courier New</option>
                <option value="Georgia, serif">Georgia</option>
                <option value="Verdana, sans-serif">Verdana</option>
                <option value="'Comic Sans MS', cursive">Comic Sans MS</option>
              </select>
            </div>

            <div className="properties-group">
              <label className="properties-label">Font Size</label>
              <input
                type="number"
                className="properties-input"
                value={fontSize}
                onChange={(e) => {
                  const size = parseInt(e.target.value) || 12;
                  setFontSize(size);
                  if (selectedNode) {
                    onNodeUpdate(selectedNode.id, { fontSize: size });
                  }
                }}
                min="8"
                max="72"
              />
            </div>

            <div className="properties-group">
              <label className="properties-label">Font Color</label>
              <div className="properties-color-input">
                <input
                  type="color"
                  value={fontColor}
                  onChange={(e) => {
                    setFontColor(e.target.value);
                    if (selectedNode) {
                      onNodeUpdate(selectedNode.id, { fontColor: e.target.value });
                    }
                  }}
                  className="properties-color-picker"
                />
                <input
                  type="text"
                  value={fontColor}
                  onChange={(e) => {
                    setFontColor(e.target.value);
                    if (selectedNode) {
                      onNodeUpdate(selectedNode.id, { fontColor: e.target.value });
                    }
                  }}
                  className="properties-color-text"
                  placeholder="#ffffff"
                />
              </div>
            </div>

            <div className="properties-group">
              <label className="properties-label">Font Weight</label>
              <select
                className="properties-input"
                value={fontWeight}
                onChange={(e) => {
                  setFontWeight(e.target.value);
                  if (selectedNode) {
                    onNodeUpdate(selectedNode.id, { fontWeight: e.target.value });
                  }
                }}
              >
                <option value="normal">Normal</option>
                <option value="bold">Bold</option>
                <option value="100">Thin</option>
                <option value="300">Light</option>
                <option value="500">Medium</option>
                <option value="700">Bold</option>
                <option value="900">Black</option>
              </select>
            </div>

            <div className="properties-group">
              <label className="properties-label">Font Style</label>
              <select
                className="properties-input"
                value={fontStyle}
                onChange={(e) => {
                  setFontStyle(e.target.value);
                  if (selectedNode) {
                    onNodeUpdate(selectedNode.id, { fontStyle: e.target.value });
                  }
                }}
              >
                <option value="normal">Normal</option>
                <option value="italic">Italic</option>
                <option value="oblique">Oblique</option>
              </select>
            </div>

            <div className="properties-group">
              <label className="properties-label">Position</label>
              <div className="properties-position">
                <div className="properties-position-item">
                  <span>X:</span>
                  <input
                    type="number"
                    value={Math.round(selectedNode.x)}
                    onChange={(e) => {
                      const x = parseInt(e.target.value) || 0;
                      onNodeUpdate(selectedNode.id, { x });
                    }}
                    className="properties-input-small"
                  />
                </div>
                <div className="properties-position-item">
                  <span>Y:</span>
                  <input
                    type="number"
                    value={Math.round(selectedNode.y)}
                    onChange={(e) => {
                      const y = parseInt(e.target.value) || 0;
                      onNodeUpdate(selectedNode.id, { y });
                    }}
                    className="properties-input-small"
                  />
                </div>
              </div>
            </div>

            <div className="properties-group">
              <label className="properties-label">Shape</label>
              <select
                className="properties-input"
                value={selectedNode.shape || 'rectangle'}
                onChange={(e) => onNodeUpdate(selectedNode.id, { shape: e.target.value })}
              >
                <option value="rectangle">Rectangle</option>
                <option value="circle">Circle</option>
                <option value="diamond">Diamond</option>
                <option value="rounded">Rounded Rectangle</option>
              </select>
            </div>

            <div className="properties-group">
              <label className="properties-label">Size</label>
              <div className="properties-position">
                <div className="properties-position-item">
                  <span>W:</span>
                  <input
                    type="number"
                    value={selectedNode.width}
                    onChange={(e) => {
                      const width = parseInt(e.target.value) || 100;
                      onNodeUpdate(selectedNode.id, { width });
                    }}
                    className="properties-input-small"
                    min="50"
                  />
                </div>
                <div className="properties-position-item">
                  <span>H:</span>
                  <input
                    type="number"
                    value={selectedNode.height}
                    onChange={(e) => {
                      const height = parseInt(e.target.value) || 50;
                      onNodeUpdate(selectedNode.id, { height });
                    }}
                    className="properties-input-small"
                    min="30"
                  />
                </div>
              </div>
            </div>
          </>
        )}

        {selectedEdge && (
          <div className="properties-group">
            <label className="properties-label">Label</label>
            <input
              type="text"
              className="properties-input"
              value={edgeLabel}
              onChange={handleEdgeLabelChange}
              placeholder="Edge label (optional)"
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default PropertiesPanel;

