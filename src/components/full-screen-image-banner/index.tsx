import { observer } from "mobx-react-lite";
import { toJS } from "mobx";
import { FullScreenImageBannerProps } from "../__generated__/types";
import { Image, Link } from "@ikas/storefront";
import React from "react";

const FullScreenImageBanner: React.FC<FullScreenImageBannerProps> = (props) => {
  console.log("=== FULL SCREEN IMAGE BANNER PROPS ===", toJS(props));

  const image = props.image;
  const imageHeight = props.imageHeight?.value || 100; // vh value
  const title = props.title;
  const titleColor = props.titleColor || "#000000";
  const subtitle = props.subtitle;
  const subtitleColor = props.subtitleColor || "#000000";
  const buttonLabel = props.buttonLabel;
  const buttonLink = props.buttonLink;
  const buttonColor = props.buttonColor || "#000000";
  const buttonTextColor = props.buttonTextColor || "#ffffff";
  const textPosition = props.textPosition || "center";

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

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{ height: `${imageHeight}vh` }}
    >
      {/* Background Image */}
      {image && (
        <div className="absolute inset-0">
          <Image
            image={image}
            alt={title || ""}
            width={1920}
            height={1080}
            className="w-full h-full object-cover"
          />
        </div>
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

export default observer(FullScreenImageBanner);
