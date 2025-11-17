import React from 'react';
import './Toolbar.css';

function Toolbar({ tool, onToolChange, onSave, onLoad, onExport }) {
  const tools = [
    { id: 'select', label: 'Select', icon: '↖' },
    { id: 'node', label: 'Add Node', icon: '○' },
    { id: 'edge', label: 'Add Edge', icon: '→' },
    { id: 'pan', label: 'Pan', icon: '✋' },
    { id: 'delete', label: 'Delete', icon: '🗑' }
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

