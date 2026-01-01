import React, { useEffect, useState } from 'react';
import { fetchFromAPI } from '../utils/api';
import { Link } from 'react-router-dom';
import './Home.css'; // ✅ ADD THIS

const Home = () => {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const data = await fetchFromAPI('videos', {
          part: 'snippet',
          chart: 'mostPopular',
          regionCode: 'US',
          maxResults: 20,
        });
        setVideos(data.items);
      } catch (error) {
        console.error('Error fetching trending videos:', error);
      }
    };

    fetchVideos();
  }, []);

  return (
    <div className="home-container">
      {videos.map((video) => (
        <Link
          to={`/video/${video.id}`}
          key={video.id}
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
              <p className="video-channel">{video.snippet.channelTitle}</p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default Home;
