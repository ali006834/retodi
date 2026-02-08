import { observer } from "mobx-react-lite";
import { toJS } from "mobx";
import { Link } from "@ikas/storefront";
import { FooterProps } from "../__generated__/types";

const Footer: React.FC<FooterProps> = (props) => {
  console.log("=== FOOTER PROPS ===", toJS(props));

  const bgColor = props.bgColor || "#ffffff";
  const textColor = props.textColor || "#000000";

  return (
    <footer
      className="w-full py-16 px-6 md:px-16"
      style={{ backgroundColor: bgColor, color: textColor }}
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Top Section - 4 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-16 border-b border-gray-100">
          {/* Newsletter */}
          {props.showNewsletter !== false && (
            <div>
              {props.newsletterTitle && (
                <h3 className="text-[11px] uppercase tracking-[0.15em] mb-6 font-normal">
                  {props.newsletterTitle}
                </h3>
              )}
              <input
                type="email"
                placeholder={props.newsletterPlaceholder || "Email"}
                className="w-full px-0 py-2 text-sm border-0 border-b border-gray-200 focus:outline-none focus:border-gray-400 bg-transparent"
              />
              <p className="text-[11px] text-gray-400 mt-2">Mandatory</p>
            </div>
          )}

          {/* Customer Service */}
          <div>
            {props.customerServiceTitle && (
              <h3 className="text-[11px] uppercase tracking-[0.15em] mb-6 font-normal">
                {props.customerServiceTitle}
              </h3>
            )}
            {props.customerServiceLabel && props.customerServiceLink && (
              <Link href={props.customerServiceLink.href || "/"}>
                <a className="text-[13px] flex items-center gap-2 hover:opacity-70">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                  {props.customerServiceLabel}
                </a>
              </Link>
            )}
          </div>

          {/* Track Order */}
          {props.showTrackOrder !== false && (
            <div>
              {props.trackOrderTitle && (
                <h3 className="text-[11px] uppercase tracking-[0.15em] mb-6 font-normal">
                  {props.trackOrderTitle}
                </h3>
              )}
              <input
                type="text"
                placeholder={props.trackOrderPlaceholder || "Order Number"}
                className="w-full px-0 py-2 text-sm border-0 border-b border-gray-200 focus:outline-none focus:border-gray-400 bg-transparent"
              />
              <p className="text-[11px] text-gray-400 mt-2">Mandatory</p>
            </div>
          )}

          {/* Assistance */}
          <div>
            {props.assistanceTitle && (
              <h3 className="text-[11px] uppercase tracking-[0.15em] mb-6 font-normal">
                {props.assistanceTitle}
              </h3>
            )}
            <div className="flex flex-col gap-3">
              {props.assistanceLink1Label && props.assistanceLink1 && (
                <Link href={props.assistanceLink1.href || "/"}>
                  <a className="text-[13px] hover:opacity-70">
                    {props.assistanceLink1Label}
                  </a>
                </Link>
              )}
              {props.assistanceLink2Label && props.assistanceLink2 && (
                <Link href={props.assistanceLink2.href || "/"}>
                  <a className="text-[13px] hover:opacity-70">
                    {props.assistanceLink2Label}
                  </a>
                </Link>
              )}
              {props.assistanceLink3Label && props.assistanceLink3 && (
                <Link href={props.assistanceLink3.href || "/"}>
                  <a className="text-[13px] hover:opacity-70">
                    {props.assistanceLink3Label}
                  </a>
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Section - 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-16">
          {/* About Kenzo */}
          <div>
            {props.aboutTitle && (
              <h3 className="text-[11px] uppercase tracking-[0.15em] mb-6 font-normal">
                {props.aboutTitle}
              </h3>
            )}
            <div className="flex flex-col gap-3">
              {props.aboutLink1Label && props.aboutLink1 && (
                <Link href={props.aboutLink1.href || "/"}>
                  <a className="text-[13px] hover:opacity-70">
                    {props.aboutLink1Label}
                  </a>
                </Link>
              )}
              {props.aboutLink2Label && props.aboutLink2 && (
                <Link href={props.aboutLink2.href || "/"}>
                  <a className="text-[13px] hover:opacity-70">
                    {props.aboutLink2Label}
                  </a>
                </Link>
              )}
              {props.aboutLink3Label && props.aboutLink3 && (
                <Link href={props.aboutLink3.href || "/"}>
                  <a className="text-[13px] hover:opacity-70">
                    {props.aboutLink3Label}
                  </a>
                </Link>
              )}
              {props.aboutLink4Label && props.aboutLink4 && (
                <Link href={props.aboutLink4.href || "/"}>
                  <a className="text-[13px] hover:opacity-70">
                    {props.aboutLink4Label}
                  </a>
                </Link>
              )}
              {props.aboutLink5Label && props.aboutLink5 && (
                <Link href={props.aboutLink5.href || "/"}>
                  <a className="text-[13px] hover:opacity-70">
                    {props.aboutLink5Label}
                  </a>
                </Link>
              )}
              {props.aboutLink6Label && props.aboutLink6 && (
                <Link href={props.aboutLink6.href || "/"}>
                  <a className="text-[13px] hover:opacity-70">
                    {props.aboutLink6Label}
                  </a>
                </Link>
              )}
            </div>
          </div>

          {/* Social Media */}
          <div>
            {props.socialTitle && (
              <h3 className="text-[11px] uppercase tracking-[0.15em] mb-6 font-normal">
                {props.socialTitle}
              </h3>
            )}
            <div className="grid grid-cols-6 gap-4 max-w-[240px]">
              {props.instagramUrl && (
                <a
                  href={props.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-70"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
              )}
              {props.facebookUrl && (
                <a
                  href={props.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-70"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
              )}
              {props.xUrl && (
                <a
                  href={props.xUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-70"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
              )}
              {props.youtubeUrl && (
                <a
                  href={props.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-70"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
                  </svg>
                </a>
              )}
              {props.tiktokUrl && (
                <a
                  href={props.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-70"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                  </svg>
                </a>
              )}
              {props.pinterestUrl && (
                <a
                  href={props.pinterestUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-70"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M8 12a6 6 0 0 0 12 0 6 6 0 0 0-12 0z" />
                    <path d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10a9.96 9.96 0 0 1-6.366-2.288l1.372-5.197c.245.47.695.785 1.214.785 1.598 0 2.853-1.476 2.853-3.3 0-1.823-1.255-3.3-2.853-3.3-.637 0-1.234.193-1.709.525" />
                  </svg>
                </a>
              )}
            </div>
          </div>

          {/* Stores */}
          <div>
            {props.storesTitle && (
              <h3 className="text-[11px] uppercase tracking-[0.15em] mb-6 font-normal">
                {props.storesTitle}
              </h3>
            )}
            {props.storesLabel && props.storesLink && (
              <Link href={props.storesLink.href || "/"}>
                <a className="text-[13px] hover:opacity-70 underline underline-offset-4">
                  {props.storesLabel}
                </a>
              </Link>
            )}
          </div>
        </div>

        {/* Copyright */}
        {props.copyrightText && (
          <div className="mt-16 pt-8 border-t border-gray-100">
            <p className="text-[11px] text-gray-400">{props.copyrightText}</p>
          </div>
        )}
      </div>
    </footer>
  );
};

export default observer(Footer);
