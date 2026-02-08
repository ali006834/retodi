import { observer } from "mobx-react-lite";
import { toJS } from "mobx";
import { Image, Link } from "@ikas/storefront";
import { HeroBannerProps } from "../__generated__/types";

const HeroBanner: React.FC<HeroBannerProps> = (props) => {
  console.log("=== HERO BANNER PROPS ===", toJS(props));

  const leftImage = props.leftImage;
  const rightImage = props.rightImage;
  const title = props.title;
  const titleColor = props.titleColor || "#ffffff";
  const textPosition = (props.textPosition || "").trim();
  const link1Label = props.link1Label;
  const link1 = props.link1;
  const link2Label = props.link2Label;
  const link2 = props.link2;
  const overlayColor = props.overlayColor || "#000000";
  const overlayOpacity = props.overlayOpacity?.value ?? 30;

  // Convert opacity 0-100 to 0-1
  const overlayAlpha = overlayOpacity / 100;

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

  return (
    <div className="w-full flex flex-col md:flex-row">
      {/* Left Image */}
      <div className="relative flex-1 aspect-[3/4] md:aspect-auto md:h-screen">
        {leftImage && (
          <div className="absolute inset-0">
            <Image
              image={leftImage}
              alt={title || ""}
              width={960}
              height={1280}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        {/* Overlay */}
        <div
          className="absolute inset-0"
          style={{
            backgroundColor: overlayColor,
            opacity: overlayAlpha,
          }}
        />
        {/* Text Content - only on left image */}
        <div
          className={`absolute inset-0 flex flex-col px-8 ${positionClasses}`}
        >
          {title && (
            <h1
              className="text-3xl md:text-5xl font-light uppercase tracking-widest mb-6"
              style={{ color: titleColor }}
            >
              {title}
            </h1>
          )}
          <div className="flex flex-row gap-6">
            {link1Label && link1 && (
              <Link href={link1.href || "/"}>
                <a
                  className="text-sm uppercase tracking-widest underline underline-offset-4"
                  style={{ color: titleColor }}
                >
                  {link1Label}
                </a>
              </Link>
            )}
            {link1Label && !link1 && (
              <span
                className="text-sm uppercase tracking-widest underline underline-offset-4"
                style={{ color: titleColor }}
              >
                {link1Label}
              </span>
            )}
            {link2Label && link2 && (
              <Link href={link2.href || "/"}>
                <a
                  className="text-sm uppercase tracking-widest underline underline-offset-4"
                  style={{ color: titleColor }}
                >
                  {link2Label}
                </a>
              </Link>
            )}
            {link2Label && !link2 && (
              <span
                className="text-sm uppercase tracking-widest underline underline-offset-4"
                style={{ color: titleColor }}
              >
                {link2Label}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Right Image */}
      <div className="relative flex-1 aspect-[3/4] md:aspect-auto md:h-screen">
        {rightImage && (
          <div className="absolute inset-0">
            <Image
              image={rightImage}
              alt={title || ""}
              width={960}
              height={1280}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        {/* Overlay */}
        <div
          className="absolute inset-0"
          style={{
            backgroundColor: overlayColor,
            opacity: overlayAlpha,
          }}
        />
      </div>
    </div>
  );
};

export default observer(HeroBanner);
