# Mindmap Flowchart

A cross-platform mindmap and flowchart application built with Electron and React.

## Features

- Create and edit mindmap nodes
- Connect nodes with edges/arrows
- Pan and zoom the canvas
- Save and load mindmap files (.mmf format)
- Export to PNG, SVG, and PDF
- Cross-platform support (Windows, macOS, Linux)

## Development

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Setup

1. Install dependencies:
```bash
npm install
```

2. Run in development mode:
```bash
npm run electron:dev
```

This will start the Vite dev server and launch Electron.

### Building

Build for your current platform:
```bash
npm run build:app
```

Build for specific platforms:
```bash
npm run build:win    # Windows
npm run build:mac    # macOS
npm run build:linux  # Linux
```

Built installers will be in the `dist` folder.

## Usage

### Tools

- **Select**: Click and drag nodes to move them. Double-click to edit text.
- **Add Node**: Click on the canvas to create a new node.
- **Add Edge**: Click on a node, then click on another node to connect them.
- **Pan**: Click and drag to pan the canvas. Or use middle mouse button.
- **Delete**: Click on nodes or edges to delete them.

### Keyboard Shortcuts

- `Delete` or `Backspace`: Delete selected node or edge
- `Ctrl+S` (or `Cmd+S` on Mac): Save file
- `Ctrl+O` (or `Cmd+O` on Mac): Open file
- `Ctrl+Shift+S` (or `Cmd+Shift+S` on Mac): Save As

### File Format

Mindmap files are saved as JSON with the following structure:
```json
{
  "nodes": [
    {
      "id": "node-123",
      "x": 100,
      "y": 100,
      "width": 150,
      "height": 50,
      "text": "Node text",
      "color": "#4A90E2",
      "borderColor": "#2E5C8A"
    }
  ],
  "edges": [
    {
      "id": "edge-456",
      "from": "node-123",
      "to": "node-789",
      "label": ""
    }
  ]
}
```

## Icons

Application icons should be placed in the `assets` folder:
- `icon.ico` - Windows icon
- `icon.icns` - macOS icon
- `icon.png` - Linux icon

See `assets/README.md` for more information on generating icons.

## License

MIT

