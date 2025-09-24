import React, { useState } from 'react';
import api from '../api/api';

export default function FileUploader({ projectId, onUploaded }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  // handle file upload
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;

    try {
      const fd = new FormData();
      fd.append('file', file);

      setLoading(true);

      const res = await api.post(`/uploads/${projectId}`, fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      onUploaded(res.data); // pass uploaded file info back to parent
    } catch (err) {
      console.error('Upload failed:', err);
      alert('File upload failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
        disabled={loading}
      />
      <button type="submit" disabled={loading || !file}>
        {loading ? 'Uploading...' : 'Upload'}
      </button>
    </form>
  );
}
