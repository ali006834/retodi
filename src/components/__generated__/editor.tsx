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


const Components = {
  "28626d46-97f8-45e7-9c25-dcb16d618676": Component0,"8767efcc-449a-400f-a915-af3d57121617": Component1,"ff67d6cb-9079-41da-b009-21afe154d9b0": Component2,"2e02ad77-ee14-43ae-9ef7-cec44544a416": Component3,"724b5259-7bb4-4f2d-b358-9012b7269136": Component4,"459e5d9e-e162-4029-aca6-9e50e047a8bf": Component5,"4f6a0ca9-da98-42eb-99a5-3b0d831c0a79": Component6,"90162c95-a563-4b7f-9322-064bb75f382c": Component7
};

export default Components;