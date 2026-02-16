import React from "react";
import { IkasThemeJsonPageType, useStore } from "@ikas/storefront";
import { observer } from "mobx-react-lite";

import LoginComponent from "./login";
import RegisterComponent from "./register";
import ForgotPasswordComponent from "./forgot-password";
import FavoriteProductsComponent from "./favorite-products";

// ─── Account Router ────────────────────────────────────────────────────────────
// IkasThemeJsonPageType'a göre doğru bileşeni render eder.
// IKAS panelinden login/register/forgot-password/favorite-products sayfalarına
// eklenerek her birinde ilgili UI'ı gösterir.
const AccountRouter: React.FC = observer(() => {
  const store = useStore();
  const pageType = store.currentPageType;

  if (pageType === IkasThemeJsonPageType.LOGIN) {
    return <LoginComponent />;
  }

  if (pageType === IkasThemeJsonPageType.REGISTER) {
    return <RegisterComponent />;
  }

  if (pageType === IkasThemeJsonPageType.FORGOT_PASSWORD) {
    return <ForgotPasswordComponent />;
  }

  if (pageType === IkasThemeJsonPageType.FAVORITE_PRODUCTS) {
    return <FavoriteProductsComponent />;
  }

  // Diğer account sayfaları için null döner (IKAS kendi default UI'ını render eder)
  return null;
});

export default AccountRouter;
