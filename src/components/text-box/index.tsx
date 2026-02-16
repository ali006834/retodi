import { observer } from "mobx-react-lite";
import { TextBoxProps } from "../__generated__/types";
import React from "react";

const TextBox: React.FC<TextBoxProps> = (props) => {
  const text = props.text;
  const textColor = props.textColor || "#000000";
  const fontSize = props.fontSize?.value || 16;
  const textAlign = props.textAlign || "center";
  const uppercase = props.uppercase !== false;
  const bgColor = props.bgColor || "transparent";
  const height = props.height?.value || 0;
  const paddingX = props.paddingX?.value || 20;
  const paddingY = props.paddingY?.value || 20;
  const letterSpacing = props.letterSpacing?.value || 0;
  const lineHeight = props.lineHeight?.value || 0;

  // Enum → CSS text-align
  const getTextAlign = (): string => {
    const val = String(textAlign).trim().toLowerCase();
    if (val.includes("left")) return "left";
    if (val.includes("right")) return "right";
    return "center";
  };

  if (!text) return null;

  return (
    <div
      style={{
        width: "100%",
        minHeight: height > 0 ? `${height}px` : undefined,
        backgroundColor: bgColor,
        padding: `${paddingY}px ${paddingX}px`,
        textAlign: getTextAlign() as any,
      }}
    >
      <div
        style={{
          color: textColor,
          fontSize: `${fontSize}px`,
          fontWeight: 700,
          textTransform: uppercase ? "uppercase" : "none",
          letterSpacing: letterSpacing > 0 ? `${letterSpacing}px` : undefined,
          lineHeight: lineHeight > 0 ? `${lineHeight}px` : undefined,
        }}
        dangerouslySetInnerHTML={{ __html: text }}
      />
    </div>
  );
};

export default observer(TextBox);
