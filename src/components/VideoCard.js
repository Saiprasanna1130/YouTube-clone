// src/components/VideoCard.js
import React from 'react';
import { Link } from 'react-router-dom';

const VideoCard = ({ video }) => {
  return (
    <div style={{ width: '300px', backgroundColor: '#f1f1f1', padding: '10px' }}>
      <Link to={`/video/${video.videoId}`}>
        <img
          src={video.thumbnails[0]?.url}
          alt={video.title}
          style={{ width: '100%', height: '180px', objectFit: 'cover' }}
        />
        <h4 style={{ marginTop: '10px' }}>{video.title}</h4>
        <p>{video.channelName}</p>
      </Link>
    </div>
  );
};

export default VideoCard;
