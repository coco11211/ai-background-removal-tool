import React, { useState, useCallback } from 'react';

interface DropZoneProps {
  onFilesDropped: (files: Array<{path: string; name: string; size: number}>) => void;
  disabled?: boolean;
}

const DropZone: React.FC<DropZoneProps> = ({ onFilesDropped, disabled }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled) {
      setIsDragging(true);
    }
  }, [disabled]);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (disabled) return;

    const files = Array.from(e.dataTransfer.files);
    const imageFiles = files.filter(file =>
      file.type.startsWith('image/')
    );

    if (imageFiles.length > 0) {
      const fileData = imageFiles.map(file => ({
        path: (file as any).path || file.name,
        name: file.name,
        size: file.size
      }));

      // Read files using fs if path is available
      const fs = require('fs');
      const validFiles = fileData.filter(f => {
        try {
          return fs.existsSync(f.path);
        } catch {
          return false;
        }
      });

      if (validFiles.length > 0) {
        onFilesDropped(validFiles);
      }
    }
  }, [disabled, onFilesDropped]);

  const handleClick = useCallback(async () => {
    if (disabled) return;

    const result = await window.electronAPI.selectFile();
    if (result) {
      onFilesDropped(result);
    }
  }, [disabled, onFilesDropped]);

  return (
    <div
      className={`drop-zone ${isDragging ? 'drag-over' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={handleClick}
    >
      <div className="drop-zone-icon">📁</div>
      <div className="drop-zone-text">
        {disabled ? 'Loading AI model...' : 'Drop images here or click to select'}
      </div>
      <div className="drop-zone-hint">
        Supports JPG, PNG, WEBP, BMP
      </div>
    </div>
  );
};

export default DropZone;
