import { Image, Link } from "@ikas/storefront";
import React, { useEffect } from "react";
import { EditorialSplitProps, EditorialTextPosition } from "../__generated__/types";

// ─── 9 pozisyon haritası ─────────────────────────────────────────────────────
const posMap: Record<string, { justify: string; align: string }> = {
  top_left:      { justify: "flex-start", align: "flex-start" },
  top_center:    { justify: "flex-start", align: "center" },
  top_right:     { justify: "flex-start", align: "flex-end" },
  middle_left:   { justify: "center",     align: "flex-start" },
  middle_center: { justify: "center",     align: "center" },
  middle_right:  { justify: "center",     align: "flex-end" },
  bottom_left:   { justify: "flex-end",   align: "flex-start" },
  bottom_center: { justify: "flex-end",   align: "center" },
  bottom_right:  { justify: "flex-end",   align: "flex-end" },
};

// ─── Panel Props ──────────────────────────────────────────────────────────────
type PanelProps = {
  image?: any;
  videoUrl?: string;
  title?: string;
  titleColor?: string;
  description?: string;
  descriptionColor?: string;
  textPosition?: EditorialTextPosition | string;
  link1Label?: string;
  link1?: any;
  link2Label?: string;
  link2?: any;
  linkColor?: string;
  bgColor?: string;
};

// ─── Tek Panel ────────────────────────────────────────────────────────────────
const Panel: React.FC<PanelProps> = ({
  image, videoUrl,
  title, titleColor = "#1a1a1a",
  description, descriptionColor = "#1a1a1a",
  textPosition = "middle_left",
  link1Label, link1, link2Label, link2,
  linkColor = "#1a1a1a", bgColor = "#FFFFFF",
}) => {
  const key = (textPosition as string)?.trim() || "middle_left";
  const pos = posMap[key] ?? posMap.middle_left;
  const textAlign =
    pos.align === "center" ? "center" :
    pos.align === "flex-end" ? "right" : "left";

  const hasContent = !!(title || description || link1Label || link2Label);

  return (
    // ÖNEMLİ: flex-1 ile alanı doldurmaya zorluyoruz.
    // Mobilde h-1/2 (ekranın yarısı), Desktopta h-full (yüksekliğin tamamı)
    <div className="flex-1 w-full lg:w-auto h-1/2 lg:h-full relative overflow-hidden" style={{ backgroundColor: bgColor }}>
      
      {/* ── Görsel / Video Katmanı ── */}
      <div className="absolute inset-0 w-full h-full z-0">
        {videoUrl ? (
          <video
            src={videoUrl}
            autoPlay loop muted playsInline
            className="w-full h-full object-cover block"
          />
        ) : image ? (
           // Image bileşeni için container
           <div className="w-full h-full relative">
            <Image
              image={image}
              layout="fill" // Eğer ikas destekliyorsa bu en iyisidir
              width={1920}  // Yüksek çözünürlük verip CSS ile eziyoruz
              height={1080}
              className="w-full h-full object-cover block absolute inset-0"
              alt={title || "Banner Image"}
            />
          </div>
        ) : null}
      </div>

      {/* ── Metin Katmanı (Z-Index ile üstte) ── */}
      {hasContent && (
        <div
          className="relative z-10 w-full h-full flex flex-col p-8 lg:p-12"
          style={{
            justifyContent: pos.justify,
            alignItems: pos.align,
            textAlign,
          }}
        >
          {title && (
            <h2 style={{
              fontSize: "1.5rem",
              fontWeight: 600,
              letterSpacing: "1px",
              textTransform: "uppercase",
              color: titleColor,
              marginBottom: "1rem",
              maxWidth: "400px",
            }}>
              {title}
            </h2>
          )}

          {description && (
            <div
              style={{
                fontSize: "1rem",
                color: descriptionColor,
                marginBottom: "1.5rem",
                lineHeight: "1.6",
                maxWidth: "400px",
              }}
              dangerouslySetInnerHTML={{ __html: description }}
            />
          )}

          {(link1Label || link2Label) && (
            <div style={{
              display: "flex",
              gap: "1.5rem",
              flexWrap: "wrap",
              justifyContent:
                pos.align === "center" ? "center" :
                pos.align === "flex-end" ? "flex-end" : "flex-start",
            }}>
              {link1Label && link1 && (
                <Link href={link1}>
                  <a
                    style={{
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      letterSpacing: "2px",
                      textTransform: "uppercase",
                      color: linkColor,
                      borderBottom: `1px solid ${linkColor}`,
                      paddingBottom: "2px",
                    }}
                    dangerouslySetInnerHTML={{ __html: link1Label }}
                  />
                </Link>
              )}
              {link2Label && link2 && (
                <Link href={link2}>
                  <a
                    style={{
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      letterSpacing: "2px",
                      textTransform: "uppercase",
                      color: linkColor,
                      borderBottom: `1px solid ${linkColor}`,
                      paddingBottom: "2px",
                    }}
                    dangerouslySetInnerHTML={{ __html: link2Label }}
                  />
                </Link>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// ─── Ana Komponent ────────────────────────────────────────────────────────────
const EditorialSplit: React.FC<EditorialSplitProps> = (props) => {
  useEffect(() => {
    console.log("📋 [editorial-split] props:", props);
  }, [props]);

  const sv = (val: any, fb: number): number => {
    if (typeof val === "number") return val;
    if (val && typeof val === "object" && val.value !== undefined) return val.value;
    return fb;
  };

  const heightVh = sv(props.componentHeight, 80);
  const gapVal   = sv(props.gap, 0);

  return (
    <section className="w-full overflow-hidden">
      <div
        className="flex flex-col lg:flex-row relative left-1/2 -translate-x-1/2"
        style={{
          height: `${heightVh}vh`,
          gap: `${gapVal}px`,
          width: "100vw", // Breakout width
        }}
      >
        {/* SOL PANEL */}
        <Panel
          image={props.leftImage}
          videoUrl={props.leftVideoUrl}
          title={props.leftTitle}
          titleColor={props.leftTitleColor}
          description={props.leftDescription}
          descriptionColor={props.leftDescriptionColor}
          textPosition={props.leftTextPosition}
          link1Label={props.leftLink1Label}
          link1={props.leftLink1}
          link2Label={props.leftLink2Label}
          link2={props.leftLink2}
          linkColor={props.leftLinkColor}
          bgColor={props.leftBgColor}
        />

        {/* SAĞ PANEL */}
        <Panel
          image={props.rightImage}
          videoUrl={props.rightVideoUrl}
          title={props.rightTitle}
          titleColor={props.rightTitleColor}
          description={props.rightDescription}
          descriptionColor={props.rightDescriptionColor}
          textPosition={props.rightTextPosition}
          link1Label={props.rightLink1Label}
          link1={props.rightLink1}
          link2Label={props.rightLink2Label}
          link2={props.rightLink2}
          linkColor={props.rightLinkColor}
          bgColor={props.rightBgColor}
        />
      </div>
    </section>
  );
};

export default EditorialSplit;