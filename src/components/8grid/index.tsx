import { observer } from "mobx-react-lite";
import { _8gridProps } from "../__generated__/types";
import { Image, Link } from "@ikas/storefront";

const EightGrid: React.FC<_8gridProps> = (props) => {
  const bgColor = props.bgColor || "#f5f5f5";
  const titleColor = props.titleColor || "#ffffff";
  const linkLabel = props.linkLabel || "DISCOVER";
  const linkColor = props.linkColor || "#ffffff";
  const columns = props.columns?.value || 4;
  const gapValue = props.gap?.value || 0;
  const cardHeight = props.cardHeight?.value || 500;

  const renderCard = (
    image: any,
    title: string | undefined | null,
    link: any,
    index: number
  ) => {
    if (!image && !title) return null;

    const content = (
      <div
        className="relative w-full overflow-hidden group"
        style={{ height: `${cardHeight}px` }}
      >
        {image && (
          <div className="absolute inset-0">
            <Image
              image={image}
              alt={title || ""}
              width={600}
              height={800}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        )}

        <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-8 z-10">
          {title && (
            <h3
              className="text-2xl lg:text-3xl font-bold leading-tight mb-2"
              style={{ color: titleColor }}
            >
              {title}
            </h3>
          )}
          <span
            className="text-xs font-bold uppercase tracking-wider underline underline-offset-4"
            style={{ color: linkColor }}
          >
            {linkLabel}
          </span>
        </div>
      </div>
    );

    if (link?.href) {
      return (
        <Link key={index} href={link.href}>
          <a className="block cursor-pointer">{content}</a>
        </Link>
      );
    }

    return <div key={index}>{content}</div>;
  };

  return (
    <div style={{ backgroundColor: bgColor }}>
      <div
        className="w-full grid"
        style={{
          gridTemplateColumns: `repeat(${columns}, 1fr)`,
          gap: `${gapValue}px`,
        }}
      >
        {renderCard(props.card1Image, props.card1Title, props.card1Link, 0)}
        {renderCard(props.card2Image, props.card2Title, props.card2Link, 1)}
        {renderCard(props.card3Image, props.card3Title, props.card3Link, 2)}
        {renderCard(props.card4Image, props.card4Title, props.card4Link, 3)}
        {renderCard(props.card5Image, props.card5Title, props.card5Link, 4)}
        {renderCard(props.card6Image, props.card6Title, props.card6Link, 5)}
        {renderCard(props.card7Image, props.card7Title, props.card7Link, 6)}
        {renderCard(props.card8Image, props.card8Title, props.card8Link, 7)}
      </div>
    </div>
  );
};

export default observer(EightGrid);
