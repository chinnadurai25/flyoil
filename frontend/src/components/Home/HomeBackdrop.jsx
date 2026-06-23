import heroVideo from '../../assets/videos/homebackbg.mp4';
import './HomeBackdrop.css';

export default function HomeBackdrop() {
  return (
    <div className="home-backdrop" aria-hidden="true">
      <video
        className="home-backdrop__video"
        autoPlay
        muted
        playsInline
        preload="metadata"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>
      <div className="home-backdrop__overlay" />
      <div className="home-backdrop__grain" />
    </div>
  );
}