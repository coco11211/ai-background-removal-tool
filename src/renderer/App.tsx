import React, { useState, useEffect, useCallback, useRef } from 'react';
import BackgroundRemover from './components/BackgroundRemover';
import FileList from './components/FileList';
import DropZone from './components/DropZone';

export interface ImageFile {
  id: string;
  path: string;
  name: string;
  size: number;
  originalImage: string;
  processedImage: string | null;
  status: 'pending' | 'processing' | 'completed' | 'error';
  error?: string;
}

const App: React.FC = () => {
  const [files, setFiles] = useState<ImageFile[]>([]);
  const [selectedFileId, setSelectedFileId] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [backgroundRemover, setBackgroundRemover] = useState<BackgroundRemover | null>(null);
  const [modelLoaded, setModelLoaded] = useState(false);
  const [outputFormat, setOutputFormat] = useState<'transparent' | 'white' | 'black'>('transparent');

  // Initialize background remover
  useEffect(() => {
    const remover = new BackgroundRemover();
    remover.loadModel().then(() => {
      setModelLoaded(true);
      setBackgroundRemover(remover);
    });
  }, []);

  const selectedFile = files.find(f => f.id === selectedFileId);

  const handleFilesSelected = useCallback(async (filePaths: Array<{path: string; name: string; size: number}>) => {
    const newFiles: ImageFile[] = await Promise.all(
      filePaths.map(async (file) => {
        const dataUrl = await readFileAsDataUrl(file.path);
        return {
          id: `${Date.now()}-${Math.random()}`,
          path: file.path,
          name: file.name,
          size: file.size,
          originalImage: dataUrl,
          processedImage: null,
          status: 'pending' as const
        };
      })
    );

    setFiles(prev => [...prev, ...newFiles]);
    if (!selectedFileId && newFiles.length > 0) {
      setSelectedFileId(newFiles[0].id);
    }
  }, [selectedFileId]);

  const readFileAsDataUrl = (filePath: string): Promise<string> => {
    return new Promise((resolve, reject) => {
      const fs = require('fs');
      fs.readFile(filePath, (err: Error, data: Buffer) => {
        if (err) {
          reject(err);
          return;
        }
        const base64 = data.toString('base64');
        const ext = filePath.split('.').pop()?.toLowerCase();
        const mimeType = ext === 'png' ? 'image/png' :
                        ext === 'jpg' || ext === 'jpeg' ? 'image/jpeg' :
                        ext === 'webp' ? 'image/webp' : 'image/png';
        resolve(`data:${mimeType};base64,${base64}`);
      });
    });
  };

  const handleProcessImage = useCallback(async (fileId: string) => {
    if (!backgroundRemover || !modelLoaded) {
      return;
    }

    const file = files.find(f => f.id === fileId);
    if (!file || file.status === 'processing') {
      return;
    }

    setFiles(prev => prev.map(f =>
      f.id === fileId ? { ...f, status: 'processing' } : f
    ));

    try {
      const result = await backgroundRemover.removeBackground(file.originalImage, outputFormat);

      setFiles(prev => prev.map(f =>
        f.id === fileId ? { ...f, processedImage: result, status: 'completed' } : f
      ));
    } catch (error) {
      console.error('Processing error:', error);
      setFiles(prev => prev.map(f =>
        f.id === fileId ? { ...f, status: 'error', error: (error as Error).message } : f
      ));
    }
  }, [backgroundRemover, modelLoaded, files, outputFormat]);

  const handleProcessAll = useCallback(async () => {
    if (!backgroundRemover || !modelLoaded || isProcessing) {
      return;
    }

    setIsProcessing(true);
    const pendingFiles = files.filter(f => f.status === 'pending' || f.status === 'error');

    for (const file of pendingFiles) {
      await handleProcessImage(file.id);
    }

    setIsProcessing(false);
  }, [backgroundRemover, modelLoaded, isProcessing, files, handleProcessImage]);

  const handleSave = useCallback(async () => {
    if (!selectedFile || !selectedFile.processedImage) {
      return;
    }

    try {
      // Convert data URL to buffer
      const base64Data = selectedFile.processedImage.split(',')[1];
      const buffer = Buffer.from(base64Data, 'base64');

      const fileName = selectedFile.name.replace(/\.[^/.]+$/, '') + '_no_bg.png';
      const result = await window.electronAPI.saveFile(buffer.buffer, fileName);

      if (result.success) {
        // Show success notification
        console.log('File saved successfully:', result.path);
      }
    } catch (error) {
      console.error('Save error:', error);
    }
  }, [selectedFile]);

  const handleClearAll = useCallback(() => {
    setFiles([]);
    setSelectedFileId(null);
  }, []);

  const handleSelectFile = useCallback(async () => {
    const result = await window.electronAPI.selectFile();
    if (result) {
      handleFilesSelected(result);
    }
  }, [handleFilesSelected]);

  return (
    <div className="app">
      <header className="header">
        <div className="header-title">
          <h1>🎨 AI Background Removal</h1>
        </div>
        <div className="header-actions">
          {!modelLoaded && (
            <span className="loading-text">Loading AI model...</span>
          )}
          <button
            className="button button-secondary"
            onClick={handleSelectFile}
            disabled={!modelLoaded}
          >
            📁 Select Files
          </button>
          <button
            className="button button-primary"
            onClick={handleProcessAll}
            disabled={!modelLoaded || files.length === 0 || isProcessing}
          >
            {isProcessing ? '⚙️ Processing...' : '✨ Process All'}
          </button>
        </div>
      </header>

      <div className="main-content">
        <aside className="sidebar">
          {files.length > 0 ? (
            <>
              <FileList
                files={files}
                selectedFileId={selectedFileId}
                onSelectFile={setSelectedFileId}
                onProcessFile={handleProcessImage}
                modelLoaded={modelLoaded}
              />
              <div style={{ padding: '16px', borderTop: '1px solid var(--border-color)' }}>
                <button
                  className="button button-secondary"
                  onClick={handleClearAll}
                  style={{ width: '100%' }}
                >
                  🗑️ Clear All
                </button>
              </div>
            </>
          ) : (
            <div className="empty-state">
              <div className="empty-state-icon">📂</div>
              <div className="empty-state-text">No files yet</div>
            </div>
          )}
        </aside>

        <main className="workspace">
          {files.length === 0 ? (
            <DropZone onFilesDropped={handleFilesSelected} disabled={!modelLoaded} />
          ) : selectedFile ? (
            <>
              <div className="image-preview-container">
                <div className="image-preview-panel">
                  <div className="image-preview-header">Original</div>
                  <div className="image-preview">
                    <img src={selectedFile.originalImage} alt="Original" />
                  </div>
                </div>

                <div className="image-preview-panel">
                  <div className="image-preview-header">Processed</div>
                  <div className="image-preview">
                    {selectedFile.status === 'processing' && (
                      <div className="loading-overlay">
                        <div className="spinner"></div>
                        <div className="loading-text">Removing background...</div>
                      </div>
                    )}
                    {selectedFile.processedImage ? (
                      <img src={selectedFile.processedImage} alt="Processed" />
                    ) : selectedFile.status === 'error' ? (
                      <div style={{ color: 'var(--text-secondary)' }}>
                        ❌ Error: {selectedFile.error || 'Processing failed'}
                      </div>
                    ) : (
                      <div style={{ color: 'var(--text-secondary)' }}>
                        Click "Process" to remove background
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="controls">
                <div className="control-group">
                  <label className="control-label">Background:</label>
                  <select
                    value={outputFormat}
                    onChange={(e) => setOutputFormat(e.target.value as any)}
                  >
                    <option value="transparent">Transparent</option>
                    <option value="white">White</option>
                    <option value="black">Black</option>
                  </select>
                </div>

                <div style={{ flex: 1 }}></div>

                {selectedFile.status !== 'completed' ? (
                  <button
                    className="button button-primary"
                    onClick={() => handleProcessImage(selectedFile.id)}
                    disabled={!modelLoaded || selectedFile.status === 'processing'}
                  >
                    {selectedFile.status === 'processing' ? '⚙️ Processing...' : '✨ Process Image'}
                  </button>
                ) : (
                  <button
                    className="button button-primary"
                    onClick={handleSave}
                  >
                    💾 Save Image
                  </button>
                )}
              </div>
            </>
          ) : null}
        </main>
      </div>
    </div>
  );
};

export default App;
