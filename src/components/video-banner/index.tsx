import { observer } from "mobx-react-lite";
import { toJS } from "mobx";
import { useState, useRef, useMemo } from "react";
import { Link } from "@ikas/storefront";
import { VideoBannerProps } from "../__generated__/types";

const VideoBanner: React.FC<VideoBannerProps> = (props) => {
  console.log("=== VIDEO BANNER PROPS ===", toJS(props));

  const videoUrl = props.videoUrl || "";
  const title = props.title;
  const titleColor = props.titleColor || "#ffffff";
  const textPosition = (props.textPosition || "").trim();
  const link1Label = props.link1Label;
  const link1 = props.link1;
  const link2Label = props.link2Label;
  const link2 = props.link2;
  const autoplay = props.autoplay !== false;
  const loop = props.loop !== false;
  const muted = props.muted !== false;
  const showMuteButton = props.showMuteButton !== false;
  const showPlayPause = props.showPlayPause !== false;

  // Always call hooks at the top level
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(muted);
  const [isPlaying, setIsPlaying] = useState(autoplay);

  // Determine video type once
  const videoType = useMemo(() => {
    if (!videoUrl) return "none";
    if (videoUrl.includes("youtube.com") || videoUrl.includes("youtu.be"))
      return "youtube";
    if (videoUrl.includes("vimeo.com")) return "vimeo";
    return "direct";
  }, [videoUrl]);

  // Get video embed URL for iframes
  const getEmbedUrl = () => {
    if (videoType === "youtube") {
      let videoId = "";
      if (videoUrl.includes("youtu.be/")) {
        videoId = videoUrl.split("youtu.be/")[1].split("?")[0];
      } else if (videoUrl.includes("v=")) {
        videoId = videoUrl.split("v=")[1].split("&")[0];
      }
      return `https://www.youtube.com/embed/${videoId}?autoplay=${autoplay ? 1 : 0}&mute=${muted ? 1 : 0}&loop=${loop ? 1 : 0}&playlist=${videoId}&controls=0&showinfo=0&rel=0`;
    }

    if (videoType === "vimeo") {
      const videoId = videoUrl.split("vimeo.com/")[1].split("?")[0];
      return `https://player.vimeo.com/video/${videoId}?autoplay=${autoplay ? 1 : 0}&muted=${muted ? 1 : 0}&loop=${loop ? 1 : 0}&background=1&controls=0`;
    }

    return "";
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  // Text position classes
  const getPositionClasses = () => {
    const h = textPosition.includes("left")
      ? "items-start text-left"
      : textPosition.includes("right")
      ? "items-end text-right"
      : "items-center text-center";

    const v = textPosition.includes("top")
      ? "justify-start pt-16"
      : textPosition.includes("middle")
      ? "justify-center"
      : "justify-end pb-10";

    return `${h} ${v}`;
  };

  const positionClasses = getPositionClasses();

  const embedUrl = getEmbedUrl();
  const isDirectVideo = videoType === "direct";

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      {/* Video */}
      <div className="absolute inset-0">
        {(videoType === "youtube" || videoType === "vimeo") && embedUrl && (
          <iframe
            className="w-full h-full object-cover"
            src={embedUrl}
            frameBorder="0"
            allow="autoplay; encrypted-media; fullscreen"
            allowFullScreen
          />
        )}
        {isDirectVideo && videoUrl && (
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            autoPlay={autoplay}
            loop={loop}
            muted={isMuted}
            playsInline
          >
            <source src={videoUrl} type="video/mp4" />
          </video>
        )}
      </div>

      {/* Text Content */}
      <div
        className={`absolute inset-0 flex flex-col px-8 md:px-16 ${positionClasses}`}
      >
        {title && (
          <h1
            className="text-4xl md:text-6xl font-light uppercase tracking-wider mb-6"
            style={{ color: titleColor }}
          >
            {title}
          </h1>
        )}
        <div className="flex flex-row gap-8">
          {link1Label && link1 && (
            <Link href={link1.href || "/"}>
              <a
                className="text-sm md:text-base uppercase tracking-widest underline underline-offset-4"
                style={{ color: titleColor }}
              >
                {link1Label}
              </a>
            </Link>
          )}
          {link1Label && !link1 && (
            <span
              className="text-sm md:text-base uppercase tracking-widest underline underline-offset-4"
              style={{ color: titleColor }}
            >
              {link1Label}
            </span>
          )}
          {link2Label && link2 && (
            <Link href={link2.href || "/"}>
              <a
                className="text-sm md:text-base uppercase tracking-widest underline underline-offset-4"
                style={{ color: titleColor }}
              >
                {link2Label}
              </a>
            </Link>
          )}
          {link2Label && !link2 && (
            <span
              className="text-sm md:text-base uppercase tracking-widest underline underline-offset-4"
              style={{ color: titleColor }}
            >
              {link2Label}
            </span>
          )}
        </div>
      </div>

      {/* Video Controls - only for direct video */}
      {isDirectVideo && (
        <div className="absolute bottom-6 left-6 flex items-center gap-3 z-10">
          {/* Mute Button */}
          {showMuteButton && (
            <button
              onClick={toggleMute}
              className="w-8 h-8 flex items-center justify-center text-white hover:opacity-80 transition-opacity"
            >
              {isMuted ? (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                  <line x1="23" y1="9" x2="17" y2="15" />
                  <line x1="17" y1="9" x2="23" y2="15" />
                </svg>
              ) : (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                </svg>
              )}
            </button>
          )}

          {/* Play/Pause Button */}
          {showPlayPause && (
            <button
              onClick={togglePlayPause}
              className="w-8 h-8 flex items-center justify-center text-white hover:opacity-80 transition-opacity"
            >
              {isPlaying ? (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  stroke="none"
                >
                  <rect x="6" y="4" width="4" height="16" />
                  <rect x="14" y="4" width="4" height="16" />
                </svg>
              ) : (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  stroke="none"
                >
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
              )}
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default observer(VideoBanner);
