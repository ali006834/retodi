import React, { useState, useRef, useEffect } from "react";
import { Image, Link, IkasProduct } from "@ikas/storefront";
import { searchProducts } from "@ikas/storefront-api";
import { HeaderProps } from "../__generated__/types";

interface SearchDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  props: HeaderProps;
}

const SearchDrawer: React.FC<SearchDrawerProps> = ({ isOpen, onClose, props }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [liveResults, setLiveResults] = useState<IkasProduct[]>([]);
  const [liveCount, setLiveCount] = useState(0);
  const [liveSuggestions, setLiveSuggestions] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [recentlyViewed, setRecentlyViewed] = useState<any[]>([]);
  const searchDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const recentlyViewedRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // ===================== PROPS =====================
  const searchPlaceholder = props.searchPlaceholder || "Search";
  const drawerWidthPx = props.drawerWidth?.value ? `${props.drawerWidth.value}px` : "420px";
  const drawerBgColor = props.drawerBgColor || "#FFFFFF";
  const drawerOverlayOpacity = props.drawerOverlayOpacity?.value ?? 0.5;
  const searchInputBgColor = props.searchInputBgColor || "#F2F2F2";
  const searchInputRadius = props.searchInputRadius?.value ? `${props.searchInputRadius.value}px` : "24px";
  const searchIconColor = props.searchIconColor || "#999999";
  const suggestionsTitle = props.suggestionsTitle || "SUGGESTIONS";
  const suggestionsTitleColor = props.suggestionsTitleColor || "#AAAAAA";
  const suggestionColors = props.suggestionColors || "";
  const suggestionFontSizePx = props.suggestionFontSize?.value ? `${props.suggestionFontSize.value}px` : "15px";
  const recentlyViewedTitle = props.recentlyViewedTitle || "RECENTLY VIEWED";
  const recentlyViewedTitleColor = props.recentlyViewedTitleColor || "#000000";
  const showRecentlyViewed = props.showRecentlyViewed !== false;
  const showBadgeInSearch = props.showBadgeInSearch !== false;
  const badgeBgColorInSearch = props.badgeBgColorInSearch || "#FFFFFF";
  const badgeTextColorInSearch = props.badgeTextColorInSearch || "#000000";
  const showWishlistInSearch = props.showWishlistInSearch !== false;
  const showColorSwatchesInSearch = props.showColorSwatchesInSearch !== false;
  const showAddToCartInSearch = props.showAddToCartInSearch !== false;
  const searchCardBgColor = props.searchCardBgColor || "#F5F5F5";
  const searchSuggestions = props.searchSuggestions || [];
  const suggestionColorArray = suggestionColors
    ? suggestionColors.split(",").map((c) => c.trim())
    : [];

  // Body scroll lock + input focus
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setTimeout(() => searchInputRef.current?.focus(), 100);
    } else {
      document.body.style.overflow = "";
      setSearchQuery("");
      setLiveResults([]);
      setLiveCount(0);
      setLiveSuggestions([]);
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  // Recently viewed - localStorage'dan çek
  useEffect(() => {
    if (!isOpen || !showRecentlyViewed) return;
    try {
      const raw = localStorage.getItem("ikas-last-viewed-products");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setRecentlyViewed(parsed.slice(0, 6));
        }
      }
    } catch {
      // localStorage yoksa geç
    }
  }, [isOpen, showRecentlyViewed]);

  // Live search - debounce 400ms
  useEffect(() => {
    if (searchDebounceRef.current) clearTimeout(searchDebounceRef.current);
    if (!searchQuery.trim()) {
      setLiveResults([]);
      setLiveCount(0);
      setLiveSuggestions([]);
      setIsSearching(false);
      return;
    }
    setIsSearching(true);
    searchDebounceRef.current = setTimeout(async () => {
      try {
        const response = await searchProducts({
          input: {
            query: searchQuery.trim(),
            enableSuggestions: true,
            perPage: 4,
            page: 1,
          } as any,
        });

        if (response.data) {
          // Ürünleri IkasProduct instance'ına çevir (getter'lar çalışsın diye)
          const products = (response.data.data || []).map((p: any) => new IkasProduct(p));
          setLiveResults(products);
          setLiveCount(response.data.count || (response.data as any).totalCount || 0);
          // categoryId olan suggestions = kategori chip'leri
          const sugs = ((response.data as any).suggestions || [])
            .filter((s: any) => s.categoryId)
            .slice(0, 4);
          setLiveSuggestions(sugs);
        }
      } catch (e) {
        console.error("Search error:", e);
      } finally {
        setIsSearching(false);
      }
    }, 400);
    return () => { if (searchDebounceRef.current) clearTimeout(searchDebounceRef.current); };
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery.trim())}`;
      onClose();
      setSearchQuery("");
    }
  };

  const scrollRecentlyViewed = (dir: "left" | "right") => {
    if (recentlyViewedRef.current) {
      recentlyViewedRef.current.scrollBy({ left: dir === "right" ? 200 : -200, behavior: "smooth" });
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0"
        style={{ zIndex: 998, backgroundColor: `rgba(0,0,0,${drawerOverlayOpacity})` }}
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div
        className="fixed top-0 right-0 h-full overflow-y-auto"
        style={{ zIndex: 999, width: drawerWidthPx, backgroundColor: drawerBgColor, boxShadow: "-4px 0 24px rgba(0,0,0,0.12)" }}
      >
        {/* ---- Drawer Header ---- */}
        <div className="flex items-center justify-between" style={{ padding: "20px 28px", borderBottom: "1px solid #E5E5E5" }}>
          <span style={{ fontSize: "18px", fontWeight: 800, letterSpacing: "0.5px", textTransform: "uppercase", color: "#000000" }}>
            {searchPlaceholder.toUpperCase()}
          </span>
          <button onClick={onClose} aria-label="Close Search" style={{ background: "none", border: "none", cursor: "pointer", padding: "4px", display: "flex", alignItems: "center", color: "#000000" }}>
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* ---- Content ---- */}
        <div style={{ padding: "24px 28px" }}>

          {/* Search Input */}
          <form onSubmit={handleSearchSubmit}>
            <div className="flex items-center" style={{ backgroundColor: searchInputBgColor, borderRadius: searchInputRadius, padding: "12px 20px", gap: "12px" }}>
              <svg width="20" height="20" fill="none" stroke={searchIconColor} strokeWidth="1.5" viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
                <circle cx="11" cy="11" r="8" />
                <path strokeLinecap="round" d="m21 21-4.35-4.35" />
              </svg>
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={searchPlaceholder}
                style={{ background: "none", border: "none", outline: "none", fontSize: "15px", color: "#1A1A1A", width: "100%" }}
              />
              {searchQuery && (
                <button type="button" onClick={() => setSearchQuery("")} style={{ background: "none", border: "none", cursor: "pointer", padding: 0, color: searchIconColor, flexShrink: 0 }} aria-label="Clear">
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          </form>

          {/* ===== QUERY VARSA ===== */}
          {searchQuery.trim() ? (
            <div style={{ marginTop: "20px" }}>
              {isSearching ? (
                <div style={{ padding: "20px 0", color: "#999", fontSize: "13px" }}>Searching...</div>
              ) : (
                <>
                  {/* Kategori Chip'leri */}
                  {liveSuggestions.length > 0 && (
                    <div className="flex flex-wrap" style={{ gap: "8px", marginBottom: "20px" }}>
                      {liveSuggestions.map((sug: any, i: number) => (
                        <a key={i} href={`/search?q=${encodeURIComponent(searchQuery)}&categoryId=${sug.categoryId}`} onClick={onClose}
                          style={{ display: "inline-block", padding: "6px 16px", border: "1px solid #1A1A1A", fontSize: "12px", fontWeight: 500, color: "#1A1A1A", textDecoration: "none", whiteSpace: "nowrap" }}>
                          {sug.term}
                        </a>
                      ))}
                    </div>
                  )}

                  {/* SUGGESTIONS başlığı */}
                  {liveResults.length > 0 && (
                    <p style={{ fontSize: "11px", fontWeight: 400, color: suggestionsTitleColor, textTransform: "uppercase", letterSpacing: "2px", marginBottom: "16px" }}>
                      {suggestionsTitle}
                    </p>
                  )}

                  {/* Ürün Kartları */}
                  {liveResults.length > 0 && (
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4px", marginBottom: "16px" }}>
                      {liveResults.map((product: IkasProduct) => {
                        const variant = product.variants?.[0];
                        const mainImage = variant?.mainImage?.image;
                        const productHref = product.href || "/";
                        const price = variant?.formattedSellPrice || "";
                        const finalPrice = variant?.formattedFinalPrice || "";
                        const hasDiscount = variant?.hasDiscount;
                        const isNew = showBadgeInSearch && product.tags?.some((t: any) =>
                          t?.name?.toLowerCase() === "new" || t?.name?.toLowerCase() === "yeni"
                        );
                        const allVariants = product.variants || [];
                        const uniqueColors: any[] = [];
                        if (showColorSwatchesInSearch) {
                          const seen = new Set();
                          allVariants.forEach((v: any) => {
                            const colorVal = v?.variantValues?.find((vv: any) => vv?.colorCode);
                            const key = colorVal?.colorCode || colorVal?.name;
                            if (key && !seen.has(key)) { seen.add(key); uniqueColors.push(colorVal); }
                          });
                        }
                        return (
                          <div key={(product as any).id || productHref} style={{ backgroundColor: searchCardBgColor }}>
                            <Link href={productHref}>
                              <a className="block" onClick={onClose}>
                                <div className="relative" style={{ aspectRatio: "3/4", overflow: "hidden" }}>
                                  {mainImage ? (
                                    <Image image={mainImage} alt={product.name || ""} width={280} height={373} className="w-full h-full object-contain" />
                                  ) : (
                                    <div className="w-full h-full" style={{ backgroundColor: searchCardBgColor }} />
                                  )}
                                  {isNew && (
                                    <span style={{ position: "absolute", top: "8px", left: "8px", backgroundColor: badgeBgColorInSearch, color: badgeTextColorInSearch, fontSize: "10px", fontWeight: 600, padding: "2px 6px" }}>
                                      New
                                    </span>
                                  )}
                                  {showWishlistInSearch && (
                                    <button style={{ position: "absolute", top: "6px", right: "6px", background: "none", border: "none", cursor: "pointer", padding: "4px" }} onClick={(e) => e.preventDefault()} aria-label="Wishlist">
                                      <svg width="18" height="18" fill="none" stroke="#1A1A1A" strokeWidth="1.5" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                      </svg>
                                    </button>
                                  )}
                                </div>
                                <div style={{ padding: "6px 8px 8px" }}>
                                  <p style={{ fontSize: "11px", color: "#1A1A1A", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", marginBottom: "3px" }}>
                                    {product.name}
                                  </p>
                                  <div className="flex items-center justify-between">
                                    <p style={{ fontSize: "11px", color: "#1A1A1A" }}>{hasDiscount ? finalPrice : price}</p>
                                    {showAddToCartInSearch && (
                                      <button onClick={(e) => { e.preventDefault(); if ((variant as any)?.addToCart) (variant as any).addToCart(); }} style={{ background: "none", border: "none", cursor: "pointer", padding: "2px" }} aria-label="Add to Cart">
                                        <svg width="16" height="16" fill="none" stroke="#1A1A1A" strokeWidth="1.5" viewBox="0 0 24 24">
                                          <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                        </svg>
                                      </button>
                                    )}
                                  </div>
                                  {showColorSwatchesInSearch && uniqueColors.length > 0 && (
                                    <div className="flex" style={{ gap: "3px", marginTop: "4px" }}>
                                      {uniqueColors.slice(0, 4).map((cv: any, i: number) => (
                                        <div key={i} style={{ width: "12px", height: "12px", borderRadius: "50%", backgroundColor: cv?.colorCode || "#CCC", border: i === 0 ? "1px solid #000" : "1px solid #DDD" }} />
                                      ))}
                                    </div>
                                  )}
                                </div>
                              </a>
                            </Link>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* SEE THE X PRODUCTS */}
                  {liveCount > 0 && (
                    <a href={`/search?q=${encodeURIComponent(searchQuery.trim())}`} onClick={onClose}
                      style={{ display: "block", width: "100%", padding: "14px", border: "1px solid #1A1A1A", textAlign: "center", fontSize: "12px", fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase", color: "#1A1A1A", textDecoration: "none", marginTop: "8px" }}>
                      SEE THE {liveCount} PRODUCTS
                    </a>
                  )}

                  {/* Sonuç yok */}
                  {!isSearching && liveResults.length === 0 && (
                    <p style={{ fontSize: "13px", color: "#999", marginTop: "16px" }}>No results found.</p>
                  )}
                </>
              )}
            </div>
          ) : (
            <>
              {/* ===== QUERY YOK: SUGGESTIONS + RECENTLY VIEWED ===== */}

              {/* Sabit Suggestions (IKAS editor'dan) */}
              {searchSuggestions.length > 0 && (
                <div style={{ marginTop: "28px" }}>
                  <p style={{ fontSize: "11px", fontWeight: 400, color: suggestionsTitleColor, textTransform: "uppercase", letterSpacing: "2px", marginBottom: "16px" }}>
                    {suggestionsTitle}
                  </p>
                  {searchSuggestions.map((suggestion, index) => {
                    const cleanHref = suggestion.href && suggestion.href.includes("myikas.com")
                      ? new URL(suggestion.href).pathname
                      : suggestion.href || "#";
                    const color = suggestionColorArray[index] || "#1A1A1A";
                    return (
                      <Link key={index} href={cleanHref}>
                        <a style={{ display: "block", color, fontSize: suggestionFontSizePx, fontWeight: 400, lineHeight: "2.2", textDecoration: "none" }} onClick={onClose}>
                          {suggestion.label}
                        </a>
                      </Link>
                    );
                  })}
                </div>
              )}

              {/* Recently Viewed */}
              {showRecentlyViewed && recentlyViewed.length > 0 && (
                <div style={{ marginTop: "40px" }}>
                  <div className="flex items-center" style={{ marginBottom: "16px" }}>
                    <span style={{ fontSize: "13px", fontWeight: 800, color: recentlyViewedTitleColor, textTransform: "uppercase", letterSpacing: "0.5px" }}>
                      {recentlyViewedTitle}
                    </span>
                  </div>
                  <div className="relative">
                    <button onClick={() => scrollRecentlyViewed("left")} aria-label="Previous"
                      style={{ position: "absolute", left: "-8px", top: "40%", transform: "translateY(-50%)", zIndex: 10, width: "28px", height: "28px", background: "#FFFFFF", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                        <polyline points="15 18 9 12 15 6" />
                      </svg>
                    </button>
                    <div ref={recentlyViewedRef} className="flex overflow-x-auto" style={{ scrollbarWidth: "none", msOverflowStyle: "none", gap: "4px" }}>
                      {recentlyViewed.map((product: any, idx: number) => (
                        <div key={idx} className="flex-shrink-0" style={{ width: "185px", backgroundColor: searchCardBgColor }}>
                          <Link href={product.href || "/"}>
                            <a className="block" onClick={onClose}>
                              <div className="relative" style={{ aspectRatio: "3/4", overflow: "hidden", backgroundColor: searchCardBgColor }}>
                                {product.imageUrl && (
                                  <img src={product.imageUrl} alt={product.name || ""} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                                )}
                              </div>
                              <div style={{ padding: "8px 10px 10px" }}>
                                <p style={{ fontSize: "12px", color: "#1A1A1A", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", marginBottom: "4px" }}>
                                  {product.name}
                                </p>
                                {product.price && <p style={{ fontSize: "12px", color: "#1A1A1A" }}>{product.price}</p>}
                              </div>
                            </a>
                          </Link>
                        </div>
                      ))}
                    </div>
                    <button onClick={() => scrollRecentlyViewed("right")} aria-label="Next"
                      style={{ position: "absolute", right: "-8px", top: "40%", transform: "translateY(-50%)", zIndex: 10, width: "28px", height: "28px", background: "#FFFFFF", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default SearchDrawer;
