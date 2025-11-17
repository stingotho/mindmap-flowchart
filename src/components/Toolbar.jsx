import React from 'react';
import './Toolbar.css';

function Toolbar({ tool, onToolChange, selectedShape, onShapeChange, onSave, onLoad, onExport, showGrid, onToggleGrid }) {
  const tools = [
    { id: 'select', label: 'Select', icon: '↖' },
    { id: 'node', label: 'Add Node', icon: '○' },
    { id: 'edge', label: 'Add Edge', icon: '→' },
    { id: 'pan', label: 'Pan', icon: '✋' },
    { id: 'delete', label: 'Delete', icon: '🗑' }
  ];

  const shapes = [
    { id: 'rectangle', label: 'Rectangle', icon: '▭' },
    { id: 'circle', label: 'Circle', icon: '○' },
    { id: 'diamond', label: 'Diamond', icon: '◇' },
    { id: 'rounded', label: 'Rounded', icon: '▢' }
  ];

  return (
    <div className="toolbar">
      <div className="toolbar-section">
        <div className="toolbar-title">Tools</div>
        <div className="toolbar-buttons">
          {tools.map(t => (
            <button
              key={t.id}
              className={`toolbar-button ${tool === t.id ? 'active' : ''}`}
              onClick={() => onToolChange(t.id)}
              title={t.label}
            >
              <span className="toolbar-icon">{t.icon}</span>
              <span className="toolbar-label">{t.label}</span>
            </button>
          ))}
        </div>
      </div>

      {tool === 'node' && (
        <>
          <div className="toolbar-divider"></div>
          <div className="toolbar-section">
            <div className="toolbar-title">Shapes</div>
            <div className="toolbar-buttons">
              {shapes.map(s => (
                <button
                  key={s.id}
                  className={`toolbar-button ${selectedShape === s.id ? 'active' : ''}`}
                  onClick={() => onShapeChange(s.id)}
                  title={s.label}
                >
                  <span className="toolbar-icon">{s.icon}</span>
                  <span className="toolbar-label">{s.label}</span>
                </button>
              ))}
            </div>
          </div>
        </>
      )}

      <div className="toolbar-divider"></div>

      <div className="toolbar-section">
        <div className="toolbar-title">View</div>
        <div className="toolbar-buttons">
          <button
            className={`toolbar-button ${showGrid ? 'active' : ''}`}
            onClick={onToggleGrid}
            title="Toggle Grid"
          >
            <span className="toolbar-icon">⊞</span>
            <span className="toolbar-label">Grid</span>
          </button>
        </div>
      </div>

      <div className="toolbar-divider"></div>

      <div className="toolbar-section">
        <div className="toolbar-title">File</div>
        <div className="toolbar-buttons">
          <button
            className="toolbar-button"
            onClick={onSave}
            title="Save (Ctrl+S)"
          >
            <span className="toolbar-icon">💾</span>
            <span className="toolbar-label">Save</span>
          </button>
          <button
            className="toolbar-button"
            onClick={onLoad}
            title="Open (Ctrl+O)"
          >
            <span className="toolbar-icon">📂</span>
            <span className="toolbar-label">Open</span>
          </button>
          <div className="toolbar-dropdown">
            <button
              className="toolbar-button"
              title="Export"
            >
              <span className="toolbar-icon">📤</span>
              <span className="toolbar-label">Export</span>
              <span className="toolbar-arrow">▼</span>
            </button>
            <div className="toolbar-dropdown-content">
              <button onClick={() => onExport('png')}>Export as PNG</button>
              <button onClick={() => onExport('svg')}>Export as SVG</button>
              <button onClick={() => onExport('pdf')}>Export as PDF</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Toolbar;

