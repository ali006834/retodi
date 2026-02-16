import { useStore, Image, Link } from "@ikas/storefront";
import { observer } from "mobx-react-lite";
import React, { useEffect } from "react";

export interface CartDrawerProps {
  // BAŞLIK VE METİNLER
  drawerTitle?: string;
  emptyMessage?: string;
  continueShoppingText?: string;
  continueShoppingUrl?: string;
  checkoutButtonText?: string;
  subtotalLabel?: string;
  shippingLabel?: string;
  shippingValue?: string;
  removeText?: string;

  // DRAWER AYARLARI
  isOpen: boolean;
  onClose: () => void;
  drawerWidth?: string;
  overlayColor?: string;

  // RENK VE STİL
  backgroundColor?: string;
  titleColor?: string;
  titleFontSize?: string;
  titleFontWeight?: number;
  textColor?: string;
  priceColor?: string;
  buttonBgColor?: string;
  buttonTextColor?: string;
  removeColor?: string;

  // ÜRÜN KARTI
  productImageWidth?: number;
  productImageHeight?: number;
  showColorInfo?: boolean;
  showSizeSelector?: boolean;
  showAmountSelector?: boolean;
  showRemoveButton?: boolean;

  // GÖRÜNÜRLÜK
  showSubtotal?: boolean;
  showShipping?: boolean;
}

