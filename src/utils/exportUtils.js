import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export async function exportToPNG(canvasElement, nodes, edges) {
  try {
    // Create a temporary container to render the canvas content
    const container = document.createElement('div');
    container.style.position = 'absolute';
    container.style.left = '-9999px';
    container.style.width = canvasElement.offsetWidth + 'px';
    container.style.height = canvasElement.offsetHeight + 'px';
    container.style.backgroundColor = 'white';
    document.body.appendChild(container);

    // Create SVG for edges
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', canvasElement.offsetWidth);
    svg.setAttribute('height', canvasElement.offsetHeight);
    svg.style.position = 'absolute';
    svg.style.top = '0';
    svg.style.left = '0';

    // Draw edges
    edges.forEach(edge => {
      const fromNode = nodes.find(n => n.id === edge.from);
      const toNode = nodes.find(n => n.id === edge.to);
      if (!fromNode || !toNode) return;

      const fromX = fromNode.x + fromNode.width / 2;
      const fromY = fromNode.y + fromNode.height / 2;
      const toX = toNode.x + toNode.width / 2;
      const toY = toNode.y + toNode.height / 2;

      const dx = toX - fromX;
      const controlPoint1X = fromX + dx * 0.5;
      const controlPoint1Y = fromY;
      const controlPoint2X = fromX + dx * 0.5;
      const controlPoint2Y = toY;

      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', `M ${fromX} ${fromY} C ${controlPoint1X} ${controlPoint1Y}, ${controlPoint2X} ${controlPoint2Y}, ${toX} ${toY}`);
      path.setAttribute('stroke', '#666');
      path.setAttribute('stroke-width', '2');
      path.setAttribute('fill', 'none');
      svg.appendChild(path);
    });

    container.appendChild(svg);

    // Draw nodes
    nodes.forEach(node => {
      const nodeDiv = document.createElement('div');
      nodeDiv.style.position = 'absolute';
      nodeDiv.style.left = node.x + 'px';
      nodeDiv.style.top = node.y + 'px';
      nodeDiv.style.width = node.width + 'px';
      nodeDiv.style.height = node.height + 'px';
      nodeDiv.style.backgroundColor = node.color || '#4A90E2';
      nodeDiv.style.border = `2px solid ${node.borderColor || '#2E5C8A'}`;
      nodeDiv.style.borderRadius = '8px';
      nodeDiv.style.display = 'flex';
      nodeDiv.style.alignItems = 'center';
      nodeDiv.style.justifyContent = 'center';
      nodeDiv.style.color = 'white';
      nodeDiv.style.fontSize = '14px';
      nodeDiv.style.fontWeight = '500';
      nodeDiv.textContent = node.text;
      container.appendChild(nodeDiv);
    });

    // Capture as image
    const canvas = await html2canvas(container, {
      backgroundColor: '#ffffff',
      scale: 2,
      logging: false
    });

    document.body.removeChild(container);

    // Convert to base64
    return canvas.toDataURL('image/png').split(',')[1]; // Return base64 without data URL prefix
  } catch (error) {
    console.error('Error exporting to PNG:', error);
    throw error;
  }
}

export async function exportToSVG(canvasElement, nodes, edges) {
  try {
    const width = canvasElement.offsetWidth;
    const height = canvasElement.offsetHeight;

    let svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
      <polygon points="0 0, 10 3, 0 6" fill="#666" />
    </marker>
  </defs>
  <rect width="${width}" height="${height}" fill="white" />
`;

    // Draw edges
    edges.forEach(edge => {
      const fromNode = nodes.find(n => n.id === edge.from);
      const toNode = nodes.find(n => n.id === edge.to);
      if (!fromNode || !toNode) return;

      const fromX = fromNode.x + fromNode.width / 2;
      const fromY = fromNode.y + fromNode.height / 2;
      const toX = toNode.x + toNode.width / 2;
      const toY = toNode.y + toNode.height / 2;

      const dx = toX - fromX;
      const controlPoint1X = fromX + dx * 0.5;
      const controlPoint1Y = fromY;
      const controlPoint2X = fromX + dx * 0.5;
      const controlPoint2Y = toY;

      svg += `  <path d="M ${fromX} ${fromY} C ${controlPoint1X} ${controlPoint1Y}, ${controlPoint2X} ${controlPoint2Y}, ${toX} ${toY}" 
    stroke="#666" stroke-width="2" fill="none" marker-end="url(#arrowhead)" />\n`;

      if (edge.label) {
        svg += `  <text x="${(fromX + toX) / 2}" y="${(fromY + toY) / 2 - 5}" 
    text-anchor="middle" font-size="12" fill="#333">${edge.label}</text>\n`;
      }
    });

    // Draw nodes
    nodes.forEach(node => {
      svg += `  <rect x="${node.x}" y="${node.y}" width="${node.width}" height="${node.height}" 
    fill="${node.color || '#4A90E2'}" stroke="${node.borderColor || '#2E5C8A'}" 
    stroke-width="2" rx="8" />\n`;
      svg += `  <text x="${node.x + node.width / 2}" y="${node.y + node.height / 2}" 
    text-anchor="middle" dominant-baseline="middle" fill="white" 
    font-size="14" font-weight="500">${escapeXml(node.text)}</text>\n`;
    });

    svg += '</svg>';

    return svg;
  } catch (error) {
    console.error('Error exporting to SVG:', error);
    throw error;
  }
}

export async function exportToPDF(canvasElement, nodes, edges) {
  try {
    // First export to PNG, then convert to PDF
    const pngData = await exportToPNG(canvasElement, nodes, edges);
    
    const width = canvasElement.offsetWidth;
    const height = canvasElement.offsetHeight;
    
    // Convert pixels to mm (assuming 96 DPI)
    const mmWidth = (width / 96) * 25.4;
    const mmHeight = (height / 96) * 25.4;

    const pdf = new jsPDF({
      orientation: mmWidth > mmHeight ? 'landscape' : 'portrait',
      unit: 'mm',
      format: [mmWidth, mmHeight]
    });

    const imgData = 'data:image/png;base64,' + pngData;
    pdf.addImage(imgData, 'PNG', 0, 0, mmWidth, mmHeight);

    // Get PDF as array buffer, then convert to base64
    const pdfArrayBuffer = pdf.output('arraybuffer');
    const base64 = btoa(String.fromCharCode(...new Uint8Array(pdfArrayBuffer)));
    return base64;
  } catch (error) {
    console.error('Error exporting to PDF:', error);
    throw error;
  }
}

function escapeXml(unsafe) {
  return unsafe.replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '&': return '&amp;';
      case '\'': return '&apos;';
      case '"': return '&quot;';
      default: return c;
    }
  });
}

