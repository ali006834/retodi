import { observer } from "mobx-react-lite";
import { toJS } from "mobx";
import { useRef } from "react";
import { Image, Link } from "@ikas/storefront";
import { ProductSliderProps } from "../__generated__/types";

const ProductSlider: React.FC<ProductSliderProps> = (props) => {
  console.log("=== PRODUCT SLIDER PROPS ===", toJS(props));

  const title = props.title;
  const titleColor = props.titleColor || "#000000";
  const bgColor = props.bgColor || "#f0eeee";
  const showArrows = props.showArrows !== false;
  const products = props.productList?.data || [];

  const sliderRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!sliderRef.current) return;
    const itemWidth = sliderRef.current.querySelector("div")?.clientWidth || 0;
    sliderRef.current.scrollBy({
      left: direction === "right" ? itemWidth * 4 : -itemWidth * 4,
      behavior: "smooth",
    });
  };

  return (
    <div className="w-full" style={{ backgroundColor: bgColor }}>
      {/* Scrollable Track */}
      <div className="relative">
        {/* Left Arrow */}
        {showArrows && (
          <button
            onClick={() => scroll("left")}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white bg-opacity-90 rounded-full flex items-center justify-center shadow-sm"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
        )}

        <div
          ref={sliderRef}
          className="flex overflow-x-auto"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {products.map((product) => {
            const variant = (product as any).variants?.[0];
            const mainImage = variant?.mainImage?.image;
            const productHref = (product as any).href || "/";

            return (
              <div
                key={product.id}
                className="flex-shrink-0 w-[25vw]"
                style={{ backgroundColor: bgColor }}
              >
                <Link href={productHref}>
                  <a className="block aspect-[3/4] overflow-hidden">
                    {mainImage && (
                      <Image
                        image={mainImage}
                        alt={product.name}
                        width={600}
                        height={800}
                        className="w-full h-full object-contain"
                      />
                    )}
                  </a>
                </Link>
              </div>
            );
          })}
        </div>

        {/* Right Arrow */}
        {showArrows && (
          <button
            onClick={() => scroll("right")}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white bg-opacity-90 rounded-full flex items-center justify-center shadow-sm"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        )}
      </div>

      {/* Section Title + See All */}
      {title && (
        <div
          className="flex items-center justify-between px-1 pt-4 pb-2"
          style={{ color: titleColor }}
        >
          <h2 className="text-sm uppercase tracking-widest font-light">
            {title}
          </h2>
          <Link href="/new-in">
            <a className="text-xs uppercase tracking-widest underline underline-offset-4">
              See All
            </a>
          </Link>
        </div>
      )}
    </div>
  );
};

export default observer(ProductSlider);
