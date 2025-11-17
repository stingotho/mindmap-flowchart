import { useCallback } from 'react';

export function useFileOperations(nodes, edges, setNodes, setEdges, canvasBackground, setCanvasBackground) {
  const handleSave = useCallback(async (filePath = null) => {
    if (!window.electronAPI) {
      console.error('Electron API not available');
      return;
    }

    const data = JSON.stringify({ nodes, edges, canvasBackground }, null, 2);

    try {
      let targetPath = filePath;
      
      if (!targetPath) {
        const result = await window.electronAPI.showSaveDialog({
          filters: [
            { name: 'Mindmap Files', extensions: ['mmf'] },
            { name: 'All Files', extensions: ['*'] }
          ],
          defaultPath: 'mindmap.mmf'
        });

        if (result.canceled) return;
        targetPath = result.filePath;
      }

      const result = await window.electronAPI.saveFile(targetPath, data);
      if (result.success) {
        console.log('File saved successfully');
      } else {
        alert(`Failed to save file: ${result.error}`);
      }
    } catch (error) {
      console.error('Error saving file:', error);
      alert(`Error saving file: ${error.message}`);
    }
  }, [nodes, edges, canvasBackground]);

  const handleLoad = useCallback(async (data = null) => {
    if (!window.electronAPI) {
      console.error('Electron API not available');
      return;
    }

    try {
      let fileData = data;

      if (!fileData) {
        // Open file dialog
        const result = await window.electronAPI.showOpenDialog({
          properties: ['openFile'],
          filters: [
            { name: 'Mindmap Files', extensions: ['mmf'] },
            { name: 'All Files', extensions: ['*'] }
          ]
        });
        
        if (result.canceled || !result.filePaths || result.filePaths.length === 0) return;
        
        // Read the file
        const readResult = await window.electronAPI.readFile(result.filePaths[0]);
        if (!readResult.success) {
          alert(`Failed to read file: ${readResult.error}`);
          return;
        }
        fileData = readResult.data;
      }

      const parsed = JSON.parse(fileData);
      if (parsed.nodes && parsed.edges) {
        setNodes(parsed.nodes);
        setEdges(parsed.edges);
        if (parsed.canvasBackground && setCanvasBackground) {
          setCanvasBackground(parsed.canvasBackground);
        }
      } else {
        throw new Error('Invalid file format');
      }
    } catch (error) {
      console.error('Error loading file:', error);
      alert(`Error loading file: ${error.message}`);
    }
  }, [setNodes, setEdges, setCanvasBackground]);

  const handleExport = useCallback(async (format) => {
    if (!window.electronAPI) {
      console.error('Electron API not available');
      return;
    }

    try {
      const result = await window.electronAPI.showExportDialog(format);
      if (result.canceled) return;

      const canvas = document.getElementById('canvas');
      if (!canvas) {
        alert('Canvas not found');
        return;
      }

      // Import export utilities dynamically
      const { exportToPNG, exportToSVG, exportToPDF } = await import('../utils/exportUtils');
      
      let exportData;
      switch (format) {
        case 'png':
          exportData = await exportToPNG(canvas, nodes, edges);
          await window.electronAPI.exportFile(result.filePath, exportData, 'png');
          break;
        case 'svg':
          exportData = await exportToSVG(canvas, nodes, edges);
          await window.electronAPI.exportFile(result.filePath, exportData, 'svg');
          break;
        case 'pdf':
          exportData = await exportToPDF(canvas, nodes, edges);
          await window.electronAPI.exportFile(result.filePath, exportData, 'pdf');
          break;
        default:
          throw new Error(`Unsupported export format: ${format}`);
      }

      console.log(`Exported to ${format} successfully`);
    } catch (error) {
      console.error('Error exporting file:', error);
      alert(`Error exporting file: ${error.message}`);
    }
  }, [nodes, edges]);

  return { handleSave, handleLoad, handleExport };
}

