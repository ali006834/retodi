import { observer } from "mobx-react-lite";
import { toJS } from "mobx";
import { ProductListingProps } from "../__generated__/types";
import { Image, Link } from "@ikas/storefront";
import React from "react";

const desktopColsClass: Record<number, string> = {
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
  6: "lg:grid-cols-6",
};

const mobileColsClass: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
};

const ProductListing: React.FC<ProductListingProps> = (props) => {
  console.log("=== PRODUCT LISTING PROPS ===", toJS(props));

  // Props
  const productList = props.productList;
  const category = props.category;
  const showHeroBanner = props.showHeroBanner;
  const heroBannerImage = props.heroBannerImage;
  const showFilters = props.showFilters;
  const columnsDesktop = props.columnsDesktop?.value || 4;
  const columnsMobile = props.columnsMobile?.value || 2;
  const cardBgColor = props.cardBgColor || "#f0eeee";
  const showWishlist = props.showWishlist !== false;
  const showColorSwatches = props.showColorSwatches !== false;
  const showAddToCart = props.showAddToCart !== false;
  const showLoadMore = props.showLoadMore !== false;
  const showProductCount = props.showProductCount !== false;
  const showCategoryDescription = props.showCategoryDescription !== false;

  const products = productList?.data || [];

  const handleLoadMore = () => {
    productList?.getNext();
  };

  const colsClass = `${mobileColsClass[columnsMobile] || "grid-cols-2"} ${
    desktopColsClass[columnsDesktop] || "lg:grid-cols-4"
  }`;

  return (
    <div className="w-full bg-white">
      {/* Hero Banner */}
      {showHeroBanner && heroBannerImage && (
        <div className="w-full">
          <Image
            image={heroBannerImage}
            alt={category?.name || ""}
            width={1920}
            height={900}
            className="w-full object-cover"
          />
        </div>
      )}

      {/* Filters Bar */}
      {showFilters && (
        <div className="flex justify-end px-4 py-3">
          <button className="flex items-center gap-2 text-xs uppercase tracking-widest">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <line x1="4" y1="6" x2="20" y2="6" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="18" x2="20" y2="18" />
              <circle cx="8" cy="6" r="2" fill="currentColor" stroke="none" />
              <circle cx="16" cy="12" r="2" fill="currentColor" stroke="none" />
              <circle cx="10" cy="18" r="2" fill="currentColor" stroke="none" />
            </svg>
            Filters
          </button>
        </div>
      )}

      {/* Product Grid */}
      <div className={`grid gap-[2px] ${colsClass}`}>
        {products.map((product) => {
          const variant = (product as any).variants?.[0];
          const mainImage = variant?.mainImage?.image;
          const price = variant?.formattedSellPrice;
          const finalPrice = variant?.formattedFinalPrice;
          const hasDiscount = variant?.hasDiscount;
          const productHref = (product as any).href || "/";

          // Color swatches - variants with different colors
          const colorVariants = (product as any).variants || [];

          return (
            <div
              key={product.id}
              className="relative group"
              style={{ backgroundColor: cardBgColor }}
            >
              {/* Wishlist Button */}
              {showWishlist && (
                <button className="absolute top-3 right-3 z-10">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </button>
              )}

              {/* Product Image */}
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

              {/* Product Info */}
              <div className="px-2 py-2">
                <div className="flex items-start justify-between">
                  <span className="text-xs text-gray-800 truncate">
                    {product.name}
                  </span>
                  <div className="flex flex-col items-end ml-2">
                    <span className="text-xs text-gray-800 whitespace-nowrap">
                      {hasDiscount ? finalPrice : price}
                    </span>
                    {/* Add to Cart Icon - below price */}
                    {showAddToCart && (
                      <button className="mt-1">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        >
                          <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                          <line x1="3" y1="6" x2="21" y2="6" />
                          <path d="M16 10a4 4 0 01-8 0" />
                        </svg>
                      </button>
                    )}
                  </div>
                </div>

                {/* Color Swatches */}
                {showColorSwatches && colorVariants.length > 1 && (
                  <div className="flex gap-1 mt-2">
                    {colorVariants.slice(0, 5).map((v: any, i: number) => (
                      <div
                        key={i}
                        className="w-3 h-3 rounded-full border border-gray-300"
                        style={{
                          backgroundColor:
                            v?.variantValues?.[0]?.colorCode || "#ccc",
                        }}
                      />
                    ))}
                    {colorVariants.length > 5 && (
                      <span className="text-xs text-gray-400">
                        +{colorVariants.length - 5}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Load More */}
      {showLoadMore && (
        <div className="flex flex-col items-center py-12">
          {(productList as any)?.hasNext && (
            <button
              onClick={handleLoadMore}
              className="px-16 py-3 border border-black text-xs uppercase tracking-widest hover:bg-black hover:text-white transition-colors"
            >
              See More
            </button>
          )}
          {showProductCount && (
            <p className="mt-4 text-xs text-gray-400">
              {products.length} out of {(productList as any)?.count || 0}{" "}
              products seen
            </p>
          )}
        </div>
      )}

      {/* Category Description */}
      {showCategoryDescription && category?.description && (
        <div className="text-center py-12 px-8 max-w-2xl mx-auto">
          <h2 className="text-xl font-light uppercase tracking-widest mb-4">
            {category.name}
          </h2>
          <div
            className="text-sm text-gray-600 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: category.description }}
          />
        </div>
      )}

      {/* Breadcrumb */}
      {category?.path && category.path.length > 0 && (
        <div className="flex justify-center items-center gap-2 py-8 text-xs text-gray-400 border-t border-gray-100">
          <Link href="/">
            <a>Home</a>
          </Link>
          {category.path.map((item: any, i: number) => (
            <React.Fragment key={i}>
              <span>›</span>
              <Link href={item.href || "/"}>
                <a>{item.name}</a>
              </Link>
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  );
};

export default observer(ProductListing);
