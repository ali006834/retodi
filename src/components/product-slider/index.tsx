import { observer } from "mobx-react-lite";
import { useRef } from "react";
import { Image, Link } from "@ikas/storefront";
import { ProductSliderProps } from "../__generated__/types";

const ProductSlider: React.FC<ProductSliderProps> = (props) => {
  const title = props.title;
  const titleColor = props.titleColor || "#000000";
  const bgColor = props.bgColor || "#ffffff";
  const cardBgColor = props.cardBgColor || bgColor;
  const showArrows = props.showArrows !== false;
  const showProductName = props.showProductName !== false;
  const productNameColor = props.productNameColor || "#1a1a1a";
  const showPrice = props.showPrice !== false;
  const priceColor = props.priceColor || "#1a1a1a";
  const showColorSwatches = props.showColorSwatches || false;
  const showAddToCart = props.showAddToCart || false;
  const seeAllLink = props.seeAllLink;
  const seeAllLabel = props.seeAllLabel || "See All";

  const showBadge = props.showBadge || false;
  const badgeBgColor = props.badgeBgColor || "#000000";
  const badgeTextColor = props.badgeTextColor || "#ffffff";

  const products = props.productList?.data || [];
  const sliderRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!sliderRef.current) return;
    // Container genişliğini al - tam 4 ürünlük blok kaydır
    const containerWidth = sliderRef.current.offsetWidth;
    sliderRef.current.scrollBy({
      left: direction === "right" ? containerWidth : -containerWidth,
      behavior: "smooth",
    });
  };

  return (
    <div className="w-full" style={{ backgroundColor: bgColor }}>

      {/* Section Title + See All */}
      {title && (
        <div
          className="flex items-center justify-between px-4 pt-8 pb-4"
          style={{ color: titleColor }}
        >
          <h2
            style={{
              fontSize: "13px",
              textTransform: "uppercase",
              letterSpacing: "3px",
              fontWeight: 400,
            }}
          >
            {title}
          </h2>
          {seeAllLink?.href && (
            <Link href={seeAllLink.href}>
              <a
                style={{
                  fontSize: "11px",
                  textTransform: "uppercase",
                  letterSpacing: "2px",
                  textDecoration: "underline",
                  textUnderlineOffset: "4px",
                  color: titleColor,
                }}
              >
                {seeAllLabel}
              </a>
            </Link>
          )}
        </div>
      )}

      {/* Slider */}
      <div className="relative">

        {/* Left Arrow */}
        {showArrows && (
          <button
            onClick={() => scroll("left")}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 bg-white bg-opacity-90 flex items-center justify-center shadow-sm"
            style={{ border: "1px solid #e5e5e5" }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
        )}

        {/* Track */}
        <div
          ref={sliderRef}
          className="flex overflow-x-auto"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            gap: "4px",
            scrollSnapType: "x mandatory",
          }}
        >
          {products.map((product) => {
            const variant = (product as any).variants?.[0];
            const mainImage = variant?.mainImage?.image;
            const productHref = (product as any).href || "/";
            const price = variant?.formattedSellPrice || variant?.formattedPrice || "";
            const finalPrice = variant?.formattedFinalPrice || "";
            const hasDiscount = variant?.hasDiscount;
            const isNew = showBadge && (product as any).tags?.some((t: any) =>
              t?.name?.toLowerCase() === "new" || t?.name?.toLowerCase() === "yeni"
            );

            // Color swatches - unique colors from all variants
            const allVariants = (product as any).variants || [];
            const uniqueColors: any[] = [];
            if (showColorSwatches) {
              const seen = new Set();
              allVariants.forEach((v: any) => {
                const colorVal = v?.variantValues?.find((vv: any) => vv?.colorCode);
                const key = colorVal?.colorCode || colorVal?.name;
                if (key && !seen.has(key)) {
                  seen.add(key);
                  uniqueColors.push(colorVal);
                }
              });
            }
            const visibleColors = uniqueColors.slice(0, 3);
            const extraColorCount = uniqueColors.length - 3;

            return (
              <div
                key={product.id}
                className="flex-shrink-0 relative"
                style={{ width: "calc(25% - 3px)", minWidth: "calc(25% - 3px)", backgroundColor: cardBgColor, scrollSnapAlign: "start" }}
              >
                <Link href={productHref}>
                  <a className="block">
                    {/* Image */}
                    <div
                      className="relative overflow-hidden"
                      style={{ aspectRatio: "3/4" }}
                    >
                      {mainImage ? (
                        <Image
                          image={mainImage}
                          alt={product.name}
                          width={600}
                          height={800}
                          className="w-full h-full object-contain"
                        />
                      ) : (
                        <div className="w-full h-full bg-gray-100" />
                      )}

                      {/* NEW Badge */}
                      {isNew && (
                        <span
                          className="absolute top-3 left-3"
                          style={{
                            backgroundColor: badgeBgColor,
                            color: badgeTextColor,
                            fontSize: "10px",
                            fontWeight: 600,
                            letterSpacing: "1px",
                            padding: "3px 8px",
                          }}
                        >
                          NEW
                        </span>
                      )}

                      {/* Add to Cart */}
                      {showAddToCart && (
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            if (variant?.addToCart) variant.addToCart();
                          }}
                          className="absolute bottom-3 right-3 w-9 h-9 bg-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          style={{ border: "1px solid #e5e5e5" }}
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="1.5">
                            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                            <line x1="3" y1="6" x2="21" y2="6" />
                            <path d="M16 10a4 4 0 01-8 0" />
                          </svg>
                        </button>
                      )}
                    </div>

                    {/* Product Info */}
                    {(showProductName || showPrice) && (
                      <div className="px-2 py-3">
                        {showProductName && (
                          <p
                            style={{
                              fontSize: "12px",
                              fontWeight: 400,
                              letterSpacing: "0.5px",
                              color: productNameColor,
                              marginBottom: "4px",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {product.name}
                          </p>
                        )}
                        {/* Color Swatches + Price row */}
                        <div className="flex items-center justify-between mt-1">
                          {/* Color Swatches */}
                          {showColorSwatches && uniqueColors.length > 0 ? (
                            <div className="flex items-center gap-1">
                              {visibleColors.map((cv: any, i: number) => (
                                <div
                                  key={i}
                                  style={{
                                    width: "14px",
                                    height: "14px",
                                    borderRadius: "50%",
                                    backgroundColor: cv?.colorCode || "#ccc",
                                    border: "1px solid #ddd",
                                  }}
                                />
                              ))}
                              {extraColorCount > 0 && (
                                <span style={{ fontSize: "11px", color: "#666", marginLeft: "2px" }}>
                                  +{extraColorCount}
                                </span>
                              )}
                            </div>
                          ) : <div />}

                          {/* Price - sağda */}
                          {showPrice && (
                            <div className="flex items-center gap-2">
                              {hasDiscount && (
                                <span style={{ fontSize: "11px", color: "#999", textDecoration: "line-through" }}>
                                  {price}
                                </span>
                              )}
                              <span style={{ fontSize: "12px", color: priceColor, fontWeight: 400 }}>
                                {hasDiscount ? finalPrice : price}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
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
            className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 bg-white bg-opacity-90 flex items-center justify-center shadow-sm"
            style={{ border: "1px solid #e5e5e5" }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
};

export default observer(ProductSlider);
