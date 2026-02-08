import { observer } from "mobx-react-lite";
import { toJS } from "mobx";
import { Image, Link } from "@ikas/storefront";
import { CategoryBannersProps } from "../__generated__/types";

const CategoryBanners: React.FC<CategoryBannersProps> = (props) => {
  console.log("=== CATEGORY BANNERS PROPS ===", toJS(props));

  const textColor = props.textColor || "#ffffff";

  const columns = [
    {
      image: props.column1Image,
      title: props.column1Title,
      link1Label: props.column1Link1Label,
      link1: props.column1Link1,
      link2Label: props.column1Link2Label,
      link2: props.column1Link2,
    },
    {
      image: props.column2Image,
      title: props.column2Title,
      link1Label: props.column2Link1Label,
      link1: props.column2Link1,
      link2Label: props.column2Link2Label,
      link2: props.column2Link2,
    },
    {
      image: props.column3Image,
      title: props.column3Title,
      link1Label: props.column3Link1Label,
      link1: props.column3Link1,
      link2Label: props.column3Link2Label,
      link2: props.column3Link2,
    },
  ];

  return (
    <div className="w-full flex flex-col md:flex-row">
      {columns.map((col, index) => (
        <div
          key={index}
          className="relative flex-1 aspect-[3/4] md:aspect-auto md:h-[80vh] bg-[#1a1a1a]"
        >
          {/* Image */}
          {col.image && (
            <div className="absolute inset-0">
              <Image
                image={col.image}
                alt={col.title || ""}
                width={640}
                height={854}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Gradient overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

          {/* Text */}
          <div className="absolute inset-0 flex flex-col justify-end pb-8 px-6">
            {col.title && (
              <h3
                className="text-2xl font-light mb-3"
                style={{ color: textColor }}
              >
                {col.title}
              </h3>
            )}
            <div className="flex flex-row gap-4">
              {col.link1Label && col.link1 && (
                <Link href={col.link1.href || "/"}>
                  <a
                    className="text-xs uppercase tracking-widest underline underline-offset-4"
                    style={{ color: textColor }}
                  >
                    {col.link1Label}
                  </a>
                </Link>
              )}
              {col.link1Label && !col.link1 && (
                <span
                  className="text-xs uppercase tracking-widest underline underline-offset-4"
                  style={{ color: textColor }}
                >
                  {col.link1Label}
                </span>
              )}
              {col.link2Label && col.link2 && (
                <Link href={col.link2.href || "/"}>
                  <a
                    className="text-xs uppercase tracking-widest underline underline-offset-4"
                    style={{ color: textColor }}
                  >
                    {col.link2Label}
                  </a>
                </Link>
              )}
              {col.link2Label && !col.link2 && (
                <span
                  className="text-xs uppercase tracking-widest underline underline-offset-4"
                  style={{ color: textColor }}
                >
                  {col.link2Label}
                </span>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default observer(CategoryBanners);
