import React, { useState } from 'react';
import VideoUpload from './components/VideoUpload';
import VideoList from './components/VideoList';
import VideoPlayer from './components/VideoPlayer';
import { Video, Upload, ListVideo } from 'lucide-react';

function App() {
  const [currentView, setCurrentView] = useState('upload');
  const [selectedVideo, setSelectedVideo] = useState(null);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-linear-to-r from-purple-600 to-blue-600 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center space-x-2">
            <Video size={32} />
            <h1 className="text-2xl font-bold">VideoStream Platform</h1>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex space-x-4">
            <button
              onClick={() => {
                setCurrentView('upload');
                setSelectedVideo(null);
              }}
              className={`flex items-center space-x-2 px-4 py-3 transition-colors ${
                currentView === 'upload'
                  ? 'text-purple-600 border-b-2 border-purple-600'
                  : 'text-gray-600 hover:text-purple-600'
              }`}
            >
              <Upload size={20} />
              <span>Upload Video</span>
            </button>
            <button
              onClick={() => {
                setCurrentView('videos');
                setSelectedVideo(null);
              }}
              className={`flex items-center space-x-2 px-4 py-3 transition-colors ${
                currentView === 'videos'
                  ? 'text-purple-600 border-b-2 border-purple-600'
                  : 'text-gray-600 hover:text-purple-600'
              }`}
            >
              <ListVideo size={20} />
              <span>My Videos</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {selectedVideo ? (
          <div>
            <button
              onClick={() => setSelectedVideo(null)}
              className="mb-4 text-purple-600 hover:text-purple-700"
            >
              ← Back to videos
            </button>
            <VideoPlayer videoId={selectedVideo} />
          </div>
        ) : (
          <>
            {currentView === 'upload' && (
              <VideoUpload onUploadComplete={() => setCurrentView('videos')} />
            )}
            {currentView === 'videos' && (
              <VideoList onVideoSelect={(videoId) => setSelectedVideo(videoId)} />
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;