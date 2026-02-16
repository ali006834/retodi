import dynamic from "next/dynamic";
import { IkasEditorComponentLoader } from "@ikas/storefront";


const Component0 = dynamic(() => import("../start"), { loading: () => <IkasEditorComponentLoader /> });
const Component1 = dynamic(() => import("../header"), { loading: () => <IkasEditorComponentLoader /> });
const Component2 = dynamic(() => import("../product-listing"), { loading: () => <IkasEditorComponentLoader /> });
const Component3 = dynamic(() => import("../hero-banner"), { loading: () => <IkasEditorComponentLoader /> });
const Component4 = dynamic(() => import("../product-slider"), { loading: () => <IkasEditorComponentLoader /> });
const Component5 = dynamic(() => import("../category-banners"), { loading: () => <IkasEditorComponentLoader /> });
const Component6 = dynamic(() => import("../video-banner"), { loading: () => <IkasEditorComponentLoader /> });
const Component7 = dynamic(() => import("../footer"), { loading: () => <IkasEditorComponentLoader /> });
const Component8 = dynamic(() => import("../full-screen-image-banner"), { loading: () => <IkasEditorComponentLoader /> });
const Component9 = dynamic(() => import("../full-screen-video-banner"), { loading: () => <IkasEditorComponentLoader /> });
const Component10 = dynamic(() => import("../dual-banner"), { loading: () => <IkasEditorComponentLoader /> });
const Component11 = dynamic(() => import("../text-box"), { loading: () => <IkasEditorComponentLoader /> });
const Component12 = dynamic(() => import("../8grid"), { loading: () => <IkasEditorComponentLoader /> });
const Component13 = dynamic(() => import("../product-detail"), { loading: () => <IkasEditorComponentLoader /> });
const Component14 = dynamic(() => import("../account"), { loading: () => <IkasEditorComponentLoader /> });
const Component15 = dynamic(() => import("../cart-page"), { loading: () => <IkasEditorComponentLoader /> });
const Component16 = dynamic(() => import("../editorial-split"), { loading: () => <IkasEditorComponentLoader /> });
const Component17 = dynamic(() => import("../login-page"), { loading: () => <IkasEditorComponentLoader /> });
const Component18 = dynamic(() => import("../register-page"), { loading: () => <IkasEditorComponentLoader /> });
const Component19 = dynamic(() => import("../forgot-password-page"), { loading: () => <IkasEditorComponentLoader /> });


const Components = {
  "28626d46-97f8-45e7-9c25-dcb16d618676": Component0,"8767efcc-449a-400f-a915-af3d57121617": Component1,"ff67d6cb-9079-41da-b009-21afe154d9b0": Component2,"2e02ad77-ee14-43ae-9ef7-cec44544a416": Component3,"724b5259-7bb4-4f2d-b358-9012b7269136": Component4,"459e5d9e-e162-4029-aca6-9e50e047a8bf": Component5,"4f6a0ca9-da98-42eb-99a5-3b0d831c0a79": Component6,"90162c95-a563-4b7f-9322-064bb75f382c": Component7,"e77fc3c0-f287-4d8f-a158-4e2d5575af77": Component8,"b9e5ac5b-5014-4cc2-9892-d37a0d36b4fb": Component9,"ffe6ab27-1df2-4e57-8cf1-277296017151": Component10,"fc88a916-562a-495c-9c00-480830d321bf": Component11,"d64718f2-f8b1-4606-9a7f-4da8e2eadb8d": Component12,"270a8771-0e89-4e48-bd24-e2e22c1c1f13": Component13,"8afd62ad-8aa0-4782-a5e1-4368069659fd": Component14,"c3b0cd06-33bb-43c6-a040-20eab414000e": Component15,"a0b7b731-6f5b-4e30-9469-c5e343e7a660": Component16,"b2ec9428-f47d-4334-9015-690b2eb45873": Component17,"c44aca9b-701b-4dc1-86d5-2fa94cc52f4b": Component18,"e8b80562-9b89-468b-b41e-65a450246c47": Component19
};

export default Components;