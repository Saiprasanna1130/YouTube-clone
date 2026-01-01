// src/components/VideoList.js
import React from 'react';
import VideoCard from './VideoCard';

const VideoList = ({ videos }) => {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
      {videos?.map((item, index) => (
        item.video && <VideoCard key={index} video={item.video} />
      ))}
    </div>
  );
};

export default VideoList;
