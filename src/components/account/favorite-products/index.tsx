import { useStore, Image, Link, IkasProduct } from "@ikas/storefront";
import { getSuggestedProducts, searchProducts } from "@ikas/storefront-api";
import { observer } from "mobx-react-lite";
import React, { useEffect, useState } from "react";
import {
  getLocalFavoriteIds,
  addLocalFavorite,
  removeLocalFavorite,
} from "src/utils/favorites";

const FavoriteProducts: React.FC<any> = observer((props) => {
  const store = useStore();
  const customerStore = store.customerStore;

  const pageTitle = props.pageTitle || "MY WISHLIST";
  const emptyMessage = props.emptyMessage || "Your wishlist is empty.";
  const basedOnTitle = props.basedOnTitle || "BASED ON YOUR WISHLIST";
  const basedOnBgColor = props.basedOnBgColor || "#F5F5F0";
  const cardBgColor = props.cardBgColor || "#FFFFFF";
  const showColorSwatches = props.showColorSwatches !== false;
  const showAddToCart = props.showAddToCart !== false;
  const showWishlistInRecs = props.showWishlistInRecs !== false;

  const [favoriteProducts, setFavoriteProducts] = useState<any[]>([]);
  const [recommendedProducts, setRecommendedProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [recSliderIndex, setRecSliderIndex] = useState(0);
  const [favIds, setFavIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    const loadFavorites = async () => {
      setIsLoading(true);

      // Auth state tamamen yüklenene kadar bekle
      await customerStore.waitUntilInitialized();

      // 1. Favori ürünleri çek: IKAS (üye) veya localStorage (misafir)
      try {
        let favs: any[] = [];

        if (!!customerStore.customer) {
          // Üye → IKAS'tan al
          favs = await customerStore.getFavoriteProducts();
        } else {
          // Misafir → localStorage'dan ID'leri al ve batch fetch yap
          const localIds = getLocalFavoriteIds();

          if (localIds.length > 0) {
            // ✅ TÜM ürünleri TEK SEFERDE çek (IKAS searchProducts API)
            try {
              const response = await searchProducts({
                input: {
                  productIdList: localIds, // Tüm ID'leri gönder
                  perPage: 100,
                  page: 1,
                },
              });
              const rawProducts = response?.data?.data || [];
              // ✅ Her ürünü IkasProduct class'ına wrap et (resim, fiyat vs. için ZORUNLU)
              favs = rawProducts.map((p: any) => new IkasProduct(p));
            } catch (e) {
              console.error("searchProducts error:", e);
              favs = [];
            }
          }
        }

        // ✅ IKAS products için selectedVariantValues set et (ZORUNLU!)
        favs.forEach((p: any) => {
          if (p.variants && p.variants[0]) {
            p.selectedVariantValues = p.variants[0].variantValues;
          }
        });

        setFavoriteProducts(favs || []);
        setFavIds(new Set((favs || []).map((p: any) => p.id as string)));

        // 2. Öneri slider: favorisi varsa ona göre, yoksa genel
        try {
          let list: any[] = [];
          const firstProductId = favs && favs.length > 0 ? favs[0].id : undefined;

          // Favori varsa ona göre öner, yoksa genel ürünler getir
          if (firstProductId) {
            const recs = await getSuggestedProducts({ productId: firstProductId, limit: 8 });

            const recsData = recs?.data as any;
            const rawList = Array.isArray(recsData) ? recsData : (recsData?.data || []);

            if (rawList && rawList.length > 0) {
              list = rawList.map((p: any) => new IkasProduct(p));
            } else {
              const response = await searchProducts({ input: { perPage: 8, page: 1 } });
              const rawProducts = response?.data?.data || [];
              list = rawProducts.map((p: any) => new IkasProduct(p));
            }
          } else {
            // Favori yoksa genel ürünler getir
            const response = await searchProducts({ input: { perPage: 8, page: 1 } });
            const rawProducts = response?.data?.data || [];
            list = rawProducts.map((p: any) => new IkasProduct(p));
          }

          // ✅ Recommended products için de selectedVariantValues set et
          list.forEach((p: any) => {
            if (p.variants && p.variants[0]) {
              p.selectedVariantValues = p.variants[0].variantValues;
            }
          });

          setRecommendedProducts(list);
        } catch (sliderError) {
          console.error("Recommended products error:", sliderError);
          setRecommendedProducts([]);
        }
      } catch (e) {
        console.error("loadFavorites error:", e);
      } finally {
        setIsLoading(false);
      }
    };
    loadFavorites();
  }, [customerStore]);

  const handleRemove = async (productId: string) => {
    try {
      await customerStore.waitUntilInitialized();

      if (!!customerStore.customer) {
        // Üye → IKAS'tan sil
        await customerStore.removeProductFromFavorites(productId);
      } else {
        // Misafir → localStorage'dan sil
        removeLocalFavorite(productId);
      }

      // UI'dan kaldır
      setFavoriteProducts((prev) => prev.filter((p) => p.id !== productId));
      setFavIds((prev) => {
        const s = new Set(prev);
        s.delete(productId);
        return s;
      });
    } catch (e) {
      console.error("handleRemove error:", e);
    }
  };

  const handleAddToCart = async (product: any) => {
    try {
      const variant = product.variants?.[0];
      if (!variant) return;
      await store.cartStore.addItem(variant, product, 1);
    } catch (e) {
      console.error("addToCart error:", e);
    }
  };

  const toggleRecFavorite = async (productId: string) => {
    try {
      await customerStore.waitUntilInitialized();

      if (!!customerStore.customer) {
        // Üye → IKAS API kullan
        if (favIds.has(productId)) {
          await customerStore.removeProductFromFavorites(productId);
        } else {
          await customerStore.addProductToFavorites(productId);
        }
      } else {
        // Misafir → localStorage kullan
        if (favIds.has(productId)) {
          removeLocalFavorite(productId);
        } else {
          addLocalFavorite(productId);
        }
      }

      // State'i güncelle
      if (favIds.has(productId)) {
        setFavIds((prev) => {
          const s = new Set(prev);
          s.delete(productId);
          return s;
        });
      } else {
        setFavIds((prev) => new Set(prev).add(productId));
      }
    } catch (e) {
      console.error("toggleRecFavorite error:", e);
    }
  };

  const recVisible = recommendedProducts.slice(recSliderIndex, recSliderIndex + 4);
  const canPrev = recSliderIndex > 0;
  const canNext = recSliderIndex + 4 < recommendedProducts.length;

  if (isLoading) {
    return (
      <div style={{ padding: "80px 40px", textAlign: "center" }}>
        <div
          style={{
            width: "32px",
            height: "32px",
            border: "1px solid #1A1A1A",
            borderTopColor: "transparent",
            borderRadius: "50%",
            margin: "0 auto",
            animation: "spin 0.8s linear infinite",
          }}
        />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: "#FFFFFF", minHeight: "60vh" }}>
      {/* Page Header */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "60px 40px 40px",
        }}
      >
        <h1
          style={{
            fontSize: "13px",
            fontWeight: 500,
            letterSpacing: "1.5px",
            textTransform: "uppercase",
            color: "#1A1A1A",
            marginBottom: "8px",
          }}
        >
          {pageTitle}
        </h1>
        <div
          style={{
            width: "100%",
            height: "1px",
            backgroundColor: "#E5E5E5",
            marginBottom: "40px",
          }}
        />

        {/* Empty State */}
        {favoriteProducts.length === 0 ? (
          <div style={{ padding: "80px 0", textAlign: "center" }}>
            <p
              style={{
                fontSize: "13px",
                color: "#666",
                letterSpacing: "0.5px",
                marginBottom: "24px",
              }}
            >
              {emptyMessage}
            </p>
            <Link href="/">
              <a
                style={{
                  display: "inline-block",
                  fontSize: "10px",
                  fontWeight: 500,
                  letterSpacing: "1.5px",
                  textTransform: "uppercase",
                  color: "#FFFFFF",
                  backgroundColor: "#1A1A1A",
                  padding: "14px 32px",
                  textDecoration: "none",
                }}
              >
                CONTINUE SHOPPING
              </a>
            </Link>
          </div>
        ) : (
          <>
            {/* Item Count */}
            <p
              style={{
                fontSize: "11px",
                color: "#666",
                letterSpacing: "0.5px",
                marginBottom: "32px",
              }}
            >
              {favoriteProducts.length} {favoriteProducts.length === 1 ? "ITEM" : "ITEMS"}
            </p>

            {/* Product List - Kenzo Style */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
              {favoriteProducts.map((product: any, index: number) => {
                const variant = product.variants?.[0];
                const image = variant?.mainImage?.image;
                const price = variant?.formattedFinalPrice || variant?.formattedSellPrice;
                const colorName = variant?.variantValues?.find((v: any) => v.type === "COLOR")?.name || "";

                return (
                  <div
                    key={product.id}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "200px 1fr auto",
                      gap: "40px",
                      padding: "32px 0",
                      borderBottom: index < favoriteProducts.length - 1 ? "1px solid #E0E0E0" : "none",
                      backgroundColor: "#FFFFFF",
                      alignItems: "start",
                    }}
                  >
                    {/* Product Image */}
                    <Link href={product.href || "#"}>
                      <a style={{ display: "block", width: "200px", height: "240px", backgroundColor: "#F5F5F5" }}>
                        {image && (
                          <Image
                            image={image}
                            alt={product.name || ""}
                            width={200}
                            height={240}
                            style={{ width: "100%", height: "100%", objectFit: "cover" }}
                          />
                        )}
                      </a>
                    </Link>

                    {/* Product Info */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px", paddingTop: "8px" }}>
                      <Link href={product.href || "#"}>
                        <a
                          style={{
                            fontSize: "14px",
                            fontWeight: 400,
                            letterSpacing: "0.5px",
                            textTransform: "uppercase",
                            color: "#000000",
                            textDecoration: "none",
                            lineHeight: "1.4",
                          }}
                        >
                          {product.name}
                        </a>
                      </Link>

                      {colorName && (
                        <p style={{ fontSize: "13px", color: "#666666", margin: 0, lineHeight: "1.5" }}>
                          Color: {colorName}
                        </p>
                      )}

                      <p style={{ fontSize: "14px", color: "#000000", margin: 0, marginTop: "4px", fontWeight: 400 }}>
                        {price}
                      </p>

                      {/* Shopping Bag Icon */}
                      {showAddToCart && (
                        <button
                          onClick={() => handleAddToCart(product)}
                          aria-label="Add to bag"
                          style={{
                            background: "none",
                            border: "none",
                            cursor: "pointer",
                            padding: "8px 0",
                            marginTop: "16px",
                            width: "24px",
                            height: "24px",
                          }}
                        >
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                            <line x1="3" y1="6" x2="21" y2="6" />
                            <path d="M16 10a4 4 0 01-8 0" />
                          </svg>
                        </button>
                      )}
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => handleRemove(product.id)}
                      style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        padding: "8px 0",
                        fontSize: "13px",
                        color: "#999999",
                        textDecoration: "underline",
                        fontWeight: 400,
                      }}
                    >
                      Remove
                    </button>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Based On Your Wishlist - ALWAYS VISIBLE */}
      <div style={{ backgroundColor: basedOnBgColor, padding: "48px 0", marginTop: "40px" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 40px" }}>
            {/* Section Title */}
            <h2
              style={{
                fontSize: "13px",
                fontWeight: 700,
                letterSpacing: "2px",
                textTransform: "uppercase",
                color: "#1A1A1A",
                marginBottom: "24px",
              }}
            >
              {basedOnTitle}
            </h2>

            {recommendedProducts.length === 0 ? (
              <p style={{ fontSize: "14px", color: "#666", textAlign: "center", padding: "40px 0" }}>
                Yükleniyor veya ürün bulunamadı...
              </p>
            ) : (
              /* Slider Container */
              <div style={{ position: "relative" }}>
              {/* Left Arrow */}
              {canPrev && (
                <button
                  onClick={() => setRecSliderIndex((i) => Math.max(0, i - 4))}
                  style={{
                    position: "absolute",
                    left: "-20px",
                    top: "40%",
                    transform: "translateY(-50%)",
                    zIndex: 10,
                    background: "#fff",
                    border: "1px solid #E5E5E5",
                    width: "36px",
                    height: "36px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>
              )}

              {/* Right Arrow */}
              {canNext && (
                <button
                  onClick={() => setRecSliderIndex((i) => Math.min(recommendedProducts.length - 4, i + 4))}
                  style={{
                    position: "absolute",
                    right: "-20px",
                    top: "40%",
                    transform: "translateY(-50%)",
                    zIndex: 10,
                    background: "#fff",
                    border: "1px solid #E5E5E5",
                    width: "36px",
                    height: "36px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              )}

              {/* Products Grid */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(4, 1fr)",
                  gap: "2px",
                }}
              >
                {recVisible.map((product: any) => {
                  const variant = product.variants?.[0];
                  const image = variant?.mainImage?.image;
                  const price = variant?.formattedFinalPrice || variant?.formattedSellPrice;
                  const isFav = favIds.has(product.id);

                  // Color variants for swatches
                  const colorVariants = product.variants?.slice(0, 4) || [];

                  return (
                    <div key={product.id} style={{ position: "relative", backgroundColor: "#F8F8F8", padding: "16px" }}>
                      {/* Heart icon — top right (Kenzo style) */}
                      {showWishlistInRecs && (
                        <button
                          onClick={() => toggleRecFavorite(product.id)}
                          style={{
                            position: "absolute",
                            top: "24px",
                            right: "24px",
                            zIndex: 10,
                            background: "none",
                            border: "none",
                            cursor: "pointer",
                            padding: "4px",
                            color: "#1A1A1A",
                          }}
                        >
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill={isFav ? "currentColor" : "none"}
                            stroke="currentColor"
                            strokeWidth={1.5}
                          >
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                          </svg>
                        </button>
                      )}

                      {/* Image */}
                      <Link href={product.href || "#"}>
                        <a style={{ display: "block", backgroundColor: "#FFFFFF", marginBottom: "12px" }}>
                          {image ? (
                            <Image
                              image={image}
                              alt={product.name || ""}
                              width={280}
                              height={380}
                              style={{ objectFit: "contain", width: "100%", aspectRatio: "3/4" }}
                            />
                          ) : (
                            <div style={{ width: "100%", aspectRatio: "3/4", backgroundColor: "#E5E5E5" }} />
                          )}
                        </a>
                      </Link>

                      {/* Product Info */}
                      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                        <Link href={product.href || "#"}>
                          <a
                            style={{
                              display: "block",
                              fontSize: "12px",
                              fontWeight: 400,
                              color: "#000000",
                              textDecoration: "none",
                              lineHeight: "1.3",
                              minHeight: "32px",
                            }}
                          >
                            {product.name}
                          </a>
                        </Link>

                        {/* Price */}
                        <div style={{ fontSize: "13px", color: "#000000", fontWeight: 400 }}>
                          {price}
                        </div>

                        {/* Color Swatches */}
                        {colorVariants.length > 1 && (
                          <div style={{ display: "flex", gap: "6px", alignItems: "center", marginTop: "4px" }}>
                            {colorVariants.map((v: any, i: number) => (
                              <div
                                key={i}
                                style={{
                                  width: "16px",
                                  height: "16px",
                                  borderRadius: "50%",
                                  backgroundColor: v.variantValues?.find((vv: any) => vv.type === "COLOR")?.colorCode || "#D0D0D0",
                                  border: "1px solid #E0E0E0",
                                }}
                              />
                            ))}
                            {product.variants?.length > 4 && (
                              <span style={{ fontSize: "11px", color: "#666" }}>+{product.variants.length - 4}</span>
                            )}
                          </div>
                        )}

                        {/* Shopping Bag Icon */}
                        {showAddToCart && (
                          <button
                            onClick={() => handleAddToCart(product)}
                            aria-label="Add to bag"
                            style={{
                              background: "none",
                              border: "none",
                              cursor: "pointer",
                              padding: "0",
                              marginTop: "8px",
                              alignSelf: "flex-start",
                            }}
                          >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                              <line x1="3" y1="6" x2="21" y2="6" />
                              <path d="M16 10a4 4 0 01-8 0" />
                            </svg>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            )}
          </div>
        </div>
    </div>
  );
});

export default FavoriteProducts;
