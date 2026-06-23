import './VideoBackground.css';

export default function VideoBackground() {
  return (
    <div className="video-bg" aria-hidden="true">
      <video
        className="video-bg__media"
        src="/background.mp4"
        autoPlay
        muted
        loop
        playsInline
      />
    </div>
  );
}
