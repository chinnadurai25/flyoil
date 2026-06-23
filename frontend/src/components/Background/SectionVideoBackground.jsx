import { useLocation } from 'react-router-dom';
import VideoBackground from './VideoBackground';

export default function SectionVideoBackground() {
  const location = useLocation();
  return location.pathname === '/' ? <VideoBackground /> : null;
}
