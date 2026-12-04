
export default function JusticeScale() {
  return (
    <div className="justice-scale-scene">

      {/* Warm ambient illumination */}
      <div className="scale-glow" />

      {/* Cinematic light rays */}
      <div className="scale-light-rays" />

      {/* Ground shadow */}
      <div className="scale-shadow" />

      {/* Original animated scale */}
      <div className="justice-scale-video-wrap">
        <video
          className="justice-scale-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source
            src="/videos/justice-scale.mp4"
            type="video/mp4"
          />
        </video>
      </div>

    </div>
  );
}
