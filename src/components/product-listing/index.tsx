import { observer } from "mobx-react-lite";
import { toJS } from "mobx";
import { ProductListingProps } from "../__generated__/types";
import { Image, Link, useStore } from "@ikas/storefront";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import {
  getLocalFavoriteIds,
  addLocalFavorite,
  removeLocalFavorite,
} from "src/utils/favorites";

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

const gridSpacingClass: Record<string, string> = {
  "1": "gap-[2px]",
  "2": "gap-3 lg:gap-4",
  "3": "gap-4 lg:gap-6",
};

// ─── Color name → hex fallback map ───────────────────────────────────────────
const COLOR_NAME_MAP: Record<string, string> = {
  black: "#1a1a1a",
  siyah: "#1a1a1a",
  white: "#ffffff",
  beyaz: "#ffffff",
  red: "#cc0000",
  kırmızı: "#cc0000",
  kirmizi: "#cc0000",
  pink: "#e8a0b0",
  pembe: "#e8a0b0",
  blue: "#2b5fac",
  mavi: "#2b5fac",
  navy: "#1b2a4a",
  lacivert: "#1b2a4a",
  green: "#3a7d44",
  yeşil: "#3a7d44",
  yesil: "#3a7d44",
  yellow: "#f5c518",
  sarı: "#f5c518",
  sari: "#f5c518",
  orange: "#e8701a",
  turuncu: "#e8701a",
  purple: "#7b3fa0",
  mor: "#7b3fa0",
  grey: "#9b9b9b",
  gray: "#9b9b9b",
  gri: "#9b9b9b",
  brown: "#7a4a2a",
  kahve: "#7a4a2a",
  kahverengi: "#7a4a2a",
  beige: "#d4b896",
  bej: "#d4b896",
  cream: "#f5f0e8",
  krem: "#f5f0e8",
  camel: "#c19a6b",
  tan: "#d2a679",
  sand: "#e0cca0",
  nude: "#d4a89a",
  ecru: "#ede8d5",
  khaki: "#8b8040",
  haki: "#8b8040",
  mint: "#a8d8c8",
  turquoise: "#40c4b0",
  turkuaz: "#40c4b0",
  coral: "#e8735a",
  mercan: "#e8735a",
  gold: "#c8a84b",
  altın: "#c8a84b",
  silver: "#c0c0c0",
  gümüş: "#c0c0c0",
  burgundy: "#800020",
  bordo: "#800020",
  lilac: "#c89ad4",
  leylak: "#c89ad4",
  "rose gold": "#e8b4a0",
  "dark blue": "#1b2a4a",
  "light blue": "#6ba3d4",
  "light grey": "#d0d0d0",
  "dark grey": "#555555",
  "off white": "#f5f0e8",
  "optical white": "#f8f8f8",
};

