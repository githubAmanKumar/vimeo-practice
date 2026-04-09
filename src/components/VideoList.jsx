import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Play, Eye, Clock } from 'lucide-react';

const API_URL = 'http://localhost:5000/api';

function VideoList({ onVideoSelect }) {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    try {
      const response = await axios.get(`${API_URL}/videos`);
      setVideos(response.data);
    } catch (error) {
      console.error('Failed to fetch videos:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDuration = (seconds) => {
    if (!seconds) return 'N/A';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {videos.map((video) => (
        <div
          key={video.id}
          className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => onVideoSelect(video.id)}
        >
          <div className="relative pb-56 bg-gray-900">
            {video.thumbnail ? (
              <img
                src={video.thumbnail}
                alt={video.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <Play size={48} className="text-white opacity-50" />
              </div>
            )}
            <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
              {formatDuration(video.duration)}
            </div>
          </div>

          <div className="p-4">
            <h3 className="font-semibold text-lg text-gray-800 mb-2 line-clamp-1">
              {video.title}
            </h3>
            <p className="text-gray-600 text-sm mb-3 line-clamp-2">
              {video.description || 'No description'}
            </p>

            <div className="flex items-center justify-between text-sm text-gray-500">
              <div className="flex items-center space-x-1">
                <Eye size={16} />
                <span>{video.views} views</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock size={16} />
                <span>{new Date(video.createdAt).toLocaleDateString()}</span>
              </div>
            </div>

            {video.user && (
              <div className="mt-2 text-sm text-purple-600">
                By: {video.user.name}
              </div>
            )}
          </div>
        </div>
      ))}

      {videos.length === 0 && (
        <div className="col-span-full text-center py-12">
          <p className="text-gray-500">No videos uploaded yet</p>
        </div>
      )}
    </div>
  );
}

export default VideoList;