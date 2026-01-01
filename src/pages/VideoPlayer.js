import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchFromAPI } from '../utils/api';
import ReactPlayer from 'react-player';
import './VideoPlayer.css'; // ✅ ADD THIS

const VideoPlayer = () => {
  const { id } = useParams();
  const [videoDetails, setVideoDetails] = useState(null);

  useEffect(() => {
    const fetchVideoDetails = async () => {
      try {
        const data = await fetchFromAPI('videos', {
          part: 'snippet,statistics',
          id: id,
        });
        setVideoDetails(data.items[0]);
      } catch (error) {
        console.error('Error fetching video details:', error);
      }
    };

    fetchVideoDetails();
  }, [id]);

  if (!videoDetails) return <p className="loading-text">Loading...</p>;

  return (
    <div className="video-page">
      <div className="video-player-wrapper">
        <ReactPlayer
          url={`https://www.youtube.com/watch?v=${id}`}
          controls
          width="100%"
          height="500px"
        />
      </div>

      <div className="video-details">
        <h2 className="video-title">{videoDetails.snippet.title}</h2>
        <p className="video-channel">
          {videoDetails.snippet.channelTitle}
        </p>
        <p className="video-views">
          {parseInt(videoDetails.statistics.viewCount).toLocaleString()} views
        </p>
        <p className="video-description">
          {videoDetails.snippet.description}
        </p>
      </div>
    </div>
  );
};

export default VideoPlayer;
