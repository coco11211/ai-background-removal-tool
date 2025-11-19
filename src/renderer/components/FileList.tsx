import React from 'react';
import { ImageFile } from '../App';

interface FileListProps {
  files: ImageFile[];
  selectedFileId: string | null;
  onSelectFile: (id: string) => void;
  onProcessFile: (id: string) => void;
  modelLoaded: boolean;
}

const FileList: React.FC<FileListProps> = ({
  files,
  selectedFileId,
  onSelectFile,
  onProcessFile,
  modelLoaded
}) => {
  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div className="file-list">
      {files.map((file) => (
        <div
          key={file.id}
          className={`file-item ${file.id === selectedFileId ? 'active' : ''}`}
          onClick={() => onSelectFile(file.id)}
        >
          <div className="file-item-name" title={file.name}>
            {file.name}
          </div>
          <div className="file-item-size">{formatFileSize(file.size)}</div>
          <div className="file-item-status">
            {file.status === 'pending' && (
              <span className="status-badge">Pending</span>
            )}
            {file.status === 'processing' && (
              <span className="status-badge processing">Processing...</span>
            )}
            {file.status === 'completed' && (
              <span className="status-badge completed">✓ Completed</span>
            )}
            {file.status === 'error' && (
              <span className="status-badge error">✗ Error</span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default FileList;
