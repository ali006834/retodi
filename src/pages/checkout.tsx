import { CheckoutPage } from "@ikas/storefront";
import { CheckoutPage as CheckoutPageNext } from "@ikas/storefront-next";
import { useState, useEffect } from "react";
import AccountDrawer from "src/components/account-drawer";
import Header from "src/components/header";
import Footer from "src/components/footer";

const PageComponent = CheckoutPage.default;

const CheckoutPageWrapper = (props: any) => {
  const [isAccountDrawerOpen, setIsAccountDrawerOpen] = useState(false);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const loginLink = target.closest('a[href*="/account/login"]') as HTMLAnchorElement | null;
      if (loginLink) {
        e.preventDefault();
        setIsAccountDrawerOpen(true);
      }
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return (
    <>
      <Header
        logo={undefined}
        menuItems={[]}
        showSearch={true}
        showAccount={true}
        showWishlist={true}
        showCart={true}
      />
      <PageComponent {...props} />
      <Footer
        logo={undefined}
        columns={[]}
        copyrightText="© 2024 All rights reserved"
        showSocialMedia={true}
      />
      <AccountDrawer
        isOpen={isAccountDrawerOpen}
        onClose={() => setIsAccountDrawerOpen(false)}
      />
    </>
  );
};

export default CheckoutPageWrapper;
export const getStaticProps = CheckoutPageNext.getStaticProps;
