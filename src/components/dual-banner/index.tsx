import { observer } from "mobx-react-lite";
import { toJS } from "mobx";
import { DualBannerProps } from "../__generated__/types";
import { Image, Link } from "@ikas/storefront";
import React from "react";

// YouTube video ID çıkar - tüm URL formatlarını destekler
const getYouTubeVideoId = (url: string): string | null => {
  if (!url) return null;
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
    /youtube\.com\/shorts\/([^&\n?#]+)/,
    /youtube\.com\/live\/([^&\n?#]+)/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match && match[1]) return match[1];
  }
  return null;
};

// Vimeo video ID çıkar
const getVimeoVideoId = (url: string): string | null => {
  if (!url) return null;
  const match = url.match(/vimeo\.com\/(\d+)/);
  return match ? match[1] : null;
};

// Video türünü belirle
const getVideoType = (url: string) => {
  if (!url) return { type: "none" as const, id: null };
  const ytId = getYouTubeVideoId(url);
  if (ytId) return { type: "youtube" as const, id: ytId };
  const vimeoId = getVimeoVideoId(url);
  if (vimeoId) return { type: "vimeo" as const, id: vimeoId };
  return { type: "direct" as const, id: null };
};

const DualBanner: React.FC<DualBannerProps> = (props) => {
  const leftImage = props.leftImage;
  const leftVideoUrl = props.leftVideoUrl;
  const leftVideo = props.leftVideo;
  const leftTitle = props.leftTitle;
  const leftTitleColor = props.leftTitleColor || "#000000";
  const leftTextPosition = props.leftTextPosition || "left\t";

  const leftLink1Label = props.leftLink1Label;
  const leftLink1 = props.leftLink1;
  const leftLink2Label = props.leftLink2Label;
  const leftLink2 = props.leftLink2;
  const leftLink3Label = props.leftLink3Label;
  const leftLink3 = props.leftLink3;

  const rightImage = props.rightImage;
  const rightVideoUrl = props.rightVideoUrl;
  const rightVideo = props.rightVideo;
  const rightTitle = props.rightTitle;
  const rightTitleColor = props.rightTitleColor || "#000000";
  const rightTextPosition = props.rightTextPosition || "left\t";

  const rightLink1Label = props.rightLink1Label;
  const rightLink1 = props.rightLink1;
  const rightLink2Label = props.rightLink2Label;
  const rightLink2 = props.rightLink2;
  const rightLink3Label = props.rightLink3Label;
  const rightLink3 = props.rightLink3;

  // IkasVideo yapısını konsola logla
  if (leftVideo) console.log("📹 LEFT VIDEO:", toJS(leftVideo), Object.keys(leftVideo), leftVideo);
  if (rightVideo) console.log("📹 RIGHT VIDEO:", toJS(rightVideo), Object.keys(rightVideo), rightVideo);

  const bannerHeight = props.bannerHeight?.value || 100;
  const linkColor = props.linkColor || "#000000";
  const linkFontSize = props.linkFontSize?.value || 13;
  const gapValue = props.gap?.value || 0;

  // Metin pozisyon sınıfları
  const getPositionClasses = (position: string) => {
    const positions: Record<string, string> = {
      "left\t": "items-start justify-start text-left p-6 lg:p-10",
      "center": "items-center justify-center text-center p-6 lg:p-10",
      "right": "items-end justify-start text-right p-6 lg:p-10",
      "top": "items-start justify-start text-center p-6 lg:p-10",
      "middle": "items-center justify-center text-center p-6 lg:p-10",
      "bottom": "items-start justify-end text-left p-6 lg:p-10",
    };
    return positions[position] || positions["left\t"];
  };

  // Link render
  const renderLink = (label?: string, link?: any) => {
    if (!label) return null;
    if (link?.href) {
      return (
        <Link href={link.href}>
          <a
            className="block uppercase font-bold tracking-wide hover:opacity-70 transition-opacity"
            style={{ color: linkColor, fontSize: `${linkFontSize}px` }}
          >
            {label}
          </a>
        </Link>
      );
    }
    return (
      <span
        className="block uppercase font-bold tracking-wide"
        style={{ color: linkColor, fontSize: `${linkFontSize}px` }}
      >
        {label}
      </span>
    );
  };

  // Video render
  const renderVideo = (videoUrl: string) => {
    const video = getVideoType(videoUrl);

    if (video.type === "youtube") {
      const params = new URLSearchParams({
        autoplay: "1", loop: "1", mute: "1",
        controls: "0", modestbranding: "1", rel: "0",
        showinfo: "0", playlist: video.id!,
      });
      return (
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`https://www.youtube.com/embed/${video.id}?${params.toString()}`}
          allow="autoplay; encrypted-media"
          style={{ border: "none", pointerEvents: "none" }}
        />
      );
    }

    if (video.type === "vimeo") {
      const params = new URLSearchParams({
        autoplay: "1", loop: "1", muted: "1",
        controls: "0", background: "1",
      });
      return (
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`https://player.vimeo.com/video/${video.id}?${params.toString()}`}
          allow="autoplay"
          style={{ border: "none", pointerEvents: "none" }}
        />
      );
    }

    // Direkt video URL (.mp4, .webm, vb.)
    return (
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={videoUrl} />
      </video>
    );
  };

  // Panel render
  const renderPanel = (
    image: any,
    videoUrl: string | undefined,
    video: any,
    title: string | undefined,
    titleColor: string,
    textPosition: string,
    link1Label?: string,
    link1?: any,
    link2Label?: string,
    link2?: any,
    link3Label?: string,
    link3?: any
  ) => {
    const hasIkasVideo = !!video;
    const hasVideoUrl = !!videoUrl;

    return (
      <div className="relative w-full h-full overflow-hidden">
        {/* Arka Plan - Öncelik: IkasVideo > VideoUrl > Image */}
        {hasIkasVideo ? (
          <div className="absolute inset-0">
            <video
              className="w-full h-full object-cover"
              autoPlay={video.autoplay !== false}
              loop={video.loop !== false}
              muted={video.muted !== false}
              controls={video.controls === true}
              playsInline
              src={video.videoSrc}
            />
          </div>
        ) : hasVideoUrl ? (
          <div className="absolute inset-0">
            {renderVideo(videoUrl!)}
          </div>
        ) : (
          image && (
            <div className="absolute inset-0">
              <Image
                image={image}
                alt={title || ""}
                width={960}
                height={1200}
                className="w-full h-full object-cover"
              />
            </div>
          )
        )}

        {/* İçerik Overlay */}
        <div
          className={`relative z-10 w-full h-full flex flex-col ${getPositionClasses(textPosition)}`}
        >
          <div>
            {title && (
              <div
                className="mb-6"
                style={{ color: titleColor }}
                dangerouslySetInnerHTML={{ __html: title }}
              />
            )}
            <div className="flex flex-col gap-3">
              {renderLink(link1Label, link1)}
              {renderLink(link2Label, link2)}
              {renderLink(link3Label, link3)}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div
      className="w-full flex flex-col lg:flex-row"
      style={{
        height: `${bannerHeight}vh`,
        gap: `${gapValue}px`,
      }}
    >
      {/* Sol Panel */}
      <div className="w-full lg:w-1/2 h-1/2 lg:h-full">
        {renderPanel(
          leftImage, leftVideoUrl, leftVideo,
          leftTitle, leftTitleColor, leftTextPosition,
          leftLink1Label, leftLink1,
          leftLink2Label, leftLink2,
          leftLink3Label, leftLink3
        )}
      </div>

      {/* Sağ Panel */}
      <div className="w-full lg:w-1/2 h-1/2 lg:h-full">
        {renderPanel(
          rightImage, rightVideoUrl, rightVideo,
          rightTitle, rightTitleColor, rightTextPosition,
          rightLink1Label, rightLink1,
          rightLink2Label, rightLink2,
          rightLink3Label, rightLink3
        )}
      </div>
    </div>
  );
};

export default observer(DualBanner);
