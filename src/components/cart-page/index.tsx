import { useStore, Image, Link } from "@ikas/storefront";
import { observer } from "mobx-react-lite";
import React, { useState } from "react";
import { CartPageProps } from "../__generated__/types";

const CartPage: React.FC<CartPageProps> = observer((props) => {
  const {
    title = "YOUR CART",
    continueShoppingText = "Continue Shopping",
    emptyCartMessage = "Your cart is empty",
    removeText = "Remove",
    subtotalLabel = "SUBTOTAL",
    estimatedTotalLabel = "ESTIMATED TOTAL",
    orderButtonText = "ORDER NOW",
    promoCodeLabel = "Add promo code",
    bgColor = "#FFFFFF",
    titleColor = "#1a1a1a",
    textColor = "#666666",
    orderButtonBgColor = "#1a1a1a",
    orderButtonTextColor = "#FFFFFF",
    showPromoCode = true,
    showColorInfo = true,
    showSizeSelector = true,
    showDeliveryIcons = true,
  } = props;

  const store = useStore();
  const cartStore = store.cartStore;
  const cartItems = cartStore.cart?.items || [];
  const isEmpty = cartItems.length === 0;
  const [promoOpen, setPromoOpen] = useState(false);

  const handleRemoveItem = async (item: any) => {
    try {
      await cartStore.removeItem(item);
    } catch (e) {
      console.error("Remove item error:", e);
    }
  };

  const handleUpdateQuantity = async (item: any, newQuantity: number) => {
    try {
      await cartStore.changeItemQuantity(item, newQuantity);
    } catch (e) {
      console.error("Update quantity error:", e);
    }
  };

  if (isEmpty) {
    return (
      <div style={{ backgroundColor: bgColor, maxWidth: "1200px", margin: "0 auto", padding: "80px 20px", textAlign: "center" }}>
        <h1 style={{ fontSize: "20px", fontWeight: 600, letterSpacing: "1px", color: titleColor, marginBottom: "24px" }}>
          {title}
        </h1>
        <p style={{ fontSize: "14px", color: textColor, marginBottom: "32px" }}>
          {emptyCartMessage}
        </p>
        <Link href="/">
          <a
            style={{
              display: "inline-block",
              fontSize: "13px",
              fontWeight: 500,
              letterSpacing: "1.5px",
              textTransform: "uppercase",
              color: orderButtonTextColor,
              backgroundColor: orderButtonBgColor,
              padding: "14px 40px",
              textDecoration: "none",
            }}
          >
            {continueShoppingText}
          </a>
        </Link>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: bgColor }}>
      <div style={{ maxWidth: "1440px", margin: "0 auto", padding: "48px 40px 100px", display: "flex", gap: "80px", alignItems: "flex-start" }}>

        {/* ═══════════════════════════════════════════ */}
        {/* SOL KOLON - ÜRÜN LİSTESİ */}
        {/* ═══════════════════════════════════════════ */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {/* Başlık + Continue Shopping */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "40px" }}>
            <h1 style={{ fontSize: "24px", fontWeight: 700, letterSpacing: "0.5px", color: titleColor, margin: 0, textTransform: "uppercase" }}>
              {title}
            </h1>
            <Link href="/">
              <a style={{ fontSize: "13px", color: "#555555", textDecoration: "underline", fontWeight: 400 }}>
                {continueShoppingText}
              </a>
            </Link>
          </div>

          {/* Ürün Listesi */}
          <div>
            {cartItems.map((item: any, index: number) => {
              const variant = item.variant;
              const mainImage = variant?.mainImage || null;
              const productName = variant?.name || "";
              const price = item?.formattedFinalPrice || item?.formattedFinalPriceWithQuantity || "";

              // Color
              const colorVariant = variant?.variantValues?.find(
                (v: any) =>
                  v.variantTypeName?.toLowerCase().includes("color") ||
                  v.variantTypeName?.toLowerCase().includes("renk") ||
                  v.type === "COLOR"
              );
              const colorName = colorVariant?.variantValueName || colorVariant?.name || "";

              // Size
              const sizeVariant = variant?.variantValues?.find(
                (v: any) =>
                  v.variantTypeName?.toLowerCase().includes("size") ||
                  v.variantTypeName?.toLowerCase().includes("beden") ||
                  v.type === "SIZE"
              );
              const currentSize = sizeVariant?.variantValueName || sizeVariant?.name || "";

              const quantity = item.quantity || 1;

              return (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    gap: "28px",
                    padding: "28px 0",
                    borderBottom: "1px solid #E8E8E8",
                  }}
                >
                  {/* Ürün Resmi — ~120x150px, açık gri arka plan */}
                  <div
                    style={{
                      width: "120px",
                      height: "150px",
                      backgroundColor: "#F0F0F0",
                      flexShrink: 0,
                      overflow: "hidden",
                    }}
                  >
                    {mainImage ? (
                      <Image
                        image={mainImage}
                        alt={productName}
                        width={120}
                        height={150}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    ) : null}
                  </div>

                  {/* Ürün Bilgileri */}
                  <div style={{ flex: 1, display: "flex", flexDirection: "column", paddingTop: "4px" }}>
                    {/* Satır 1: İsim (sol) + Remove (sağ) */}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "6px" }}>
                      <Link href={variant?.href || "#"}>
                        <a style={{ fontSize: "15px", fontWeight: 500, color: titleColor, textDecoration: "none", lineHeight: "1.4", flex: 1, paddingRight: "20px" }}>
                          {productName}
                        </a>
                      </Link>
                      <button
                        onClick={() => handleRemoveItem(item)}
                        style={{
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          padding: 0,
                          fontSize: "13px",
                          color: "#888888",
                          textDecoration: "underline",
                          flexShrink: 0,
                          letterSpacing: "0.2px",
                        }}
                      >
                        {removeText}
                      </button>
                    </div>

                    {/* Color */}
                    {showColorInfo && colorName && (
                      <p style={{ fontSize: "13px", color: textColor, margin: "0 0 0 0", fontWeight: 400 }}>
                        Color: {colorName}
                      </p>
                    )}

                    {/* Spacer — fiyat ve size/amount alta yaslanacak */}
                    <div style={{ flex: 1, minHeight: "40px" }} />

                    {/* Size + Amount + Price — hepsi aynı satırda, alt kısım */}
                    <div style={{ display: "flex", alignItems: "center" }}>
                      {/* Size */}
                      {showSizeSelector && currentSize && (
                        <div style={{ display: "flex", alignItems: "center", marginRight: "32px" }}>
                          <span style={{ fontSize: "14px", color: titleColor }}>Size:&nbsp;</span>
                          <select
                            value={currentSize}
                            disabled
                            style={{
                              fontSize: "14px",
                              color: titleColor,
                              border: "none",
                              backgroundColor: "transparent",
                              cursor: "not-allowed",
                              padding: 0,
                              appearance: "auto",
                              fontFamily: "inherit",
                            }}
                          >
                            <option value={currentSize}>{currentSize}</option>
                          </select>
                        </div>
                      )}

                      {/* Amount */}
                      <div style={{ display: "flex", alignItems: "center" }}>
                        <span style={{ fontSize: "14px", color: titleColor }}>Amount:&nbsp;</span>
                        <select
                          value={quantity}
                          onChange={(e) => handleUpdateQuantity(item, parseInt(e.target.value))}
                          style={{
                            fontSize: "14px",
                            color: titleColor,
                            border: "none",
                            backgroundColor: "transparent",
                            cursor: "pointer",
                            padding: 0,
                            appearance: "auto",
                            fontFamily: "inherit",
                          }}
                        >
                          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                            <option key={num} value={num}>{num}</option>
                          ))}
                        </select>
                      </div>

                      {/* Fiyat — tam sağa yasla */}
                      <span style={{ fontSize: "15px", color: titleColor, fontWeight: 400, marginLeft: "auto" }}>
                        {price}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ═══════════════════════════════════════════ */}
        {/* SAĞ KOLON - ORDER SUMMARY (sticky) */}
        {/* ═══════════════════════════════════════════ */}
        <div
          style={{
            width: "480px",
            flexShrink: 0,
            position: "sticky",
            top: "48px",
          }}
        >
          {/* Subtotal */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "0 0 20px 0",
              borderBottom: "1px solid #E5E5E5",
            }}
          >
            <span style={{ fontSize: "14px", fontWeight: 600, letterSpacing: "1.5px", color: titleColor, textTransform: "uppercase" }}>
              {subtotalLabel}
            </span>
            <span style={{ fontSize: "15px", fontWeight: 400, color: titleColor }}>
              {cartStore.cart?.formattedTotalFinalPrice || ""}
            </span>
          </div>

          {/* Promo Code */}
          {showPromoCode && (
            <div style={{ borderBottom: "1px solid #E5E5E5" }}>
              <button
                onClick={() => setPromoOpen(!promoOpen)}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  width: "100%",
                  padding: "16px 0",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "13px",
                  color: titleColor,
                }}
              >
                <span>{promoCodeLabel}</span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  style={{
                    transform: promoOpen ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.2s ease",
                  }}
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              {promoOpen && (
                <div style={{ paddingBottom: "16px", display: "flex", gap: "8px" }}>
                  <input
                    type="text"
                    placeholder="Enter code"
                    style={{
                      flex: 1,
                      padding: "10px 12px",
                      border: "1px solid #E0E0E0",
                      fontSize: "13px",
                      outline: "none",
                    }}
                  />
                  <button
                    style={{
                      padding: "10px 20px",
                      backgroundColor: orderButtonBgColor,
                      color: orderButtonTextColor,
                      border: "none",
                      fontSize: "12px",
                      fontWeight: 500,
                      letterSpacing: "1px",
                      cursor: "pointer",
                    }}
                  >
                    APPLY
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Estimated Total */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "20px 0",
              borderBottom: "1px solid #E5E5E5",
            }}
          >
            <span style={{ fontSize: "15px", fontWeight: 700, letterSpacing: "1px", color: titleColor, textTransform: "uppercase" }}>
              {estimatedTotalLabel}
            </span>
            <span style={{ fontSize: "16px", fontWeight: 700, color: titleColor }}>
              {cartStore.cart?.formattedTotalFinalPrice || ""}
            </span>
          </div>

          {/* ORDER NOW Button — IKAS checkout URL kullanılıyor */}
          <a
            href={cartStore.checkoutUrl || "#"}
            style={{
              display: "block",
              width: "100%",
              boxSizing: "border-box",
              fontSize: "13px",
              fontWeight: 600,
              letterSpacing: "2.5px",
              textTransform: "uppercase",
              color: orderButtonTextColor,
              backgroundColor: orderButtonBgColor,
              padding: "20px",
              textDecoration: "none",
              textAlign: "center",
              marginTop: "20px",
            }}
          >
            {orderButtonText}
          </a>

          {/* Teslimat İkonları — Kenzo: ikon üstte, metin altta, 2 sütun grid */}
          {showDeliveryIcons && (
            <div style={{ marginTop: "36px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px 16px" }}>
              {/* Express delivery */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "10px" }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={titleColor} strokeWidth="1.5">
                  <rect x="1" y="3" width="15" height="13" rx="1" />
                  <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                  <circle cx="5.5" cy="18.5" r="2.5" />
                  <circle cx="18.5" cy="18.5" r="2.5" />
                </svg>
                <p style={{ fontSize: "11px", color: titleColor, margin: 0, lineHeight: "1.5" }}>
                  Express and free delivery within 1-2 business days
                </p>
              </div>

              {/* Free returns */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "10px" }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={titleColor} strokeWidth="1.5">
                  <polyline points="1 4 1 10 7 10" />
                  <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
                </svg>
                <p style={{ fontSize: "11px", color: titleColor, margin: 0, lineHeight: "1.5" }}>
                  Free returns within 14 days
                </p>
              </div>

              {/* Secure payment */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "10px" }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={titleColor} strokeWidth="1.5">
                  <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                  <line x1="1" y1="10" x2="23" y2="10" />
                </svg>
                <p style={{ fontSize: "11px", color: titleColor, margin: 0, lineHeight: "1.5" }}>
                  Secure payment
                </p>
              </div>

              {/* Client Service */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "10px" }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={titleColor} strokeWidth="1.5">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.19 11.9 19.79 19.79 0 0 1 1.12 3.27 2 2 0 0 1 3.11 1h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <p style={{ fontSize: "11px", color: titleColor, margin: 0, lineHeight: "1.5" }}>
                  Client Service: Monday to Friday 9.30am - 5.30pm (Paris time)
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 1024px) {
          div[style*="gap: 80px"] {
            flex-direction: column !important;
            gap: 48px !important;
          }
          div[style*="width: 480px"] {
            width: 100% !important;
            position: static !important;
          }
        }
        @media (max-width: 640px) {
          div[style*="padding: 48px 40px"] {
            padding: 32px 20px 80px !important;
          }
        }
      `}</style>
    </div>
  );
});

export default CartPage;
