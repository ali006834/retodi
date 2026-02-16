import { useState } from "react";
import { IkasProduct, useStore } from "@ikas/storefront";
import UIStore from "src/store/ui-store";
import { GraphQLError } from "graphql";
import { IkasCartOperationResult } from "@ikas/storefront/build/store/cart";

export function useAddToCart() {
  const store = useStore(); // ✅ Hook seviyesinde çağrıldı (React Hook Rules)
  const [loading, setLoading] = useState(false);

  /**
   * @param product IkasProduct
   * @param quantity number
   * @param onExceedStock? () => void
   */
  const addToCart = async (
    product: IkasProduct,
    quantity: number,
    onExceedStock?: () => void
  ) => {
    console.log("🛒 [useAddToCart] Sepete ekleme başladı");
    console.log("🛒 [Product]", product.name);
    console.log("🛒 [Quantity]", quantity);
    console.log("🛒 [Selected Variant]", product.selectedVariant);

    const uiStore = UIStore.getInstance();

    // ✅ İKAS'a uygun stok kontrolü
    const variant = product.selectedVariant;
    if (!variant) {
      console.error("❌ [Variant] Seçili variant yok!");
      return;
    }

    console.log("🛒 [Variant ID]", variant.id);

    const stock = variant.stock ?? 0;
    console.log("🛒 [Stok] Mevcut:", stock);

    // ✅ İKAS'ta sepetteki mevcut item'ı bul
    const existingItem = store.cartStore.cart?.items?.find(
      (item) => item.variant?.id === variant.id
    );
    const currentQuantity = existingItem ? existingItem.quantity : 0;
    console.log("🛒 [Stok] Sepetteki:", currentQuantity);

    if (currentQuantity + quantity > stock) {
      console.log("❌ [Stok] Yetersiz stok!");
      if (onExceedStock) onExceedStock();
      return;
    }

    let result: IkasCartOperationResult;

    setLoading(true);
    console.log("⏳ [API] İKAS'a ekleniyor...");

    try {
      if (existingItem) {
        console.log("🔄 [API] Miktar güncelleniyor...");
        console.log("🔄 [API] Item:", existingItem);
        console.log("🔄 [API] Yeni miktar:", currentQuantity + quantity);

        // ✅ İKAS'a uygun: changeItemQuantity(item, newQuantity) - OBJE gönderin!
        result = await store.cartStore.changeItemQuantity(
          existingItem,  // ✅ Item objesini gönderin!
          currentQuantity + quantity
        );
      } else {
        console.log("➕ [API] Yeni ürün ekleniyor...");
        console.log("➕ [API] Variant:", variant);
        console.log("➕ [API] Product:", product);
        console.log("➕ [API] Quantity:", quantity);

        // ✅ İKAS'a uygun: addItem(variant, product, quantity) - DOĞRU SIRA!
        result = await store.cartStore.addItem(variant, product, quantity);
      }
      console.log("✅ [API] İKAS yanıtı alındı:", result);
    } catch (error) {
      console.error("❌ [API] Hata:", error);
      setLoading(false);
      return;
    }

    setLoading(false);

    // Hata kontrolü
    if (result.response?.graphQLErrors) {
      console.log("⚠️ [API] GraphQL hatası:", result.response.graphQLErrors);
      maxQuantityPerCartHandler({
        productName: product.name,
        errors: result.response?.graphQLErrors,
      });
      return;
    }

    // Başarı kontrolü
    if (!result.success) {
      console.error("❌ [API] İşlem başarısız:", result);
      console.error("❌ [API] Validation Error:", result.validationError);

      // Detaylı hata bilgisi
      if (result.validationError === 'INVALID_PRODUCT_OPTION_VALUES') {
        console.error("⚠️ [API] Product Options hatası!");
        console.error("⚠️ [Product] Product Option Set:", product.productOptionSet);
        console.error("⚠️ [Variant] Variant:", variant);
      }

      return;
    }

    console.log("✅ [API] Ürün başarıyla eklendi!");
    console.log("🛒 [Cart] Mevcut cart:", store.cartStore.cart);
    console.log("🛒 [Cart] Item count:", store.cartStore.cart?.itemCount);

    // ✅ İKAS'ta MobX otomatik güncelliyor, ekstra beklemeye gerek yok
    // Ama güvenli olması için kısa bir bekleme
    await new Promise((resolve) => setTimeout(resolve, 100));

    console.log("🛒 [Cart] Final cart:", store.cartStore.cart);
    console.log("🛒 [Cart] Final item count:", store.cartStore.cart?.itemCount);

    // Cart drawer'ı aç
    console.log("🚀 [Modal] Cart drawer açılıyor...");
    uiStore.openCartModal();
    console.log("✅ [Modal] openCartModal() çağrıldı");
  };

  return {
    loading,
    addToCart,
  };
}

type MaxQuantityPerCartHandlerProps = {
  productName: string;
  errors?: readonly GraphQLError[];
};

export const maxQuantityPerCartHandler = ({
  productName,
  errors,
}: MaxQuantityPerCartHandlerProps) => {
  if (!errors?.length) return;
  const uiStore = UIStore.getInstance();
  const isMaxQuantityPerCartError = errors?.findIndex(
    (error) => error.extensions.code === "MAX_QUANTITY_PER_CART_LIMIT_REACHED"
  );

  if (isMaxQuantityPerCartError !== -1) {
    uiStore.maxQuantityPerCartProductErrorModal = {
      visible: true,
      productName,
    };
  }
};
