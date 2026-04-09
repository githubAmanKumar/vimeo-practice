import React, { useState } from 'react';
import axios from 'axios';
import { Upload, CheckCircle, XCircle, Loader } from 'lucide-react';

const API_URL = 'http://localhost:5000/api';

function VideoUpload({ onUploadComplete }) {
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [status, setStatus] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type.startsWith('video/')) {
      setFile(selectedFile);
      setStatus(null);
    } else {
      alert('Please select a valid video file');
    }
  };

  const handleUpload = async () => {
    if (!file || !title) {
      alert('Please provide title and video file');
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append('video', file);
    formData.append('title', title);
    formData.append('description', description);
    formData.append('userId', 'user_123'); // In production, get from auth

    try {
      const response = await axios.post(`${API_URL}/upload`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          setUploadProgress(percentCompleted);
        },
      });

      setStatus({ type: 'success', message: 'Video uploaded successfully! Processing on Vimeo...' });
      
      // Poll for video status
      pollVideoStatus(response.data.video.id);
      
      setTimeout(() => {
        onUploadComplete();
      }, 2000);
    } catch (error) {
      console.error('Upload error:', error);
      setStatus({ type: 'error', message: 'Upload failed. Please try again.' });
    } finally {
      setUploading(false);
    }
  };

  const pollVideoStatus = async (videoId) => {
    const interval = setInterval(async () => {
      try {
        const response = await axios.get(`${API_URL}/video/${videoId}/status`);
        if (response.data.status === 'READY') {
          clearInterval(interval);
          setStatus({ type: 'success', message: 'Video processing complete! Ready to watch.' });
        }
      } catch (error) {
        console.error('Status check failed:', error);
      }
    }, 5000);
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Upload New Video</h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Video Title *
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            placeholder="Enter video title"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="4"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            placeholder="Enter video description"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Video File *
          </label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
            <input
              type="file"
              onChange={handleFileChange}
              accept="video/*"
              className="hidden"
              id="video-upload"
            />
            <label
              htmlFor="video-upload"
              className="cursor-pointer inline-flex items-center space-x-2 text-purple-600 hover:text-purple-700"
            >
              <Upload size={24} />
              <span>{file ? file.name : 'Choose video file'}</span>
            </label>
            {file && (
              <p className="text-sm text-gray-500 mt-2">
                Size: {(file.size / (1024 * 1024)).toFixed(2)} MB
              </p>
            )}
          </div>
        </div>

        {uploadProgress > 0 && uploadProgress < 100 && (
          <div className="space-y-2">
            <div className="bg-gray-200 rounded-full h-2 overflow-hidden">
              <div
                className="bg-purple-600 h-2 transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
            <p className="text-sm text-gray-600 text-center">
              Uploading: {uploadProgress}%
            </p>
          </div>
        )}

        {status && (
          <div className={`flex items-center space-x-2 p-3 rounded-md ${
            status.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'
          }`}>
            {status.type === 'success' ? (
              <CheckCircle size={20} />
            ) : (
              <XCircle size={20} />
            )}
            <span>{status.message}</span>
          </div>
        )}

        <button
          onClick={handleUpload}
          disabled={uploading || !file || !title}
          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-2 px-4 rounded-md hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
        >
          {uploading ? (
            <>
              <Loader size={20} className="animate-spin" />
              <span>Uploading...</span>
            </>
          ) : (
            <>
              <Upload size={20} />
              <span>Upload Video</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export default VideoUpload;