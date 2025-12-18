import { useState, useRef, useEffect } from "react";
import { Slider } from "../ui/slider";
import { Button } from "../ui/button";
import {
  Maximize,
  Minimize,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Volume2,
  VolumeX,
} from "lucide-react";

function VideoPlayer({ url, width = "100%", height = "100%" }) {
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [muted, setMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullScreen, setIsFullScreen] = useState(false);

  // Play / Pause
  const handlePlayPause = () => {
    if (!videoRef.current) return;
    if (playing) videoRef.current.pause();
    else videoRef.current.play();
    setPlaying(!playing);
  };

  // Mute / Unmute
  const handleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !muted;
    setMuted(!muted);
  };

  // Volume change
  const handleVolumeChange = (value) => {
    if (!videoRef.current) return;
    const newVol = value[0] / 100;
    videoRef.current.volume = newVol;
    setVolume(newVol);
    if (newVol === 0) setMuted(true);
    else setMuted(false);
  };

  // Seek change
  const handleSeekChange = (value) => {
    if (!videoRef.current) return;
    const seekTime = (value[0] / 100) * duration;
    videoRef.current.currentTime = seekTime;
    setCurrentTime(seekTime);
  };

  // Fullscreen toggle
  const toggleFullScreen = () => {
    if (!containerRef.current) return;
    if (!isFullScreen) {
      containerRef.current.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  // Update current time
  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    setCurrentTime(videoRef.current.currentTime);
  };

  // Set duration once metadata is loaded
  const handleLoadedMetadata = () => {
    if (!videoRef.current) return;
    setDuration(videoRef.current.duration);
  };

  // Format time helper
  const formatTime = (sec) => {
    if (!sec) return "00:00";
    const minutes = Math.floor(sec / 60);
    const seconds = Math.floor(sec % 60);
    return `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}`;
  };

  useEffect(() => {
    const handleFullScreenChange = () => {
      setIsFullScreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullScreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", handleFullScreenChange);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative bg-gray-900 rounded-lg overflow-hidden"
      style={{ width, height }}
    >
      <video
        ref={videoRef}
        src={url}
        className="w-full h-full object-cover"
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        controls={false} // hide default controls
      />

      {/* Controls Overlay */}
      <div className="absolute bottom-0 left-0 right-0 bg-gray-800 bg-opacity-70 p-3 flex flex-col gap-2">
        {/* Seek Slider */}
        <Slider
          value={[duration ? (currentTime / duration) * 100 : 0]}
          max={100}
          step={0.1}
          onValueChange={handleSeekChange}
        />

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button onClick={handlePlayPause} variant="ghost" size="icon">
              {playing ? <Pause /> : <Play />}
            </Button>
            <Button onClick={handleMute} variant="ghost" size="icon">
              {muted || volume === 0 ? <VolumeX /> : <Volume2 />}
            </Button>
            <Slider
              value={[volume * 100]}
              max={100}
              step={1}
              onValueChange={handleVolumeChange}
              className="w-24"
            />
            <span className="text-white text-sm">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>

          <Button onClick={toggleFullScreen} variant="ghost" size="icon">
            {isFullScreen ? <Minimize /> : <Maximize />}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default VideoPlayer;
