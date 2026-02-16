import { makeAutoObservable } from "mobx";

export default class UIStore {
  cartDrawerVisible = false;
  maxQuantityPerCartProductErrorModal: {
    visible: boolean;
    productName: string;
  } | null = null;

  private static instance: UIStore;

  private constructor() {
    makeAutoObservable(this);
  }

  static getInstance(): UIStore {
    if (!UIStore.instance) {
      UIStore.instance = new UIStore();
    }
    return UIStore.instance;
  }

  openCartModal() {
    console.log("🎯 [UIStore] openCartModal() çağrıldı");
    console.log("🎯 [UIStore] CustomEvent gönderiliyor: openCartDrawer");
    // Cart drawer'ı aç (window event gönder)
    window.dispatchEvent(new CustomEvent("openCartDrawer"));
    console.log("✅ [UIStore] Event gönderildi");
  }

  closeCartModal() {
    this.cartDrawerVisible = false;
  }
}
