// src/utils/api.js
import axios from 'axios';

const BASE_URL = 'https://www.googleapis.com/youtube/v3';
const API_KEY = process.env.REACT_APP_YOUTUBE_API_KEY;

export const fetchFromAPI = async (url, params = {}) => {
  try {
    const { data } = await axios.get(`${BASE_URL}/${url}`, {
      params: { ...params, key: API_KEY },
    });
    return data;
  } catch (error) {
    console.error('Error fetching from YouTube API:', error);
    throw error;
  }
};
