import {
	IkasImage,
	IkasNavigationLink,
	IkasSlider,
	IkasProductList,
	IkasCategory,
} from "@ikas/storefront"

export enum TextPosition{ 
	"left	" = "left	",
	"center" = "center",
	"right" = "right",
	"top" = "top",
	"middle" = "middle",
	"bottom" = "bottom",
};

export type HeaderProps = {
	logo: IkasImage;
	logoAlt?: string;
	logoLink?: IkasNavigationLink;
	logoWidth?: IkasSlider;
	logoHeight?: IkasSlider;
	showPromoBanner?: boolean;
	promoBannerText?: string;
	promoBgColor?: string;
	promoTextColor?: string;
	promoHeight?: IkasSlider;
	showPromoArrows?: boolean;
	showPromoClose?: boolean;
	menuItems: IkasNavigationLink[];
	menuTextColor?: string;
	menuHoverColor?: string;
	menuFontSize?: IkasSlider;
	menuSpacing?: IkasSlider;
	menuUppercase?: boolean;
	enableMegaMenu?: boolean;
	megaMenuBgColor?: string;
	megaMenuBorderColor?: string;
	megaMenuPadding?: IkasSlider;
	showMegaMenuImages?: boolean;
	showSearch?: boolean;
	searchPlaceholder: string;
	showWishlist?: boolean;
	showAccount?: boolean;
	showCart?: boolean;
	iconSize?: IkasSlider;
	iconColor?: string;
	iconSpacing?: IkasSlider;
	stickyHeader?: boolean;
	headerBgColor?: string;
	headerBorderColor?: string;
	headerHeight?: IkasSlider;
	headerShadow?: boolean;
	maxWidth?: IkasSlider;
	horizontalPadding?: IkasSlider;
	showMobileMenu?: boolean;
	mobileBreakpoint?: IkasSlider;
	mobileMenuBgColor?: string;
	mobileLogoCenter?: boolean;
};

export type ProductListingProps = {
	productList: IkasProductList;
	category: IkasCategory;
	showHeroBanner?: boolean;
	heroBannerImage?: IkasImage;
	showFilters?: boolean;
	columnsDesktop?: IkasSlider;
	columnsMobile?: IkasSlider;
	cardBgColor?: string;
	showWishlist?: boolean;
	showColorSwatches?: boolean;
	showAddToCart?: boolean;
	showLoadMore?: boolean;
	showProductCount?: boolean;
	showCategoryDescription?: boolean;
	productsPerPage?: IkasSlider;
};

export type HeroBannerProps = {
	leftImage: IkasImage;
	rightImage: IkasImage;
	title?: string;
	titleColor?: string;
	textPosition?: TextPosition;
	link1Label?: string;
	link1?: IkasNavigationLink;
	link2Label?: string;
	link2?: IkasNavigationLink;
	overlayColor?: string;
	overlayOpacity?: IkasSlider;
};

export type ProductSliderProps = {
	productList?: IkasProductList;
	title?: string;
	titleColor?: string;
	bgColor?: string;
	showArrows?: boolean;
	autoplay?: boolean;
};

export type CategoryBannersProps = {
	column1Image?: IkasImage;
	column1Title?: string;
	column1Link1Label?: string;
	column1Link1?: IkasNavigationLink;
	column1Link2Label?: string;
	column1Link2?: IkasNavigationLink;
	column2Image?: IkasImage;
	column2Title?: string;
	column2Link1Label?: string;
	column2Link1?: IkasNavigationLink;
	column2Link2Label?: string;
	column2Link2?: IkasNavigationLink;
	column3Image?: IkasImage;
	column3Title?: string;
	column3Link1Label?: string;
	column3Link1?: IkasNavigationLink;
	column3Link2Label?: string;
	column3Link2?: IkasNavigationLink;
	textColor?: string;
	overlayColor?: string;
};

export type VideoBannerProps = {
	videoUrl?: string;
	title?: string;
	titleColor?: string;
	textPosition?: TextPosition;
	link1Label?: string;
	link1?: IkasNavigationLink;
	link2Label?: string;
	link2?: IkasNavigationLink;
	autoplay?: boolean;
	loop?: boolean;
	muted?: boolean;
	showMuteButton?: boolean;
	showPlayPause?: boolean;
};

export type FooterProps = {
	newsletterTitle?: string;
	newsletterPlaceholder?: string;
	showNewsletter?: boolean;
	customerServiceTitle?: string;
	customerServiceLabel?: string;
	customerServiceLink?: IkasNavigationLink;
	trackOrderTitle?: string;
	trackOrderPlaceholder?: string;
	showTrackOrder?: boolean;
	assistanceTitle?: string;
	assistanceLink1Label?: string;
	assistanceLink1?: IkasNavigationLink;
	assistanceLink2Label?: string;
	assistanceLink2?: IkasNavigationLink;
	assistanceLink3Label?: string;
	assistanceLink3?: IkasNavigationLink;
	aboutTitle?: string;
	aboutLink1Label?: string;
	aboutLink1?: IkasNavigationLink;
	aboutLink2Label?: string;
	aboutLink2?: IkasNavigationLink;
	aboutLink3Label?: string;
	aboutLink3?: IkasNavigationLink;
	aboutLink4Label?: string;
	aboutLink4?: IkasNavigationLink;
	aboutLink5Label?: string;
	aboutLink5?: IkasNavigationLink;
	aboutLink6Label?: string;
	aboutLink6?: IkasNavigationLink;
	socialTitle?: string;
	instagramUrl?: string;
	facebookUrl?: string;
	xUrl?: string;
	youtubeUrl?: string;
	tiktokUrl?: string;
	pinterestUrl?: string;
	storesTitle?: string;
	storesLabel?: string;
	storesLink?: IkasNavigationLink;
	copyrightText?: string;
	bgColor?: string;
	textColor?: string;
};

