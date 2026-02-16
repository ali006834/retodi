import { observer } from "mobx-react-lite";
import { HeaderProps } from "../__generated__/types";
import { Image, Link, useStore } from "@ikas/storefront";
import React, { useState, useRef, useEffect } from "react";
import SearchDrawer from "../search-drawer";
import CartDrawer from "../cart-drawer";
import AccountDrawer from "../account-drawer";

const Header: React.FC<HeaderProps> = (props) => {
  const store = useStore();
  const cartCount = store.cartStore.cart?.itemQuantity || 0;
  const isLoggedIn = !!store.customerStore.customer;

  const [promoClosed, setPromoClosed] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpandedIndex, setMobileExpandedIndex] = useState<number | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isAccountDrawerOpen, setIsAccountDrawerOpen] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Product detail'dan gelen cart drawer açma eventi dinle
  useEffect(() => {
    const handleOpenCartDrawer = () => {
      console.log("📥 [Header] openCartDrawer event yakalandı!");
      console.log("📥 [Header] setIsCartDrawerOpen(true) çağrılıyor...");
      setIsCartDrawerOpen(true);
      console.log("✅ [Header] Cart drawer state true yapıldı");
    };

    console.log("👂 [Header] openCartDrawer event listener eklendi");
    window.addEventListener("openCartDrawer", handleOpenCartDrawer);

    return () => {
      window.removeEventListener("openCartDrawer", handleOpenCartDrawer);
    };
  }, []);

  // ===================== MEVCUT PROPS =====================
  const logo = props.logo;
  const logoAlt = props.logoAlt || "Store Logo";
  const logoWidth = props.logoWidth;
  const logoHeight = props.logoHeight;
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

  const enableMegaMenu = props.enableMegaMenu;
  const megaMenuBgColor = props.megaMenuBgColor || "#FFFFFF";
  const megaMenuBorderColor = props.megaMenuBorderColor || "#E5E5E5";
  const megaMenuPadding = props.megaMenuPadding;

  const showSearch = props.showSearch;
  const searchPlaceholder = props.searchPlaceholder || "Search";
  const showWishlist = props.showWishlist;
  const showAccount = props.showAccount;
  const showCart = props.showCart;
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

  const showMobileMenu = props.showMobileMenu;
  const mobileMenuBgColor = props.mobileMenuBgColor || "#FFFFFF";

  const iconSizePx = iconSize?.value ? `${iconSize.value}px` : "22px";

  // ===================== HANDLERS =====================
  const handleNavEnter = (index: number) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setHoveredIndex(index);
  };
  const handleNavLeave = () => {
    timeoutRef.current = setTimeout(() => setHoveredIndex(null), 50);
  };
  const handleMegaMenuEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };
  const handleMegaMenuLeave = () => {
    timeoutRef.current = setTimeout(() => setHoveredIndex(null), 50);
  };

  const activeMegaMenu =
    enableMegaMenu &&
    hoveredIndex !== null &&
    menuItems[hoveredIndex]?.subLinks?.length > 0
      ? hoveredIndex
      : null;

  return (
    <>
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
            className="flex items-center justify-center px-2 sm:px-4"
            style={{
              backgroundColor: promoBgColor,
              color: promoTextColor,
              height: promoHeight?.value ? `${promoHeight.value}px` : "40px",
              fontSize: "11px",
              fontWeight: 400,
              position: "relative",
            }}
          >
            <div className="flex items-center gap-2 sm:gap-4">
              {showPromoArrows && (
                <button className="hover:opacity-75 transition-opacity hidden sm:block" aria-label="Previous">
                  <svg width="12" height="12" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </button>
              )}
              <span className="text-center text-[11px] sm:text-[13px] leading-tight" dangerouslySetInnerHTML={{ __html: promoBannerText }} />
              {showPromoArrows && (
                <button className="hover:opacity-75 transition-opacity hidden sm:block" aria-label="Next">
                  <svg width="12" height="12" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </button>
              )}
            </div>
            {showPromoClose && (
              <button
                className="absolute right-2 sm:right-4 hover:opacity-75 transition-opacity"
                aria-label="Close"
                onClick={() => setPromoClosed(true)}
              >
                <svg width="12" height="12" className="sm:w-[14px] sm:h-[14px]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            )}
          </div>
        )}

        {/* ==================== MAIN HEADER ==================== */}
        <div
          className="flex items-center h-[60px] lg:h-[80px] px-3 sm:px-4 lg:px-5"
          style={{
            ...(headerHeight?.value && { height: `${headerHeight.value}px` }),
            maxWidth: maxWidth?.value ? `${maxWidth.value}px` : "100%",
            margin: "0 auto",
            ...(horizontalPadding?.value && { padding: `0 ${horizontalPadding.value}px` }),
          }}
        >
          {/* MOBILE: Hamburger */}
          {showMobileMenu && (
            <button
              className="flex lg:hidden items-center justify-center mr-2 sm:mr-3 flex-shrink-0 w-10 h-10 -ml-2"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open Menu"
              style={{ color: iconColor }}
            >
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          )}

          {/* LOGO */}
          <div className="flex-shrink-0">
            {logo && (
              <Link href={logoHref}>
                <a className="block">
                  <div className="w-20 sm:w-24 lg:w-auto">
                    <Image
                      image={logo}
                      alt={logoAlt}
                      width={logoWidth?.value || 100}
                      height={logoHeight?.value || 40}
                      priority
                    />
                  </div>
                </a>
              </Link>
            )}
          </div>

          {/* NAVIGATION MENU */}
          <nav className="hidden lg:flex items-center justify-center flex-1">
            {menuItems.length > 0 &&
              menuItems.map((item, index) => {
                const isHovered = hoveredIndex === index;
                const cleanHref = item.href && item.href.includes("myikas.com")
                  ? new URL(item.href).pathname
                  : item.href || "#";

                return (
                  <div
                    key={index}
                    style={{ marginLeft: index === 0 ? 0 : `${menuSpacing?.value || 30}px` }}
                    onMouseEnter={() => handleNavEnter(index)}
                    onMouseLeave={handleNavLeave}
                  >
                    <Link href={cleanHref}>
                      <a
                        className="transition-colors duration-200 whitespace-nowrap"
                        style={{
                          color: isHovered ? menuHoverColor : menuTextColor,
                          fontSize: menuFontSize?.value ? `${menuFontSize.value}px` : "14px",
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

          {/* ACTION ICONS */}
          <div
            className="flex items-center flex-shrink-0 ml-auto lg:ml-0 gap-1 sm:gap-3"
            style={iconSpacing?.value ? { gap: `${iconSpacing.value}px` } : {}}
          >
            {/* Search - Desktop text style */}
            {showSearch && (
              <button
                onClick={() => setIsSearchOpen(true)}
                className="hover:opacity-75 transition-opacity hidden lg:block"
                style={{ color: iconColor, background: "none", border: "none", cursor: "pointer", padding: 0 }}
                aria-label="Search"
              >
                <span
                  style={{
                    fontSize: "13px",
                    fontWeight: 500,
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    borderBottom: `1px solid ${iconColor}`,
                    paddingBottom: "2px",
                  }}
                >
                  {searchPlaceholder}
                </span>
              </button>
            )}

            {/* Search - Mobile icon */}
            {showSearch && (
              <button
                onClick={() => setIsSearchOpen(true)}
                className="lg:hidden flex items-center justify-center w-10 h-10 hover:opacity-75 transition-opacity"
                style={{ color: iconColor, background: "none", border: "none", cursor: "pointer", padding: 0 }}
                aria-label="Search"
              >
                <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            )}

            {/* Wishlist */}
            {showWishlist && (
              <Link href="/account/favorite-products">
                <a className="flex items-center justify-center w-10 h-10 hover:opacity-75 transition-opacity" style={{ color: iconColor }} aria-label="Wishlist">
                  <svg width={iconSizePx} height={iconSizePx} className="w-[22px] h-[22px] lg:w-auto lg:h-auto" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </a>
              </Link>
            )}

            {/* Account */}
            {showAccount && (
              isLoggedIn ? (
                <Link href="/account">
                  <a className="flex items-center justify-center w-10 h-10 hover:opacity-75 transition-opacity" style={{ color: iconColor }} aria-label="Account">
                    <svg width={iconSizePx} height={iconSizePx} className="w-[22px] h-[22px] lg:w-auto lg:h-auto" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </a>
                </Link>
              ) : (
                <button
                  onClick={() => setIsAccountDrawerOpen(true)}
                  className="flex items-center justify-center w-10 h-10 hover:opacity-75 transition-opacity"
                  style={{ color: iconColor, background: "none", border: "none", cursor: "pointer", padding: 0 }}
                  aria-label="Account"
                >
                  <svg width={iconSizePx} height={iconSizePx} className="w-[22px] h-[22px] lg:w-auto lg:h-auto" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </button>
              )
            )}

            {/* Cart */}
            {showCart && (
              <button
                onClick={() => setIsCartDrawerOpen(true)}
                className="relative flex items-center justify-center w-10 h-10 hover:opacity-75 transition-opacity"
                style={{ color: iconColor, background: "none", border: "none", cursor: "pointer", padding: 0 }}
                aria-label="Shopping Cart"
              >
                <svg width={iconSizePx} height={iconSizePx} className="w-[22px] h-[22px] lg:w-auto lg:h-auto" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {cartCount > 0 && (
                  <span
                    className="absolute top-0 right-0 flex items-center justify-center min-w-[16px] h-4 px-1 rounded-full text-white"
                    style={{ backgroundColor: menuHoverColor, fontSize: "10px", fontWeight: 600 }}
                  >
                    {cartCount}
                  </span>
                )}
              </button>
            )}
          </div>
        </div>

        {/* ==================== MEGA MENU ==================== */}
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
              className="flex justify-center flex-wrap"
              style={{
                padding: `${megaMenuPadding?.value || 24}px ${horizontalPadding?.value || 16}px`,
                gap: "32px",
              }}
            >
              {menuItems[activeMegaMenu].subLinks.map((subLink, subIndex) => {
                const hasSubSubLinks = subLink.subLinks && subLink.subLinks.length > 0;
                const cleanSubHref = subLink.href && subLink.href.includes("myikas.com")
                  ? new URL(subLink.href).pathname
                  : subLink.href || "#";

                return (
                  <div key={subIndex} className="flex flex-col">
                    <Link href={cleanSubHref}>
                      <a
                        className="whitespace-nowrap font-medium"
                        style={{
                          color: menuTextColor,
                          fontSize: "13px",
                          letterSpacing: "0.5px",
                          textTransform: menuUppercase ? "uppercase" : "none",
                          marginBottom: hasSubSubLinks ? "12px" : "0",
                          textDecoration: "none",
                          transition: "text-decoration 0.2s ease",
                        }}
                        onClick={() => setHoveredIndex(null)}
                        onMouseEnter={(e) => (e.currentTarget.style.textDecoration = "underline")}
                        onMouseLeave={(e) => (e.currentTarget.style.textDecoration = "none")}
                      >
                        {subLink.label}
                      </a>
                    </Link>
                    {hasSubSubLinks &&
                      subLink.subLinks.map((subSubLink, ssIndex) => {
                        const cleanSubSubHref = subSubLink.href && subSubLink.href.includes("myikas.com")
                          ? new URL(subSubLink.href).pathname
                          : subSubLink.href || "#";

                        return (
                          <Link key={ssIndex} href={cleanSubSubHref}>
                            <a
                              className="whitespace-nowrap"
                              style={{
                                color: menuTextColor,
                                fontSize: "12px",
                                fontWeight: 400,
                                marginTop: "8px",
                                opacity: 0.7,
                                textDecoration: "none",
                                transition: "all 0.2s ease",
                              }}
                              onClick={() => setHoveredIndex(null)}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.textDecoration = "underline";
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
              className="absolute top-0 left-0 h-full w-[85vw] max-w-sm flex flex-col"
              style={{ backgroundColor: mobileMenuBgColor }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-4 min-h-[60px]" style={{ borderBottom: `1px solid ${headerBorderColor}` }}>
                {logo && (
                  <Link href={logoHref}>
                    <a onClick={() => setMobileMenuOpen(false)} className="block">
                      <div className="w-20 sm:w-24">
                        <Image image={logo} alt={logoAlt} width={80} height={32} />
                      </div>
                    </a>
                  </Link>
                )}
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close Menu"
                  style={{ color: iconColor }}
                  className="flex items-center justify-center w-10 h-10 -mr-2"
                >
                  <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto">
                {menuItems.map((item, index) => {
                  const hasSubLinks = item.subLinks && item.subLinks.length > 0;
                  const isExpanded = mobileExpandedIndex === index;
                  const cleanHref = item.href && item.href.includes("myikas.com")
                    ? new URL(item.href).pathname
                    : item.href || "#";

                  return (
                    <div key={index}>
                      <div
                        className="flex items-center justify-between px-4 py-4 min-h-[52px]"
                        style={{ borderBottom: `1px solid ${headerBorderColor}` }}
                      >
                        <Link href={cleanHref}>
                          <a
                            className="flex-1"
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
                            onClick={() => setMobileExpandedIndex(isExpanded ? null : index)}
                            style={{ color: menuTextColor }}
                            aria-label={isExpanded ? "Collapse" : "Expand"}
                            className="flex items-center justify-center w-10 h-10 -mr-2"
                          >
                            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" d={isExpanded ? "M5 15l7-7 7 7" : "M19 9l-7 7-7-7"} />
                            </svg>
                          </button>
                        )}
                      </div>
                      {hasSubLinks && isExpanded && (
                        <div style={{ backgroundColor: "#f9f9f9" }}>
                          {item.subLinks.map((subLink, subIndex) => {
                            const cleanMobileSubHref = subLink.href && subLink.href.includes("myikas.com")
                              ? new URL(subLink.href).pathname
                              : subLink.href || "#";

                            return (
                              <Link key={subIndex} href={cleanMobileSubHref}>
                                <a
                                  className="block px-8 py-3.5 min-h-[48px] flex items-center"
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
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </nav>

              <div className="flex items-center gap-4 p-4 min-h-[68px]" style={{ borderTop: `1px solid ${headerBorderColor}` }}>
                {showWishlist && (
                  <Link href="/account/favorite-products">
                    <a
                      style={{ color: iconColor }}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-center w-11 h-11"
                    >
                      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </a>
                  </Link>
                )}
                {showAccount && (
                  isLoggedIn ? (
                    <Link href="/account">
                      <a
                        style={{ color: iconColor }}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center justify-center w-11 h-11"
                      >
                        <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      </a>
                    </Link>
                  ) : (
                    <button
                      style={{ color: iconColor, background: "none", border: "none", cursor: "pointer", padding: 0 }}
                      onClick={() => { setMobileMenuOpen(false); setIsAccountDrawerOpen(true); }}
                      aria-label="Account"
                      className="flex items-center justify-center w-11 h-11"
                    >
                      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </button>
                  )
                )}
                {showSearch && (
                  <button
                    style={{ color: iconColor, background: "none", border: "none", cursor: "pointer", padding: 0 }}
                    onClick={() => { setMobileMenuOpen(false); setIsSearchOpen(true); }}
                    aria-label="Search"
                    className="flex items-center justify-center w-11 h-11"
                  >
                    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* ==================== SEARCH DRAWER ==================== */}
      {showSearch && (
        <SearchDrawer
          isOpen={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
          props={props}
        />
      )}

      {/* ==================== CART DRAWER ==================== */}
      {showCart && (
        <CartDrawer
          isOpen={isCartDrawerOpen}
          onClose={() => setIsCartDrawerOpen(false)}
        />
      )}

      {/* ==================== ACCOUNT DRAWER ==================== */}
      <AccountDrawer
        isOpen={isAccountDrawerOpen}
        onClose={() => setIsAccountDrawerOpen(false)}
      />
    </>
  );
};

export default observer(Header);