// ─── Custom Checkbox (Kenzo style — large square) ────────────────────────────
const KenzoCheckbox: React.FC<{
  checked: boolean;
  onChange: () => void;
  label: string;
}> = ({ checked, onChange, label }) => (
  <label
    onClick={onChange}
    style={{
      display: "flex",
      alignItems: "center",
      gap: "14px",
      padding: "12px 0",
      cursor: "pointer",
      fontSize: "13px",
      color: "#1a1a1a",
      userSelect: "none",
    }}
  >
    {/* Custom square checkbox */}
    <span style={{
      width: "20px",
      height: "20px",
      flexShrink: 0,
      border: "1px solid #c0c0c0",
      backgroundColor: "#fff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}>
      {checked && (
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <polyline points="1.5,6 4.5,9 10.5,3" stroke="#1a1a1a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </span>
    {label}
  </label>
);

// ─── Accordion Section ────────────────────────────────────────────────────────
const AccordionSection: React.FC<{
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}> = ({ title, isOpen, onToggle, children }) => (
  <div style={{ borderBottom: "1px solid #e0e0e0" }}>
    <button
      onClick={onToggle}
      style={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "20px 24px",
        background: "none",
        border: "none",
        cursor: "pointer",
      }}
    >
      <span style={{
        fontSize: "12px",
        fontWeight: 700,
        letterSpacing: "2px",
        textTransform: "uppercase",
        color: "#1a1a1a",
      }}>
        {title}
      </span>
      {/* Chevron: up when open, down when closed */}
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="2"
        style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s", flexShrink: 0 }}>
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </button>
    {isOpen && (
      <div style={{ padding: "0 24px 20px" }}>
        {children}
      </div>
    )}
  </div>
);

// ─── Filter Drawer ────────────────────────────────────────────────────────────
type FilterDrawerProps = {
  open: boolean;
  onClose: () => void;
  productList: any;
  filters: any[]; // toJS ile dönüştürülmüş, observer'dan gelen
};

const FilterDrawer: React.FC<FilterDrawerProps> = ({ open, onClose, productList, filters }) => {
  // All sections collapsed by default (like Kenzo)
  const [openSections, setOpenSections] = useState<Set<string>>(new Set());
  const [sortType, setSortType] = useState<string>("");

  useEffect(() => {
    if (open) {
      setSortType(productList?.sortType || "");
    }
  }, [open, productList]);

  const toggleSection = (name: string) => {
    setOpenSections(prev => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  };

  const handleSort = (type: string) => {
    setSortType(type);
    productList?.onSortTypeChange?.(type);
  };

  const handleClearFilters = () => {
    productList?.clearFilters?.();
    setSortType("");
    productList?.onSortTypeChange?.("");
  };

  const productCount = productList?.count ?? productList?.data?.length ?? 0;

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.body.style.overflow = open ? "hidden" : "";
    }
    return () => {
      if (typeof document !== "undefined") document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          backgroundColor: "rgba(0,0,0,0.5)",
          zIndex: 1000,
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
          transition: "opacity 0.3s ease",
        }}
      />

      {/* Drawer Panel — slides in from right */}
      <div
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          bottom: 0,
          width: "380px",
          backgroundColor: "#fff",
          zIndex: 1001,
          transform: open ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* ── Header ── */}
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "22px 24px",
          flexShrink: 0,
        }}>
          {/* FILTERS title */}
          <span style={{
            fontSize: "13px",
            fontWeight: 700,
            letterSpacing: "2.5px",
            textTransform: "uppercase",
            color: "#1a1a1a",
          }}>
            Filters
          </span>

          {/* Clear filters — right side, underlined */}
          <button
            onClick={handleClearFilters}
            style={{
              fontSize: "12px",
              color: "#1a1a1a",
              background: "none",
              border: "none",
              cursor: "pointer",
              textDecoration: "underline",
              letterSpacing: "0.3px",
            }}
          >
            Clear filters
          </button>

          {/* X close button */}
          <button
            onClick={onClose}
            style={{ background: "none", border: "none", cursor: "pointer", padding: "2px", lineHeight: 0 }}
            aria-label="Close filters"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="1.5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* ── Scrollable content ── */}
        <div style={{ flex: 1, overflowY: "auto", borderTop: "1px solid #e0e0e0" }}>

          {/* SORT BY */}
          <AccordionSection
            title="Sort By"
            isOpen={openSections.has("SORT_BY")}
            onToggle={() => toggleSection("SORT_BY")}
          >
            {[
              { label: "High to low price", value: "PRICE_DESC" },
              { label: "Low to high price", value: "PRICE_ASC" },
            ].map(opt => (
              <label
                key={opt.value}
                onClick={() => handleSort(opt.value)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  padding: "12px 0",
                  cursor: "pointer",
                  fontSize: "13px",
                  color: "#1a1a1a",
                  userSelect: "none",
                }}
              >
                {/* Custom radio circle */}
                <span style={{
                  width: "20px",
                  height: "20px",
                  flexShrink: 0,
                  borderRadius: "50%",
                  border: "1px solid #c0c0c0",
                  backgroundColor: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}>
                  {sortType === opt.value && (
                    <span style={{
                      width: "10px",
                      height: "10px",
                      borderRadius: "50%",
                      backgroundColor: "#1a1a1a",
                    }} />
                  )}
                </span>
                {opt.label}
              </label>
            ))}
          </AccordionSection>

          {/* Dynamic filter sections */}
          {filters.map((filter: any, idx: number) => {
            const filterName: string = filter.name || filter.attribute?.name || `Filter ${idx + 1}`;
            const displayType: string = filter.displayType || "LIST";
            const values: any[] = filter.values || [];
            const sectionKey = `FILTER_${idx}`;

            // Always call through original MobX object to preserve reactivity
            const originalFilter = (productList as any)?.filters?.[idx];
            const handleValueClick = (vi: number) => {
              const originalVal = originalFilter?.values?.[vi];
              if (originalFilter && originalVal) {
                originalFilter.onFilterValueClick?.(originalVal);
              }
            };

            return (
              <AccordionSection
                key={filter.id || idx}
                title={filterName}
                isOpen={openSections.has(sectionKey)}
                onToggle={() => toggleSection(sectionKey)}
              >
                {/* SWATCH → large square color tiles with name below, 4-column grid */}
                {displayType === "SWATCH" ? (
                  <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(4, 1fr)",
                    gap: "12px",
                  }}>
                    {values.map((val: any, vi: number) => {
                      const isSelected = !!val.isSelected;
                      const colorName: string = val.name || val.label || val.key || "";
                      // Resolve color: use colorCode if it's a real hex, else fallback to name map
                      const rawCode: string = val.colorCode || "";
                      const isRealHex = rawCode && rawCode !== "#ccc" && /^#[0-9a-fA-F]{3,6}$/.test(rawCode);
                      const nameKey = colorName.toLowerCase().trim();
                      const colorHex: string = isRealHex
                        ? rawCode
                        : (COLOR_NAME_MAP[nameKey] ?? COLOR_NAME_MAP[val.key?.toLowerCase()?.trim() ?? ""] ?? "#cccccc");
                      const hasThumbnail = val.thumbnailImage && val.thumbnailImageId;
                      return (
                        <button
                          key={val.id || vi}
                          onClick={() => handleValueClick(vi)}
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            gap: "6px",
                            background: "none",
                            border: "none",
                            cursor: "pointer",
                            padding: 0,
                          }}
                        >
                          {/* Square swatch — image or color */}
                          <span style={{
                            width: "58px",
                            height: "58px",
                            backgroundColor: hasThumbnail ? "transparent" : colorHex,
                            display: "block",
                            backgroundImage: hasThumbnail ? `url(${val.thumbnailImage?.src || ""})` : "none",
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            border: isSelected ? "2px solid #1a1a1a" : "1px solid #e0e0e0",
                            outline: isSelected ? "2px solid #1a1a1a" : "none",
                            outlineOffset: "2px",
                            flexShrink: 0,
                          }} />
                          {/* Color name */}
                          <span style={{
                            fontSize: "11px",
                            color: "#555",
                            letterSpacing: "0.3px",
                            textAlign: "center",
                            lineHeight: "1.2",
                          }}>
                            {colorName}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ) : displayType === "BOX" ? (
                  /* BOX → 2-column grid with checkboxes (like SIZE in Kenzo) */
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0" }}>
                    {values.map((val: any, vi: number) => (
                      <KenzoCheckbox
                        key={val.id || vi}
                        checked={!!val.isSelected}
                        onChange={() => handleValueClick(vi)}
                        label={val.label || val.name}
                      />
                    ))}
                  </div>
                ) : (
                  /* LIST → single column checkboxes */
                  values.map((val: any, vi: number) => (
                    <KenzoCheckbox
                      key={val.id || vi}
                      checked={!!val.isSelected}
                      onChange={() => handleValueClick(vi)}
                      label={val.label || val.name}
                    />
                  ))
                )}
              </AccordionSection>
            );
          })}
        </div>

        {/* ── Footer — SEE THE X PRODUCTS ── */}
        <div style={{ padding: "16px 24px", borderTop: "1px solid #e0e0e0", flexShrink: 0 }}>
          <button
            onClick={onClose}
            style={{
              width: "100%",
              padding: "16px",
              backgroundColor: "#fff",
              color: "#1a1a1a",
              border: "1px solid #c0c0c0",
              cursor: "pointer",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "2px",
              textTransform: "uppercase",
            }}
          >
            {productCount > 0 ? `See the ${productCount} products` : "See products"}
          </button>
        </div>
      </div>
    </>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────
