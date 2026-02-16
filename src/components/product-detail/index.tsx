import { observer } from "mobx-react-lite";
import { ProductDetailProps } from "../__generated__/types";
import { Image, useStore } from "@ikas/storefront";
import React, { useState } from "react";
import UIStore from "../../store/ui-store";

// ─── Accordion ────────────────────────────────────────────────────────────────
const Accordion: React.FC<{
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}> = ({ title, defaultOpen = false, children }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  return (
    <div style={{ borderTop: "1px solid #e5e5e5" }}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "18px 0",
          background: "none",
          border: "none",
          cursor: "pointer",
        }}
      >
        <span style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "2px", textTransform: "uppercase" }}>
          {title}
        </span>
        <svg
          width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
          style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.3s ease", flexShrink: 0 }}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      {isOpen && (
        <div style={{ paddingBottom: "20px", fontSize: "13px", lineHeight: "1.8", color: "#444" }}>
          {children}
        </div>
      )}
    </div>
  );
};

// ─── ProductDetail ────────────────────────────────────────────────────────────
const ProductDetail: React.FC<ProductDetailProps> = (props) => {
  const store = useStore();
  const product = props.product as any;

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [loading, setLoading] = useState(false);

  // Props
  const imageBgColor = props.imageBgColor || "#f5f5f5";
  const showBreadcrumb = props.showBreadcrumb !== false;
  const showWishlist = props.showWishlist !== false;
  const showSizeGuide = props.showSizeGuide !== false;
  const showComposition = props.showComposition !== false;
  const showDeliveryInfo = props.showDeliveryInfo !== false;
  const deliveryText = props.deliveryText;
  const returnText = props.returnText;
  const buttonBgColor = props.buttonBgColor || "#1a1a1a";
  const buttonTextColor = props.buttonTextColor || "#ffffff";

  if (!product) {
    return (
      <div style={{ padding: "80px 20px", textAlign: "center" }}>
        <p style={{ fontSize: "13px", color: "#999", letterSpacing: "1px", textTransform: "uppercase" }}>
          Loading product...
        </p>
      </div>
    );
  }

  // ── IKAS native API ──────────────────────────────────────────────────────────
  // displayedVariantTypes: IKAS'ın hazır getter'ı, isim eşleştirmeye gerek yok
  const displayedVariantTypes: any[] = product.displayedVariantTypes || [];
  const selectedVariant = product.selectedVariant;

  // Renk tipi: isColorSelection getter'ı ile bulunur
  const colorType = displayedVariantTypes.find((dt: any) => dt.variantType?.isColorSelection);
  // Beden tipleri: renk olmayan tüm tipler
  const sizeTypes = displayedVariantTypes.filter((dt: any) => !dt.variantType?.isColorSelection);

  // Seçili renk adı
  const selectedColorDvv = colorType?.displayedVariantValues?.find((dvv: any) => dvv.isSelected);
  const selectedColorName = selectedColorDvv?.variantValue?.name || "";

  // ── Görseller ────────────────────────────────────────────────────────────────
  const allImages: any[] = [];
  if (selectedVariant?.images) {
    selectedVariant.images.forEach((img: any) => {
      if (img?.image) allImages.push(img.image);
    });
  }
  if (allImages.length === 0 && selectedVariant?.mainImage?.image) {
    allImages.push(selectedVariant.mainImage.image);
  }
  if (allImages.length === 0) {
    (product.variants || []).forEach((v: any) => {
      if (v?.mainImage?.image) allImages.push(v.mainImage.image);
    });
  }

  // ── Fiyat ────────────────────────────────────────────────────────────────────
  const price = selectedVariant?.formattedSellPrice || "";
  const finalPrice = selectedVariant?.formattedFinalPrice || "";
  const hasDiscount = selectedVariant?.hasDiscount;

  // ── Kategoriler ───────────────────────────────────────────────────────────────
  const categories: any[] = product.categories || [];

  // ── Handlers ─────────────────────────────────────────────────────────────────
  const handleSelectVariant = (variantValue: any) => {
    if (product.selectVariantValue) {
      product.selectVariantValue(variantValue);
    }
  };

  const handleAddToCart = async () => {
    if (!selectedVariant) return;
    const stock = selectedVariant.stock ?? 0;
    if (stock <= 0) {
      alert("Bu ürün stokta yok.");
      return;
    }
    setLoading(true);
    try {
      await store.cartStore.addItem(selectedVariant, product, 1);
      const uiStore = UIStore.getInstance();
      uiStore.openCartModal();
    } catch {
      alert("Ürün sepete eklenirken bir hata oluştu.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ width: "100%", backgroundColor: "#fff" }}>
      <div style={{ display: "flex", flexDirection: "row", flexWrap: "wrap" }}>

        {/* ═══ SOL: GÖRSEL GRID ═══ */}
        <div style={{ width: "60%", minWidth: "300px", flex: "0 0 60%" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4px" }}>
            {allImages.length > 0 ? (
              allImages.map((img: any, i: number) => (
                <div
                  key={i}
                  style={{
                    position: "relative",
                    aspectRatio: "4/5",
                    overflow: "hidden",
                    backgroundColor: imageBgColor,
                  }}
                >
                  <Image
                    image={img}
                    alt={product.name || ""}
                    width={800}
                    height={1000}
                    style={{ width: "100%", height: "100%", objectFit: "contain" }}
                  />
                </div>
              ))
            ) : (
              <div
                style={{
                  gridColumn: "1 / -1",
                  aspectRatio: "4/5",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: imageBgColor,
                }}
              >
                <span style={{ fontSize: "13px", color: "#999" }}>Görsel yok</span>
              </div>
            )}
          </div>
        </div>

        {/* ═══ SAĞ: ÜRÜN BİLGİ ═══ */}
        <div style={{ width: "40%", minWidth: "300px", flex: "0 0 40%" }}>
          <div
            style={{
              position: "sticky",
              top: 0,
              maxHeight: "100vh",
              overflowY: "auto",
              padding: "32px 40px 60px",
            }}
          >
            {/* Breadcrumb */}
            {showBreadcrumb && categories.length > 0 && (
              <div style={{ marginBottom: "20px", fontSize: "11px", color: "#888", letterSpacing: "0.5px" }}>
                {categories.map((cat: any, i: number) => (
                  <React.Fragment key={i}>
                    {i > 0 && <span style={{ margin: "0 6px" }}>›</span>}
                    <span style={{ textTransform: i === 0 ? "uppercase" : "none" }}>{cat.name}</span>
                  </React.Fragment>
                ))}
              </div>
            )}

            {/* Ürün Adı + Wishlist */}
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "12px" }}>
              <h1
                style={{
                  fontSize: "15px",
                  fontWeight: 500,
                  letterSpacing: "0.5px",
                  textTransform: "uppercase",
                  lineHeight: "1.4",
                  flex: 1,
                  paddingRight: "16px",
                  margin: 0,
                }}
              >
                {product.name}
              </h1>
              {showWishlist && (
                <button
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  style={{ background: "none", border: "none", cursor: "pointer", padding: "2px", flexShrink: 0, marginTop: "2px" }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill={isWishlisted ? "#1a1a1a" : "none"} stroke="#1a1a1a" strokeWidth="1.5">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </button>
              )}
            </div>

            {/* Fiyat */}
            <div style={{ marginBottom: "24px" }}>
              {hasDiscount ? (
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <span style={{ fontSize: "15px", color: "#1a1a1a" }}>{finalPrice}</span>
                  <span style={{ fontSize: "13px", color: "#999", textDecoration: "line-through" }}>{price}</span>
                </div>
              ) : (
                <span style={{ fontSize: "15px", color: "#1a1a1a" }}>{price}</span>
              )}
            </div>

            {/* ── RENK SEÇİMİ ── */}
            {colorType && colorType.displayedVariantValues?.length > 0 && (
              <div style={{ marginBottom: "20px" }}>
                <div style={{ marginBottom: "10px", fontSize: "12px" }}>
                  <span style={{ fontWeight: 600, textTransform: "uppercase", letterSpacing: "1.5px" }}>
                    COLOR
                  </span>
                  {selectedColorName && (
                    <span style={{ fontWeight: 400, color: "#444", marginLeft: "8px" }}>
                      : {selectedColorName}
                    </span>
                  )}
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {colorType.displayedVariantValues.map((dvv: any, i: number) => {
                    const vv = dvv.variantValue;
                    const isSelected = dvv.isSelected;
                    const colorBg = vv?.colorCode || "#ccc";
                    return (
                      <div key={vv?.id || i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "3px" }}>
                        <button
                          onClick={() => handleSelectVariant(vv)}
                          title={vv?.name || ""}
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: 0,
                            backgroundColor: colorBg,
                            border: isSelected ? "1px solid #999" : "1px solid #ddd",
                            cursor: "pointer",
                            padding: 0,
                          }}
                        />
                        {isSelected && (
                          <div style={{ width: "32px", height: "2px", backgroundColor: "#1a1a1a" }} />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ── BEDEN SEÇİMİ ── */}
            {sizeTypes.map((st: any) => (
              <div key={st.variantType?.id} style={{ marginBottom: "24px" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
                  <span style={{ fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "1.5px" }}>
                    {st.variantType?.name || "SIZES"}
                  </span>
                  {showSizeGuide && (
                    <button style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px", fontSize: "11px", color: "#666", letterSpacing: "0.5px" }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M3 7h18M3 12h18M3 17h18" />
                      </svg>
                      Size Guide
                    </button>
                  )}
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {st.displayedVariantValues?.map((dvv: any, i: number) => {
                    const vv = dvv.variantValue;
                    const isSelected = dvv.isSelected;
                    const hasStock = dvv.hasStock;
                    return (
                      <button
                        key={vv?.id || i}
                        onClick={() => hasStock && handleSelectVariant(vv)}
                        style={{
                          padding: "8px 14px",
                          fontSize: "12px",
                          fontWeight: isSelected ? 700 : 400,
                          letterSpacing: "0.5px",
                          border: isSelected ? "2px solid #1a1a1a" : "1px solid #ddd",
                          backgroundColor: "transparent",
                          cursor: hasStock ? "pointer" : "default",
                          color: hasStock ? "#1a1a1a" : "#bbb",
                          display: "flex",
                          alignItems: "center",
                          gap: "4px",
                        }}
                      >
                        {vv?.name}
                        {!hasStock && (
                          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#bbb" strokeWidth="1.5">
                            <rect x="2" y="4" width="20" height="16" rx="2" />
                            <polyline points="22,4 12,13 2,4" />
                          </svg>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* ── SEPETE EKLE ── */}
            <button
              onClick={handleAddToCart}
              disabled={loading}
              style={{
                width: "100%",
                height: "52px",
                backgroundColor: loading ? "#666" : buttonBgColor,
                color: buttonTextColor,
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "3px",
                textTransform: "uppercase",
                border: "none",
                cursor: loading ? "not-allowed" : "pointer",
                opacity: loading ? 0.7 : 1,
                marginBottom: "16px",
              }}
            >
              {loading ? "..." : "ADD TO CART"}
            </button>

            {/* Taksit / Klarna mesajı */}
            {(props as any).installmentText && (
              <div
                style={{
                  padding: "12px 16px",
                  backgroundColor: "#fafafa",
                  border: "1px solid #efefef",
                  marginBottom: "24px",
                  fontSize: "13px",
                  color: "#1a1a1a",
                  lineHeight: "1.5",
                }}
                dangerouslySetInnerHTML={{ __html: (props as any).installmentText }}
              />
            )}

            {/* ── ACCORDION BÖLÜMLER ── */}

            {showSizeGuide && product.shortDescription && (
              <Accordion title="SIZE & FIT" defaultOpen>
                <div dangerouslySetInnerHTML={{ __html: product.shortDescription }} />
              </Accordion>
            )}

            {product.description && (
              <Accordion title="DESCRIPTION">
                <div dangerouslySetInnerHTML={{ __html: product.description }} />
              </Accordion>
            )}

            {showComposition && (
              <Accordion title="COMPOSITION & CARE">
                {product.attributes?.length > 0 ? (
                  product.attributes.map((attr: any, i: number) => (
                    <div key={i} style={{ marginBottom: "4px" }}>
                      {attr.name && <span style={{ fontWeight: 500 }}>{attr.name}: </span>}
                      <span>{attr.value}</span>
                    </div>
                  ))
                ) : (
                  <p style={{ color: "#999" }}>Bilgi girilmemiş.</p>
                )}
              </Accordion>
            )}

            <Accordion title="NEED HELP?">
              <p>Müşteri hizmetlerimizle iletişime geçebilirsiniz.</p>
            </Accordion>

            {/* ── TESLİMAT BİLGİLERİ ── */}
            {showDeliveryInfo && (
              <div style={{ borderTop: "1px solid #e5e5e5", marginTop: "4px", paddingTop: "24px" }}>

                <div style={{ display: "flex", alignItems: "flex-start", gap: "12px", marginBottom: "16px" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="1.5" style={{ flexShrink: 0, marginTop: "1px" }}>
                    <rect x="1" y="3" width="15" height="13" rx="1" />
                    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                    <circle cx="5.5" cy="18.5" r="2.5" />
                    <circle cx="18.5" cy="18.5" r="2.5" />
                  </svg>
                  {deliveryText ? (
                    <span style={{ fontSize: "12px", color: "#444", lineHeight: "1.5" }} dangerouslySetInnerHTML={{ __html: deliveryText }} />
                  ) : (
                    <span style={{ fontSize: "12px", color: "#444" }}>Express and free delivery within 1–2 business days</span>
                  )}
                </div>

                <div style={{ display: "flex", alignItems: "flex-start", gap: "12px", marginBottom: "16px" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="1.5" style={{ flexShrink: 0, marginTop: "1px" }}>
                    <polyline points="1 4 1 10 7 10" />
                    <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
                  </svg>
                  {returnText ? (
                    <span style={{ fontSize: "12px", color: "#444", lineHeight: "1.5" }} dangerouslySetInnerHTML={{ __html: returnText }} />
                  ) : (
                    <span style={{ fontSize: "12px", color: "#444" }}>Free returns within 14 days</span>
                  )}
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="1.5" style={{ flexShrink: 0 }}>
                    <rect x="1" y="4" width="22" height="16" rx="2" />
                    <line x1="1" y1="10" x2="23" y2="10" />
                  </svg>
                  <span style={{ fontSize: "12px", color: "#444" }}>Secure payment</span>
                </div>

                {/* Ödeme ikonları */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "5px", marginTop: "4px" }}>
                  {[
                    { label: "VISA", color: "#1a1f71" },
                    { label: "PP", color: "#009cde" },
                    { label: "MC", color: "#eb001b" },
                    { label: "CB", color: "#1a6fae" },
                    { label: "⌘Pay", color: "#1a1a1a" },
                    { label: "Klarna", color: "#f78c8c" },
                    { label: "AMEX", color: "#2e77bc" },
                    { label: "Alipay", color: "#1677ff" },
                  ].map((pm, i) => (
                    <div
                      key={i}
                      style={{
                        padding: "2px 5px",
                        height: "22px",
                        border: "1px solid #e5e5e5",
                        borderRadius: "2px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "7px",
                        fontWeight: 700,
                        color: pm.color,
                        backgroundColor: "#fff",
                        minWidth: "30px",
                        letterSpacing: "0.2px",
                      }}
                    >
                      {pm.label}
                    </div>
                  ))}
                </div>

              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default observer(ProductDetail);
