import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Eye, Calendar, User, Loader } from 'lucide-react';

const API_URL = 'http://localhost:5000/api';

function VideoPlayer({ videoId }) {
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [viewRecorded, setViewRecorded] = useState(false);

  useEffect(() => {
    fetchVideoDetails();
  }, [videoId]);

  const fetchVideoDetails = async () => {
    try {
      const response = await axios.get(`${API_URL}/video/${videoId}`);
      setVideo(response.data);
      console.log('Video details:', response.data);
      
      // Record view if not already recorded
      if (!viewRecorded) {
        await axios.post(`${API_URL}/video/${videoId}/view`);
        setViewRecorded(true);
      }
    } catch (error) {
      console.error('Failed to fetch video:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <Loader size={48} className="animate-spin text-purple-600" />
      </div>
    );
  }

  if (!video) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600">Video not found</p>
      </div>
    );
  }

  // Construct Vimeo embed URL if not provided
  const embedUrl = video.embedUrl || `https://player.vimeo.com/video/${video.vimeoVideoId}`;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* Video Player */}
      <div className="relative pb-[56.25%] bg-black">
        <iframe
          src={embedUrl}
          className="absolute top-0 left-0 w-full h-full"
          frameBorder="0"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          title={video.title}
        />
      </div>
      
      {/* Video Info */}
      <div className="p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">{video.title}</h1>
        
        <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
          <div className="flex items-center space-x-1">
            <Eye size={16} />
            <span>{video.views} views</span>
          </div>
          <div className="flex items-center space-x-1">
            <Calendar size={16} />
            <span>{new Date(video.createdAt).toLocaleDateString()}</span>
          </div>
          {video.user && (
            <div className="flex items-center space-x-1">
              <User size={16} />
              <span>{video.user.name}</span>
            </div>
          )}
        </div>
        
        {video.description && (
          <div className="mt-4 p-4 bg-gray-50 rounded-md">
            <h3 className="font-semibold text-gray-800 mb-2">Description</h3>
            <p className="text-gray-600 whitespace-pre-wrap">{video.description}</p>
          </div>
        )}
        
        {video.status === 'PROCESSING' && (
          <div className="mt-4 p-3 bg-yellow-50 text-yellow-800 rounded-md flex items-center space-x-2">
            <Loader size={20} className="animate-spin" />
            <span>Video is still processing. Quality may improve shortly.</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default VideoPlayer;