const ProductListing: React.FC<ProductListingProps> = (props) => {
  const store = useStore();
  const customerStore = store.customerStore;
  const router = useRouter();
  const [favIds, setFavIds] = useState<Set<string>>(new Set());
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);

  // Load favorites: IKAS (member) or localStorage (guest)
  React.useEffect(() => {
    const loadFavorites = async () => {
      await customerStore.waitUntilInitialized();

      if (!!customerStore.customer) {
        try {
          const ids = await customerStore.getFavoriteProductsIds();
          setFavIds(new Set((ids || []).map((f: any) => f.productId || f.id)));
        } catch {
          setFavIds(new Set());
        }
      } else {
        const localIds = getLocalFavoriteIds();
        setFavIds(new Set(localIds));
      }
    };
    loadFavorites();
  }, [customerStore]);

  const toggleFavorite = async (productId: string) => {
    await customerStore.waitUntilInitialized();

    if (!!customerStore.customer) {
      try {
        if (favIds.has(productId)) {
          await customerStore.removeProductFromFavorites(productId);
          setFavIds((prev) => { const s = new Set(prev); s.delete(productId); return s; });
        } else {
          await customerStore.addProductToFavorites(productId);
          setFavIds((prev) => new Set(prev).add(productId));
        }
      } catch (e) {
        console.error("toggleFavorite error:", e);
      }
    } else {
      if (favIds.has(productId)) {
        removeLocalFavorite(productId);
        setFavIds((prev) => { const s = new Set(prev); s.delete(productId); return s; });
      } else {
        addLocalFavorite(productId);
        setFavIds((prev) => new Set(prev).add(productId));
      }
    }
  };

  const productList = props.productList;
  const category = props.category;

  // DEBUG - filters gerçek durum
  const _rawFilters = toJS((productList as any)?.filters || []);
  console.log("🎯 RENDER - filters length:", _rawFilters.length, "| _isFacetListNotSent:", (productList as any)?._isFacetListNotSent, "| filters[0]:", _rawFilters[0]);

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

  const showInlineBanners = props.showInlineBanners || false;
  const inlineBanner1 = props.inlineBanner1;
  const inlineBanner1Position = props.inlineBanner1Position?.value || 8;
  const inlineBanner2 = props.inlineBanner2;
  const inlineBanner2Position = props.inlineBanner2Position?.value || 16;
  const productAspectRatio = props.productAspectRatio || "_3:4";
  const gridSpacing = props.gridSpacing || "_2";
  const categoryAutoStyling = props.categoryAutoStyling !== false;

  const products = productList?.data || [];

  // Category detection
  const categoryPath = category?.path || [];
  const categorySlug = categoryPath[categoryPath.length - 1]?.href?.split('/').pop()?.toLowerCase() || '';
  const categoryName = category?.name?.toLowerCase() || '';

  const isMensCategory = (categorySlug.includes('men') || categoryName.includes('men')) &&
                         !categorySlug.includes('women') && !categoryName.includes('women');
  const isWomensCategory = categorySlug.includes('women') || categoryName.includes('women');
  const isKidsCategory = categorySlug.includes('kids') || categoryName.includes('kid');

  const handleLoadMore = () => {
    productList?.getNext();
  };

  // Auto styling
  let finalCardBgColor = cardBgColor;
  let finalShowAddToCart = showAddToCart;
  let finalGridSpacing = gridSpacing;
  let finalAspectRatio = productAspectRatio;

  if (categoryAutoStyling) {
    if (isMensCategory) {
      finalCardBgColor = cardBgColor || "#f5f5f5";
      finalGridSpacing = gridSpacing || "_2";
      finalAspectRatio = productAspectRatio || "_3:4";
    } else if (isWomensCategory) {
      finalCardBgColor = cardBgColor || "#faf9f8";
      finalGridSpacing = gridSpacing || "_3";
      finalAspectRatio = productAspectRatio || "_3:4";
      finalShowAddToCart = false;
    } else if (isKidsCategory) {
      finalCardBgColor = cardBgColor || "#ffffff";
      finalGridSpacing = gridSpacing || "_1";
      finalAspectRatio = productAspectRatio || "_1:1 ";
    }
  }

  const colsClass = `${mobileColsClass[columnsMobile] || "grid-cols-2"} ${
    desktopColsClass[columnsDesktop] || "lg:grid-cols-4"
  }`;
  const spacingClass = gridSpacingClass[finalGridSpacing] || "gap-[2px]";
  const aspectRatioClass = finalAspectRatio === "_1:1 " || finalAspectRatio === "_1:1"
    ? "aspect-square"
    : "aspect-[3/4]";
  const bannerAspectRatioClass = finalAspectRatio === "_1:1 " || finalAspectRatio === "_1:1"
    ? "aspect-square lg:aspect-[2/1]"
    : "aspect-[3/4] lg:aspect-[3/2]";

  // Subcategory filter bar
  const filterCategories = (productList as any)?.filterCategories || [];
  const currentPath = router.asPath.split("?")[0];

  const isFilterActive = (fc: any): boolean => {
    if (fc.isSelected === true) return true;
    if (fc.isSelected === false) return false;
    const fcPath = fc.href || "";
    if (!fcPath || fcPath === "#") return false;
    return currentPath === fcPath || currentPath.endsWith("/" + fcPath.replace(/^\//, ""));
  };

  const noneSelected = filterCategories.every((fc: any) => !isFilterActive(fc));
  const hasFilterCategories = filterCategories.length > 0;

  // Has any active attribute filter
  const hasActiveFilters = ((productList as any)?.filters || []).some(
    (f: any) => (f.values || []).some((v: any) => v.isSelected)
  );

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

      {/* Subcategory Filter Bar */}
      {hasFilterCategories && (
        <div
          style={{
            borderBottom: "1px solid #e5e5e5",
            overflowX: "auto",
            WebkitOverflowScrolling: "touch",
            scrollbarWidth: "none",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "0 16px",
              minWidth: "max-content",
            }}
          >
            <button
              onClick={() => (productList as any).clearFilters?.()}
              style={{
                padding: "16px 20px",
                fontSize: "13px",
                fontWeight: noneSelected ? 600 : 400,
                color: "#1a1a1a",
                background: "none",
                border: "none",
                borderBottom: noneSelected ? "2px solid #e60000" : "2px solid transparent",
                cursor: "pointer",
                whiteSpace: "nowrap",
                letterSpacing: "0.3px",
                marginBottom: "-1px",
              }}
            >
              See all
            </button>

            {filterCategories.map((fc: any, idx: number) => {
              const active = isFilterActive(fc);
              return (
                <button
                  key={fc.id || idx}
                  onClick={() => (productList as any).onFilterCategoryClick(fc)}
                  style={{
                    padding: "16px 20px",
                    fontSize: "13px",
                    fontWeight: active ? 600 : 400,
                    color: active ? "#e60000" : "#1a1a1a",
                    background: "none",
                    border: "none",
                    borderBottom: active ? "2px solid #e60000" : "2px solid transparent",
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                    letterSpacing: "0.3px",
                    marginBottom: "-1px",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    if (!active) (e.currentTarget as HTMLButtonElement).style.borderBottomColor = "#ccc";
                  }}
                  onMouseLeave={(e) => {
                    if (!active) (e.currentTarget as HTMLButtonElement).style.borderBottomColor = "transparent";
                  }}
                >
                  {fc.name}
                  {fc.resultCount != null && (
                    <span style={{ marginLeft: "4px", fontWeight: 400, opacity: 0.7 }}>
                      ({fc.resultCount})
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Filters Button */}
      {showFilters && (
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            padding: "12px 16px",
            borderBottom: "1px solid #e5e5e5",
          }}
        >
          <button
            onClick={() => setFilterDrawerOpen(true)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontSize: "12px",
              fontWeight: 600,
              letterSpacing: "2px",
              textTransform: "uppercase",
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#1a1a1a",
              padding: "4px 0",
              position: "relative",
            }}
          >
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
            {/* Active filter indicator dot */}
            {hasActiveFilters && (
              <span style={{
                position: "absolute",
                top: "-2px",
                right: "-6px",
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                backgroundColor: "#e60000",
              }} />
            )}
          </button>
        </div>
      )}

      {/* Filter Drawer */}
      <FilterDrawer
        open={filterDrawerOpen}
        onClose={() => setFilterDrawerOpen(false)}
        productList={productList}
        filters={toJS((productList as any)?.filters || [])}
      />

      {/* Product Grid */}
      <div className={`grid ${spacingClass} ${colsClass}`}>
        {products.map((product, index) => {
          const variant = (product as any).variants?.[0];
          const mainImage = variant?.mainImage?.image;
          const price = variant?.formattedSellPrice;
          const finalPrice = variant?.formattedFinalPrice;
          const hasDiscount = variant?.hasDiscount;
          const productHref = (product as any).href || "/";
          const colorVariants = (product as any).variants || [];

          const showBanner1AfterThis = showInlineBanners && inlineBanner1 && index === inlineBanner1Position - 1;
          const showBanner2AfterThis = showInlineBanners && inlineBanner2 && index === inlineBanner2Position - 1;

          return (
            <React.Fragment key={product.id}>
              <div
                className="relative group"
                style={{ backgroundColor: finalCardBgColor }}
              >
                {/* Wishlist Button */}
                {showWishlist && (
                  <button
                    className="absolute top-3 right-3 z-10"
                    onClick={() => toggleFavorite(product.id)}
                    aria-label={favIds.has(product.id) ? "Remove from wishlist" : "Add to wishlist"}
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill={favIds.has(product.id) ? "currentColor" : "none"}
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  </button>
                )}

                {/* Product Image */}
                <Link href={productHref}>
                  <a className={`block ${aspectRatioClass} overflow-hidden`}>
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
                      {finalShowAddToCart && variant && (
                        <button
                          className="mt-1"
                          onClick={async (e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            const stock = variant.stock ?? 0;
                            if (stock <= 0) return;
                            try {
                              await store.cartStore.addItem(variant, product, 1);
                            } catch (error) {
                              console.error("Add to cart error:", error);
                            }
                          }}
                          aria-label="Add to Cart"
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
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
                          style={{ backgroundColor: v?.variantValues?.[0]?.colorCode || "#ccc" }}
                        />
                      ))}
                      {colorVariants.length > 5 && (
                        <span className="text-xs text-gray-400">+{colorVariants.length - 5}</span>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Inline Banner 1 */}
              {showBanner1AfterThis && (
                <div className="col-span-1 lg:col-span-2">
                  <div className={`${bannerAspectRatioClass} overflow-hidden`}>
                    <Image image={inlineBanner1} alt="Category Banner 1" width={800} height={400} className="w-full h-full object-cover" />
                  </div>
                  <div className="px-2 py-2 invisible">
                    <div className="flex items-start justify-between">
                      <span className="text-xs">Placeholder</span>
                      <span className="text-xs">€ 00.00</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Inline Banner 2 */}
              {showBanner2AfterThis && (
                <div className="col-span-1 lg:col-span-2">
                  <div className={`${bannerAspectRatioClass} overflow-hidden`}>
                    <Image image={inlineBanner2} alt="Category Banner 2" width={800} height={400} className="w-full h-full object-cover" />
                  </div>
                  <div className="px-2 py-2 invisible">
                    <div className="flex items-start justify-between">
                      <span className="text-xs">Placeholder</span>
                      <span className="text-xs">€ 00.00</span>
                    </div>
                  </div>
                </div>
              )}
            </React.Fragment>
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
              {products.length} out of {(productList as any)?.count || 0} products seen
            </p>
          )}
        </div>
      )}

      {/* Category Description */}
      {showCategoryDescription && category?.description && (
        <div style={{
          textAlign: "center",
          padding: "80px 32px 64px",
          maxWidth: "620px",
          margin: "0 auto",
        }}>
          <h2 style={{
            fontSize: "22px",
            fontWeight: 700,
            letterSpacing: "2px",
            textTransform: "uppercase",
            color: "#1a1a1a",
            marginBottom: "24px",
            lineHeight: "1.3",
          }}>
            {category.name}
          </h2>
          <div
            style={{ fontSize: "13px", color: "#1a1a1a", lineHeight: "1.75", fontWeight: 400 }}
            dangerouslySetInnerHTML={{ __html: category.description }}
          />
        </div>
      )}

      {/* Breadcrumb */}
      {category?.path && category.path.length > 0 && (
        <div className="flex justify-center items-center gap-2 py-8 text-xs text-gray-400 border-t border-gray-100">
          <Link href="/"><a>Home</a></Link>
          {category.path.map((item: any, i: number) => (
            <React.Fragment key={i}>
              <span>›</span>
              <Link href={item.href || "/"}><a>{item.name}</a></Link>
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  );
};

export default observer(ProductListing);
