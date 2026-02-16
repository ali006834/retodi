import {
	IkasImage,
	IkasNavigationLink,
	IkasSlider,
	IkasProductList,
	IkasCategory,
	IkasVideo,
	IkasProduct,
} from "@ikas/storefront"

export enum TextPosition{ 
	"left	" = "left	",
	"center" = "center",
	"right" = "right",
	"top" = "top",
	"middle" = "middle",
	"bottom" = "bottom",
};

export enum ProductAspectRatio{ 
	"_1:1 " = "1:1 ",
	"_3:4" = "3:4",
};

export enum GridSpacing{ 
	"_1" = "1",
	"_2" = "2",
	"_3" = "3",
};

export enum EditorialTextPosition{ 
	"top_left	" = "top_left	",
	"top_center	" = "top_center	",
	"top_right	" = "top_right	",
	"middle_left	" = "middle_left	",
	"middle_center	" = "middle_center	",
	"middle_right	" = "middle_right	",
	"bottom_left	" = "bottom_left	",
	"bottom_center	" = "bottom_center	",
	"bottom_right	" = "bottom_right	",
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
	drawerWidth?: IkasSlider;
	drawerOverlayOpacity?: IkasSlider;
	searchInputRadius?: IkasSlider;
	suggestionFontSize?: IkasSlider;
	drawerBgColor?: string;
	searchInputBgColor?: string;
	searchIconColor?: string;
	suggestionsTitleColor?: string;
	recentlyViewedTitleColor?: string;
	badgeBgColorInSearch?: string;
	badgeTextColorInSearch?: string;
	searchCardBgColor?: string;
	suggestionsTitle?: string;
	suggestionColors?: string;
	recentlyViewedTitle?: string;
	searchSuggestions?: IkasNavigationLink[];
	showRecentlyViewed?: boolean;
	showBadgeInSearch?: boolean;
	showWishlistInSearch?: boolean;
	showColorSwatchesInSearch?: boolean;
	showAddToCartInSearch?: boolean;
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
	showInlineBanners?: boolean;
	inlineBanner1?: IkasImage;
	inlineBanner1Position?: IkasSlider;
	inlineBanner2?: IkasImage;
	inlineBanner2Position?: IkasSlider;
	productAspectRatio?: ProductAspectRatio;
	gridSpacing?: GridSpacing;
	categoryAutoStyling?: boolean;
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
	showProductName?: boolean;
	productNameColor?: string;
	showPrice?: boolean;
	priceColor?: string;
	showColorSwatches?: boolean;
	showAddToCart?: boolean;
	cardBgColor?: string;
	seeAllLink?: IkasNavigationLink;
	seeAllLabel?: string;
	cardWidth?: IkasSlider;
	showBadge?: boolean;
	badgeBgColor?: string;
	badgeTextColor?: string;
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

export type FullScreenImageBannerProps = {
	image?: IkasImage;
	imageHeight?: IkasSlider;
	title?: string;
	titleColor?: string;
	subtitle?: string;
	subtitleColor?: string;
	buttonLabel?: string;
	buttonLink?: IkasNavigationLink;
	buttonColor?: string;
	buttonTextColor?: string;
	textPosition?: TextPosition;
};

export type FullScreenVideoBannerProps = {
	videoUrl?: string;
	autoplay?: boolean;
	loop?: boolean;
	muted?: boolean;
	title?: string;
	titleColor?: string;
	subtitle?: string;
	subtitleColor?: string;
	buttonLabel?: string;
	buttonLink?: IkasNavigationLink;
	buttonColor?: string;
	buttonTextColor?: string;
	textPosition?: TextPosition;
};

export type DualBannerProps = {
	leftImage?: IkasImage;
	leftTitle?: string;
	leftTitleColor?: string;
	leftTextPosition?: TextPosition;
	leftLink1Label?: string;
	leftLink1?: IkasNavigationLink;
	leftLink2Label?: string;
	leftLink2?: IkasNavigationLink;
	leftLink3Label?: string;
	leftLink3?: IkasNavigationLink;
	rightImage?: IkasImage;
	rightTitle?: string;
	rightTitleColor?: string;
	rightTextPosition?: TextPosition;
	rightLink1Label?: string;
	rightLink1?: IkasNavigationLink;
	rightLink2Label?: string;
	rightLink2?: IkasNavigationLink;
	rightLink3Label?: string;
	rightLink3?: IkasNavigationLink;
	bannerHeight?: IkasSlider;
	linkColor?: string;
	linkFontSize?: IkasSlider;
	gap?: IkasSlider;
	leftVideoUrl?: string;
	rightVideoUrl?: string;
	leftVideo?: IkasVideo;
	rightVideo?: IkasVideo;
};

export type TextBoxProps = {
	text?: string;
	textColor?: string;
	fontSize?: IkasSlider;
	textAlign?: TextPosition;
	uppercase?: boolean;
	bgColor?: string;
	height?: IkasSlider;
	paddingX?: IkasSlider;
	paddingY?: IkasSlider;
	letterSpacing?: IkasSlider;
	lineHeight?: IkasSlider;
};

export type _8gridProps = {
	card1Image?: IkasImage;
	card1Title?: string;
	card1Link?: IkasNavigationLink;
	card2Image?: IkasImage;
	card2Title?: string;
	card2Link?: IkasNavigationLink;
	card3Image?: IkasImage;
	card3Title?: string;
	card3Link?: IkasNavigationLink;
	card4Image?: IkasImage;
	card4Title?: string;
	card4Link?: IkasNavigationLink;
	card5Image?: IkasImage;
	card5Title?: string;
	card5Link?: IkasNavigationLink;
	card6Image?: IkasImage;
	card6Title?: string;
	card6Link?: IkasNavigationLink;
	card7Image?: IkasImage;
	card7Title?: string;
	card7Link?: IkasNavigationLink;
	card8Image?: IkasImage;
	card8Title?: string;
	card8Link?: IkasNavigationLink;
	bgColor?: string;
	titleColor?: string;
	linkLabel?: string;
	linkColor?: string;
	columns?: IkasSlider;
	gap?: IkasSlider;
	cardHeight?: IkasSlider;
};

export type ProductDetailProps = {
	product?: IkasProduct;
	imageBgColor?: string;
	showBreadcrumb?: boolean;
	showWishlist?: boolean;
	showSizeGuide?: boolean;
	showComposition?: boolean;
	showDeliveryInfo?: boolean;
	deliveryText?: string;
	returnText?: string;
	buttonBgColor?: string;
	buttonTextColor?: string;
};

export type AccountProps = {
	pageTitle?: string;
	emptyMessage?: string;
	basedOnTitle?: string;
	basedOnBgColor?: string;
	cardBgColor?: string;
	showColorSwatches?: boolean;
	showAddToCart?: boolean;
	showWishlistInRecs?: boolean;
};

export type CartPageProps = {
	title?: string;
	continueShoppingText?: string;
	emptyCartMessage?: string;
	removeText?: string;
	subtotalLabel?: string;
	estimatedTotalLabel?: string;
	orderButtonText?: string;
	promoCodeLabel?: string;
	bgColor?: string;
	titleColor?: string;
	textColor?: string;
	orderButtonBgColor?: string;
	orderButtonTextColor?: string;
	showPromoCode?: boolean;
	showColorInfo?: boolean;
	showSizeSelector?: boolean;
	showDeliveryIcons?: boolean;
};

export type EditorialSplitProps = {
	leftImage?: IkasImage;
	leftVideoUrl?: string;
	leftTitle?: string;
	leftTitleColor?: string;
	leftDescription?: string;
	leftDescriptionColor?: string;
	leftTextPosition?: EditorialTextPosition;
	leftLink1Label?: string;
	leftLink1?: IkasNavigationLink;
	leftLink2Label?: string;
	leftLink2?: IkasNavigationLink;
	leftLinkColor?: string;
	leftBgColor?: string;
	rightImage?: IkasImage;
	rightVideoUrl?: string;
	rightTitle?: string;
	rightTitleColor?: string;
	rightDescription?: string;
	rightDescriptionColor?: string;
	rightTextPosition?: EditorialTextPosition;
	rightLink1Label?: string;
	rightLink1?: IkasNavigationLink;
	rightLink2?: IkasNavigationLink;
	rightLinkColor?: string;
	rightBgColor?: string;
	componentHeight?: IkasSlider;
	gap?: IkasSlider;
	rightLink2Label?: string;
};

