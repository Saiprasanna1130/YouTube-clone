import React, { useState } from 'react';
import { fetchFromAPI } from '../utils/api';
import { Link } from 'react-router-dom';
import './Search.css'; // ✅ ADD THIS

const Search = () => {
  const [query, setQuery] = useState('');
  const [videos, setVideos] = useState([]);

  const handleSearch = async () => {
    try {
      const data = await fetchFromAPI('search', {
        part: 'snippet',
        q: query,
        maxResults: 20,
      });
      setVideos(data.items);
    } catch (error) {
      console.error('Error fetching search results:', error);
    }
  };

  return (
    <div className="search-page">
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search videos"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="search-input"
        />
        <button onClick={handleSearch} className="search-button">
          Search
        </button>
      </div>

      <div className="results-container">
        {videos.map((video) => (
          <Link
            to={`/video/${video.id.videoId}`}
            key={video.id.videoId}
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            <div className="video-card">
              <img
                src={video.snippet.thumbnails.medium.url}
                alt={video.snippet.title}
                className="video-thumbnail"
              />
              <div className="video-content">
                <h3 className="video-title">{video.snippet.title}</h3>
                <p className="video-channel">
                  {video.snippet.channelTitle}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Search;
