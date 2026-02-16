import { observer } from "mobx-react-lite";
import { toJS } from "mobx";
import { FullScreenVideoBannerProps } from "../__generated__/types";
import { Link } from "@ikas/storefront";
import React from "react";

const FullScreenVideoBanner: React.FC<FullScreenVideoBannerProps> = (props) => {
  console.log("=== FULL SCREEN VIDEO BANNER PROPS ===", toJS(props));

  const videoUrl = props.videoUrl;
  const autoplay = props.autoplay !== false;
  const loop = props.loop !== false;
  const muted = props.muted !== false;
  const title = props.title;
  const titleColor = props.titleColor || "#ffffff";
  const subtitle = props.subtitle;
  const subtitleColor = props.subtitleColor || "#ffffff";
  const buttonLabel = props.buttonLabel;
  const buttonLink = props.buttonLink;
  const buttonColor = props.buttonColor || "#ffffff";
  const buttonTextColor = props.buttonTextColor || "#000000";
  const textPosition = props.textPosition || "center";

  // Helper function to extract YouTube video ID
  const getYouTubeVideoId = (url: string): string | null => {
    if (!url) return null;

    // Handle different YouTube URL formats
    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
      /youtube\.com\/shorts\/([^&\n?#]+)/,
    ];

    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match && match[1]) {
        return match[1];
      }
    }

    return null;
  };

  // Helper function to extract Vimeo video ID
  const getVimeoVideoId = (url: string): string | null => {
    if (!url) return null;
    const match = url.match(/vimeo\.com\/(\d+)/);
    return match ? match[1] : null;
  };

  // Detect video type
  const youtubeId = videoUrl ? getYouTubeVideoId(videoUrl) : null;
  const vimeoId = videoUrl ? getVimeoVideoId(videoUrl) : null;
  const isYouTube = !!youtubeId;
  const isVimeo = !!vimeoId;
  const isDirectVideo = videoUrl && !isYouTube && !isVimeo;

  // Position classes based on textPosition
  const getPositionClasses = () => {
    const positions: Record<string, string> = {
      "left\t": "items-center justify-start text-left pl-12 lg:pl-24",
      "center": "items-center justify-center text-center",
      "right": "items-center justify-end text-right pr-12 lg:pr-24",
      "top": "items-start justify-center text-center pt-12 lg:pt-24",
      "middle": "items-center justify-center text-center",
      "bottom": "items-end justify-center text-center pb-12 lg:pb-24",
    };
    return positions[textPosition] || positions["center"];
  };

  // Build YouTube embed URL
  const getYouTubeEmbedUrl = () => {
    if (!youtubeId) return "";
    const params = new URLSearchParams({
      autoplay: autoplay ? "1" : "0",
      loop: loop ? "1" : "0",
      mute: muted ? "1" : "0",
      controls: "0",
      modestbranding: "1",
      rel: "0",
      showinfo: "0",
      playlist: loop ? youtubeId : "", // Required for loop to work
    });
    return `https://www.youtube.com/embed/${youtubeId}?${params.toString()}`;
  };

  // Build Vimeo embed URL
  const getVimeoEmbedUrl = () => {
    if (!vimeoId) return "";
    const params = new URLSearchParams({
      autoplay: autoplay ? "1" : "0",
      loop: loop ? "1" : "0",
      muted: muted ? "1" : "0",
      controls: "0",
      background: "1",
    });
    return `https://player.vimeo.com/video/${vimeoId}?${params.toString()}`;
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Background Video - YouTube */}
      {isYouTube && (
        <iframe
          className="absolute inset-0 w-full h-full"
          src={getYouTubeEmbedUrl()}
          allow="autoplay; loop; encrypted-media"
          style={{
            width: "100vw",
            height: "100vh",
            pointerEvents: "none",
          }}
        />
      )}

      {/* Background Video - Vimeo */}
      {isVimeo && (
        <iframe
          className="absolute inset-0 w-full h-full"
          src={getVimeoEmbedUrl()}
          allow="autoplay; loop"
          style={{
            width: "100vw",
            height: "100vh",
            pointerEvents: "none",
          }}
        />
      )}

      {/* Background Video - Direct URL */}
      {isDirectVideo && (
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay={autoplay}
          loop={loop}
          muted={muted}
          playsInline
        >
          <source src={videoUrl} type="video/mp4" />
        </video>
      )}

      {/* Content Overlay */}
      <div className={`relative z-10 w-full h-full flex flex-col ${getPositionClasses()}`}>
        <div className="max-w-2xl px-6">
          {/* Title */}
          {title && (
            <h1
              className="text-4xl lg:text-6xl font-light uppercase tracking-widest mb-4"
              style={{ color: titleColor }}
            >
              {title}
            </h1>
          )}

          {/* Subtitle */}
          {subtitle && (
            <p
              className="text-lg lg:text-xl font-light mb-8"
              style={{ color: subtitleColor }}
            >
              {subtitle}
            </p>
          )}

          {/* Button */}
          {buttonLabel && buttonLink && (
            <Link href={buttonLink.href || "/"}>
              <a
                className="inline-block px-12 py-4 text-sm uppercase tracking-widest transition-opacity hover:opacity-80"
                style={{
                  backgroundColor: buttonColor,
                  color: buttonTextColor,
                }}
              >
                {buttonLabel}
              </a>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default observer(FullScreenVideoBanner);