const CartDrawer: React.FC<CartDrawerProps> = observer((props) => {
  const {
    // Metinler
    drawerTitle = "YOUR CART",
    emptyMessage = "Your cart is empty",
    continueShoppingText = "CONTINUE SHOPPING",
    continueShoppingUrl = "/",
    checkoutButtonText = "CHECKOUT",
    subtotalLabel = "SUBTOTAL",
    shippingLabel = "Shipping",
    shippingValue = "Offered",
    removeText = "Remove",

    // Drawer
    isOpen,
    onClose,
    drawerWidth = "480px",
    overlayColor = "rgba(0, 0, 0, 0.5)",

    // Renkler
    backgroundColor = "#FFFFFF",
    titleColor = "#000000",
    titleFontSize = "16px",
    titleFontWeight = 600,
    textColor = "#666666",
    priceColor = "#000000",
    buttonBgColor = "#000000",
    buttonTextColor = "#FFFFFF",
    // removeColor artık kullanılmıyor - Remove butonu border stiline geçti

    // Ürün kartı
    productImageWidth = 100,
    productImageHeight = 133,
    showColorInfo = true,
    showSizeSelector = true,
    showAmountSelector = true,
    showRemoveButton = true,

    // Görünürlük
    showSubtotal = true,
    showShipping = true,
  } = props;

  const store = useStore();
  const cartStore = store.cartStore;

  // ESC tuşu ile kapat
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  // Body scroll'u kapat/aç
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // ✅ IKAS-compatible: cartStore.cart?.items
  const cartItems = cartStore.cart?.items || [];
  const isEmpty = cartItems.length === 0;

  // Debug: Cart state'ini logla
  React.useEffect(() => {
    if (isOpen) {
      console.log("🛒 CartDrawer açıldı!");
      console.log("🛒 cartItems:", cartItems);
      if (cartItems.length > 0) {
        const firstItem = cartItems[0] as any;
        console.log("🛒 İlk item:", firstItem);
        console.log("🛒 variant:", firstItem.variant);
        console.log("🛒 variant.name:", firstItem.variant?.name);
        console.log("🛒 variant.mainImage:", firstItem.variant?.mainImage);
        console.log("🛒 item.formattedFinalPrice:", firstItem.formattedFinalPrice);
        console.log("🛒 variant.variantValues:", firstItem.variant?.variantValues);
      }
    }
  }, [isOpen, cartItems]);

  const handleRemoveItem = async (item: any) => {
    try {
      await cartStore.removeItem(item);
    } catch (e) {
      console.error("Remove item error:", e);
    }
  };

  const handleUpdateQuantity = async (item: any, newQuantity: number) => {
    try {
      // ✅ IKAS-compatible: changeItemQuantity instead of updateItem
      await cartStore.changeItemQuantity(item, newQuantity);
    } catch (e) {
      console.error("Update quantity error:", e);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: overlayColor,
          zIndex: 9998,
          animation: "fadeIn 0.3s ease",
        }}
      />

      {/* Drawer */}
      <div
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          bottom: 0,
          width: drawerWidth,
          maxWidth: "100%",
          backgroundColor,
          zIndex: 9999,
          display: "flex",
          flexDirection: "column",
          boxShadow: "-2px 0 8px rgba(0,0,0,0.1)",
          animation: "slideInRight 0.3s ease",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "20px 24px",
            borderBottom: "1px solid #E5E5E5",
          }}
        >
          <h2
            style={{
              fontSize: titleFontSize,
              fontWeight: titleFontWeight,
              color: titleColor,
              letterSpacing: "1px",
              margin: 0,
            }}
          >
            {drawerTitle}
          </h2>
          <button
            onClick={onClose}
            aria-label="Close cart"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "4px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflow: "auto" }}>
          {isEmpty ? (
            /* Boş Sepet */
            <div style={{ padding: "80px 24px", textAlign: "center" }}>
              <p style={{ fontSize: "14px", color: textColor, marginBottom: "24px" }}>
                {emptyMessage}
              </p>
              <Link href={continueShoppingUrl}>
                <a
                  onClick={onClose}
                  style={{
                    display: "inline-block",
                    fontSize: "13px",
                    fontWeight: 500,
                    letterSpacing: "1.5px",
                    textTransform: "uppercase",
                    color: buttonTextColor,
                    backgroundColor: buttonBgColor,
                    padding: "14px 32px",
                    textDecoration: "none",
                    border: `1px solid ${buttonBgColor}`,
                  }}
                >
                  {continueShoppingText}
                </a>
              </Link>
            </div>
          ) : (
            /* Ürün Listesi */
            <div style={{ padding: "16px 0" }}>
              {cartItems.map((item: any, index: number) => {
                const variant = item.variant;

                // IKAS: mainImage objesinin kendisi image objesidir (src, thumbnailSrc, getSrc var)
                const mainImage = variant?.mainImage || null;

                // Ürün adı variant üzerinde
                const productName = variant?.name || "";

                // Fiyat item üzerinde (formattedFinalPrice getter)
                const price = item?.formattedFinalPrice || item?.formattedFinalPriceWithQuantity || "";

                // Color bilgisi - variantValues içinde "Renk" veya "Color"
                const colorVariant =
                  variant?.variantValues?.find(
                    (v: any) =>
                      v.variantTypeName?.toLowerCase().includes("color") ||
                      v.variantTypeName?.toLowerCase().includes("renk") ||
                      v.type === "COLOR"
                  );
                const colorName = colorVariant?.variantValueName || colorVariant?.name || "";

                // Size bilgisi - variantValues içinde "Beden" veya "Size"
                const sizeVariant =
                  variant?.variantValues?.find(
                    (v: any) =>
                      v.variantTypeName?.toLowerCase().includes("size") ||
                      v.variantTypeName?.toLowerCase().includes("beden") ||
                      v.type === "SIZE"
                  );
                const currentSize = sizeVariant?.variantValueName || sizeVariant?.name || "";

                // Quantity
                const quantity = item.quantity || 1;

                return (
                  <div
                    key={index}
                    style={{
                      display: "flex",
                      gap: "16px",
                      padding: "16px 24px",
                      borderBottom: index < cartItems.length - 1 ? "1px solid #F0F0F0" : "none",
                    }}
                  >
                    {/* Ürün Resmi */}
                    <div
                      style={{
                        width: `${productImageWidth}px`,
                        height: `${productImageHeight}px`,
                        backgroundColor: "#F5F5F5",
                        flexShrink: 0,
                        overflow: "hidden",
                      }}
                    >
                      {mainImage ? (
                        <Image
                          image={mainImage}
                          alt={productName}
                          width={productImageWidth}
                          height={productImageHeight}
                          style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                      ) : null}
                    </div>

                    {/* Ürün Bilgileri */}
                    <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
                      {/* Satır 1: Ürün Adı + Remove (sağ üst) */}
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "6px" }}>
                        <Link href={variant?.href || "#"}>
                          <a
                            style={{
                              fontSize: "13px",
                              fontWeight: 500,
                              color: titleColor,
                              textDecoration: "none",
                              lineHeight: "1.4",
                              flex: 1,
                              paddingRight: "8px",
                            }}
                          >
                            {productName}
                          </a>
                        </Link>

                        {/* Remove Button - sağ üstte */}
                        {showRemoveButton && (
                          <button
                            onClick={() => handleRemoveItem(item)}
                            style={{
                              background: "none",
                              border: "1px solid #ccc",
                              cursor: "pointer",
                              padding: "2px 8px",
                              fontSize: "11px",
                              color: titleColor,
                              flexShrink: 0,
                            }}
                          >
                            {removeText}
                          </button>
                        )}
                      </div>

                      {/* Satır 2: Color bilgisi */}
                      {showColorInfo && colorName && (
                        <p style={{ fontSize: "12px", color: textColor, margin: "0 0 8px 0" }}>
                          Color: {colorName}
                        </p>
                      )}

                      {/* Satır 3: Size + Amount + Fiyat (yan yana) */}
                      <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap", marginTop: "auto" }}>
                        {/* Size Selector */}
                        {showSizeSelector && currentSize && (
                          <div style={{ display: "flex", alignItems: "center" }}>
                            <label style={{ fontSize: "11px", color: textColor, marginRight: "4px" }}>
                              Size:
                            </label>
                            <select
                              value={currentSize}
                              disabled
                              style={{
                                fontSize: "12px",
                                padding: "4px 20px 4px 6px",
                                border: "1px solid #E0E0E0",
                                backgroundColor: "#FFFFFF",
                                cursor: "not-allowed",
                                appearance: "auto",
                              }}
                            >
                              <option value={currentSize}>{currentSize}</option>
                            </select>
                          </div>
                        )}

                        {/* Amount Selector */}
                        {showAmountSelector && (
                          <div style={{ display: "flex", alignItems: "center" }}>
                            <label style={{ fontSize: "11px", color: textColor, marginRight: "4px" }}>
                              Amount:
                            </label>
                            <select
                              value={quantity}
                              onChange={(e) => handleUpdateQuantity(item, parseInt(e.target.value))}
                              style={{
                                fontSize: "12px",
                                padding: "4px 20px 4px 6px",
                                border: "1px solid #E0E0E0",
                                backgroundColor: "#FFFFFF",
                                cursor: "pointer",
                                appearance: "auto",
                              }}
                            >
                              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                                <option key={num} value={num}>
                                  {num}
                                </option>
                              ))}
                            </select>
                          </div>
                        )}

                        {/* Fiyat - satırın sağına */}
                        <span style={{ fontSize: "13px", color: priceColor, fontWeight: 400, marginLeft: "auto" }}>
                          {price}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer (Sadece sepet doluysa) */}
        {!isEmpty && (
          <div style={{ borderTop: "1px solid #E5E5E5", padding: "20px 24px" }}>
            {/* Subtotal */}
            {showSubtotal && (
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
                <span style={{ fontSize: "13px", fontWeight: 600, color: titleColor }}>
                  {subtotalLabel}
                </span>
                <span style={{ fontSize: "14px", color: priceColor }}>
                  {cartStore.cart?.formattedTotalFinalPrice || ""}
                </span>
              </div>
            )}

            {/* Shipping */}
            {showShipping && (
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
                <span style={{ fontSize: "13px", color: textColor }}>
                  {shippingLabel}
                </span>
                <span style={{ fontSize: "13px", color: textColor }}>
                  {shippingValue}
                </span>
              </div>
            )}

            {/* Checkout Button — IKAS checkout URL'sine yönlendir */}
            <a
              href={store.cartStore.checkoutUrl || "/cart"}
              style={{
                display: "block",
                width: "100%",
                fontSize: "13px",
                fontWeight: 500,
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                color: buttonTextColor,
                backgroundColor: buttonBgColor,
                padding: "16px",
                textDecoration: "none",
                textAlign: "center",
                border: "none",
              }}
            >
              {checkoutButtonText}
            </a>
          </div>
        )}
      </div>

      {/* Animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </>
  );
});

export default CartDrawer;
