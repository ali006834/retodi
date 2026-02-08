import { observer } from "mobx-react-lite";
import { toJS } from "mobx";
import { HeaderProps } from "../__generated__/types";
import { Image, Link, useStore } from "@ikas/storefront";
import React, { useState, useRef } from "react";

const Header: React.FC<HeaderProps> = (props) => {
  // KURAL 9 & 10: ÖNCE PROPS'U KONSOLA YAZDIRIYORUZ
  console.log("=== HEADER PROPS ===", toJS(props));

  // IKAS Store - cart count ve customer auth durumu
  const store = useStore();
  const cartCount = store.cartStore.cart?.itemQuantity || 0;
  const isLoggedIn = !!store.customerStore.customer;

  const [promoClosed, setPromoClosed] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpandedIndex, setMobileExpandedIndex] = useState<number | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Props'lardan değerleri al (IKAS'tan gelecek)
  // NOT: null gelebilir, || ile fallback veriyoruz
  const logo = props.logo;
  const logoAlt = props.logoAlt || "Store Logo";
  const logoWidth = props.logoWidth;
  const logoHeight = props.logoHeight;
  // logoLink: IKAS'tan gelen IkasNavigationLink prop'u
  const logoHref = props.logoLink?.href || "/";

  const showPromoBanner = props.showPromoBanner && !promoClosed;
  const promoBannerText = props.promoBannerText;
  const promoBgColor = props.promoBgColor || "#000000";
  const promoTextColor = props.promoTextColor || "#FFFFFF";
  const promoHeight = props.promoHeight;
  const showPromoArrows = props.showPromoArrows;
  const showPromoClose = props.showPromoClose;

  const menuItems = props.menuItems || [];
  const menuTextColor = props.menuTextColor || "#1A1A1A";
  const menuHoverColor = props.menuHoverColor || "#E60000";
  const menuFontSize = props.menuFontSize;
  const menuSpacing = props.menuSpacing;
  const menuUppercase = props.menuUppercase;

  // Mega menu props
  const enableMegaMenu = props.enableMegaMenu;
  const megaMenuBgColor = props.megaMenuBgColor || "#FFFFFF";
  const megaMenuBorderColor = props.megaMenuBorderColor || "#E5E5E5";
  const megaMenuPadding = props.megaMenuPadding;

  const showSearch = props.showSearch;
  const showWishlist = props.showWishlist;
  const showAccount = props.showAccount;
  const showCart = props.showCart;
  const searchPlaceholder = props.searchPlaceholder || "SEARCH";
  const iconSize = props.iconSize;
  const iconColor = props.iconColor || "#1A1A1A";
  const iconSpacing = props.iconSpacing;

  const stickyHeader = props.stickyHeader;
  const headerBgColor = props.headerBgColor || "#FFFFFF";
  const headerBorderColor = props.headerBorderColor || "#E5E5E5";
  const headerHeight = props.headerHeight;
  const headerShadow = props.headerShadow;
  const maxWidth = props.maxWidth;
  const horizontalPadding = props.horizontalPadding;

  // Mobile props
  const showMobileMenu = props.showMobileMenu;
  const mobileMenuBgColor = props.mobileMenuBgColor || "#FFFFFF";

  // IKAS'tan gelen account link - login durumuna göre
  const accountHref = isLoggedIn ? "/account" : "/account/login";

  // Icon boyutu
  const iconSizePx = iconSize?.value ? `${iconSize.value}px` : "22px";

  // Mega menu hover handlers (timeout ile mouse geçişinde kapanmıyor)
  const handleNavEnter = (index: number) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setHoveredIndex(index);
  };

  const handleNavLeave = () => {
    timeoutRef.current = setTimeout(() => setHoveredIndex(null), 150);
  };

  const handleMegaMenuEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };

  const handleMegaMenuLeave = () => {
    timeoutRef.current = setTimeout(() => setHoveredIndex(null), 150);
  };

  // Aktif mega menu var mı?
  const activeMegaMenu =
    enableMegaMenu &&
    hoveredIndex !== null &&
    menuItems[hoveredIndex]?.subLinks?.length > 0
      ? hoveredIndex
      : null;

  return (
    <header
      className={`w-full relative ${stickyHeader ? "sticky top-0 z-50" : ""}`}
      style={{
        backgroundColor: headerBgColor,
        borderBottom: `1px solid ${headerBorderColor}`,
        boxShadow: headerShadow ? "0 2px 4px rgba(0,0,0,0.1)" : "none",
      }}
    >
      {/* ==================== PROMO BANNER ==================== */}
      {showPromoBanner && promoBannerText && (
        <div
          className="flex items-center justify-center"
          style={{
            backgroundColor: promoBgColor,
            color: promoTextColor,
            height: promoHeight?.value ? `${promoHeight.value}px` : "40px",
            fontSize: "13px",
            fontWeight: 400,
            position: "relative",
          }}
        >
          <div className="flex items-center gap-4">
            {showPromoArrows && (
              <button
                className="hover:opacity-75 transition-opacity"
                aria-label="Previous"
              >
                <svg width="12" height="12" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            )}
            <span
              className="text-center"
              dangerouslySetInnerHTML={{ __html: promoBannerText }}
            />
            {showPromoArrows && (
              <button
                className="hover:opacity-75 transition-opacity"
                aria-label="Next"
              >
                <svg width="12" height="12" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            )}
          </div>
          {showPromoClose && (
            <button
              className="absolute right-4 hover:opacity-75 transition-opacity"
              aria-label="Close"
              onClick={() => setPromoClosed(true)}
            >
              <svg width="14" height="14" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          )}
        </div>
      )}

      {/* ==================== MAIN HEADER ==================== */}
      <div
        className="flex items-center"
        style={{
          height: headerHeight?.value ? `${headerHeight.value}px` : "80px",
          maxWidth: maxWidth?.value ? `${maxWidth.value}px` : "100%",
          margin: "0 auto",
          padding: `0 ${horizontalPadding?.value || 20}px`,
        }}
      >
        {/* MOBILE: Hamburger butonu - sadece mobilde görünür */}
        {showMobileMenu && (
          <button
            className="flex lg:hidden items-center mr-4 flex-shrink-0"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open Menu"
            style={{ color: iconColor }}
          >
            <svg
              width={iconSizePx}
              height={iconSizePx}
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        )}

        {/* LOGO */}
        <div className="flex-shrink-0">
          {logo && (
            <Link href={logoHref}>
              <a>
                <Image
                  image={logo}
                  alt={logoAlt}
                  width={logoWidth?.value || 100}
                  height={logoHeight?.value || 40}
                  priority
                />
              </a>
            </Link>
          )}
        </div>

        {/* NAVIGATION MENU - Sadece desktop, ortada */}
        <nav className="hidden lg:flex items-center justify-center flex-1">
          {menuItems.length > 0 &&
            menuItems.map((item, index) => {
              console.log(`MenuItem[${index}]:`, toJS(item));
              const isHovered = hoveredIndex === index;

              return (
                <div
                  key={index}
                  style={{
                    marginLeft: index === 0 ? 0 : `${menuSpacing?.value || 30}px`,
                  }}
                  onMouseEnter={() => handleNavEnter(index)}
                  onMouseLeave={handleNavLeave}
                >
                  <Link href={item.href || "#"}>
                    <a
                      className="transition-colors duration-200 whitespace-nowrap"
                      style={{
                        color: isHovered ? menuHoverColor : menuTextColor,
                        fontSize: menuFontSize?.value
                          ? `${menuFontSize.value}px`
                          : "14px",
                        fontWeight: 500,
                        textTransform: menuUppercase ? "uppercase" : "none",
                        letterSpacing: "0.5px",
                      }}
                    >
                      {item.label}
                    </a>
                  </Link>
                </div>
              );
            })}
        </nav>

        {/* ACTION ICONS - Sağda */}
        <div
          className="flex items-center flex-shrink-0 ml-auto lg:ml-0"
          style={{ gap: `${iconSpacing?.value || 24}px` }}
        >
          {/* Search - /search sayfasına yönlendirme */}
          {showSearch && (
            <Link href="/search">
              <a
                className="hover:opacity-75 transition-opacity hidden lg:block"
                style={{ color: iconColor }}
                aria-label="Search"
              >
                <span
                  className="font-medium uppercase tracking-wider"
                  style={{
                    borderBottom: `1px solid ${iconColor}`,
                    paddingBottom: "2px",
                    fontSize: "13px",
                  }}
                >
                  {searchPlaceholder}
                </span>
              </a>
            </Link>
          )}

          {/* Wishlist - /account/favorite-products */}
          {showWishlist && (
            <Link href="/account/favorite-products">
              <a
                className="hover:opacity-75 transition-opacity"
                style={{ color: iconColor }}
                aria-label="Wishlist"
              >
                <svg
                  width={iconSizePx}
                  height={iconSizePx}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </a>
            </Link>
          )}

          {/* Account - login durumuna göre yönlendirme */}
          {showAccount && (
            <Link href={accountHref}>
              <a
                className="hover:opacity-75 transition-opacity"
                style={{ color: iconColor }}
                aria-label="Account"
              >
                <svg
                  width={iconSizePx}
                  height={iconSizePx}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </a>
            </Link>
          )}

          {/* Cart - /cart sayfası + ürün sayısı badge */}
          {showCart && (
            <Link href="/cart">
              <a
                className="relative hover:opacity-75 transition-opacity"
                style={{ color: iconColor }}
                aria-label="Shopping Cart"
              >
                <svg
                  width={iconSizePx}
                  height={iconSizePx}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
                {cartCount > 0 && (
                  <span
                    className="absolute -top-1 -right-1 flex items-center justify-center w-4 h-4 rounded-full text-white"
                    style={{
                      backgroundColor: menuHoverColor,
                      fontSize: "10px",
                      fontWeight: 600,
                    }}
                  >
                    {cartCount}
                  </span>
                )}
              </a>
            </Link>
          )}
        </div>
      </div>

      {/* ==================== MEGA MENU PANEL ==================== */}
      {activeMegaMenu !== null && (
        <div
          className="absolute left-0 w-full z-40"
          style={{
            top: "100%",
            backgroundColor: megaMenuBgColor,
            borderBottom: `1px solid ${megaMenuBorderColor}`,
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
          }}
          onMouseEnter={handleMegaMenuEnter}
          onMouseLeave={handleMegaMenuLeave}
        >
          <div
            className="flex justify-center"
            style={{
              padding: `${megaMenuPadding?.value || 32}px ${
                horizontalPadding?.value || 20
              }px`,
              gap: "48px",
            }}
          >
            {menuItems[activeMegaMenu].subLinks.map((subLink, subIndex) => {
              console.log(`SubLink[${subIndex}]:`, toJS(subLink));
              const hasSubSubLinks =
                subLink.subLinks && subLink.subLinks.length > 0;

              return (
                <div key={subIndex} className="flex flex-col">
                  <Link href={subLink.href || "#"}>
                    <a
                      className="whitespace-nowrap font-medium"
                      style={{
                        color: menuTextColor,
                        fontSize: "13px",
                        letterSpacing: "0.5px",
                        textTransform: menuUppercase ? "uppercase" : "none",
                        marginBottom: hasSubSubLinks ? "12px" : "0",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.textDecoration = "underline")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.textDecoration = "none")
                      }
                    >
                      {subLink.label}
                    </a>
                  </Link>
                  {hasSubSubLinks &&
                    subLink.subLinks.map((subSubLink, ssIndex) => {
                      console.log(`SubSubLink[${ssIndex}]:`, toJS(subSubLink));
                      return (
                        <Link key={ssIndex} href={subSubLink.href || "#"}>
                          <a
                            className="whitespace-nowrap"
                            style={{
                              color: menuTextColor,
                              fontSize: "12px",
                              fontWeight: 400,
                              marginTop: "8px",
                              opacity: 0.7,
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.textDecoration =
                                "underline";
                              e.currentTarget.style.opacity = "1";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.textDecoration = "none";
                              e.currentTarget.style.opacity = "0.7";
                            }}
                          >
                            {subSubLink.label}
                          </a>
                        </Link>
                      );
                    })}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================== MOBILE MENU DRAWER ==================== */}
      {showMobileMenu && mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="absolute top-0 left-0 h-full w-80 flex flex-col"
            style={{ backgroundColor: mobileMenuBgColor }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drawer üst bar */}
            <div
              className="flex items-center justify-between p-4"
              style={{ borderBottom: `1px solid ${headerBorderColor}` }}
            >
              {logo && (
                <Link href={logoHref}>
                  <a onClick={() => setMobileMenuOpen(false)}>
                    <Image
                      image={logo}
                      alt={logoAlt}
                      width={80}
                      height={32}
                    />
                  </a>
                </Link>
              )}
              <button
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close Menu"
                style={{ color: iconColor }}
              >
                <svg
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Menü linkleri */}
            <nav className="flex-1 overflow-y-auto">
              {menuItems.map((item, index) => {
                const hasSubLinks = item.subLinks && item.subLinks.length > 0;
                const isExpanded = mobileExpandedIndex === index;

                return (
                  <div key={index}>
                    <div
                      className="flex items-center justify-between px-4 py-3"
                      style={{ borderBottom: `1px solid ${headerBorderColor}` }}
                    >
                      <Link href={item.href || "#"}>
                        <a
                          style={{
                            color: menuTextColor,
                            fontSize: "14px",
                            fontWeight: 500,
                            textTransform: menuUppercase ? "uppercase" : "none",
                            letterSpacing: "0.5px",
                          }}
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {item.label}
                        </a>
                      </Link>
                      {hasSubLinks && (
                        <button
                          onClick={() =>
                            setMobileExpandedIndex(isExpanded ? null : index)
                          }
                          style={{ color: menuTextColor }}
                          aria-label={isExpanded ? "Collapse" : "Expand"}
                        >
                          <svg
                            width="16"
                            height="16"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={1.5}
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d={isExpanded ? "M5 15l7-7 7 7" : "M19 9l-7 7-7-7"}
                            />
                          </svg>
                        </button>
                      )}
                    </div>
                    {/* Sub linkler - accordion */}
                    {hasSubLinks && isExpanded && (
                      <div style={{ backgroundColor: "#f9f9f9" }}>
                        {item.subLinks.map((subLink, subIndex) => (
                          <Link key={subIndex} href={subLink.href || "#"}>
                            <a
                              className="block px-8 py-3"
                              style={{
                                color: menuTextColor,
                                fontSize: "13px",
                                borderBottom: `1px solid ${headerBorderColor}`,
                                opacity: 0.85,
                              }}
                              onClick={() => setMobileMenuOpen(false)}
                            >
                              {subLink.label}
                            </a>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Alt ikonlar */}
            <div
              className="flex items-center gap-6 p-4"
              style={{ borderTop: `1px solid ${headerBorderColor}` }}
            >
              {showWishlist && (
                <Link href="/account/favorite-products">
                  <a
                    style={{ color: iconColor }}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <svg
                      width="22"
                      height="22"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.5}
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      />
                    </svg>
                  </a>
                </Link>
              )}
              {showAccount && (
                <Link href={accountHref}>
                  <a
                    style={{ color: iconColor }}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <svg
                      width="22"
                      height="22"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.5}
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                  </a>
                </Link>
              )}
              {showSearch && (
                <Link href="/search">
                  <a
                    style={{ color: iconColor }}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <svg
                      width="22"
                      height="22"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.5}
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </a>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default observer(Header);
