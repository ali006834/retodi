import React from "react";
import { Link } from "@ikas/storefront";
import useLogin from "./useLogin";

// ─── Shared Input ─────────────────────────────────────────────────────────────
const KInput: React.FC<{
  type?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  label: string;
  error?: string;
  rightEl?: React.ReactNode;
  autoFocus?: boolean;
}> = ({ type = "text", value, onChange, placeholder, label, error, rightEl, autoFocus }) => (
  <div style={{ marginBottom: "16px" }}>
    <div
      style={{
        position: "relative",
        border: `1px solid ${error ? "#c0392b" : "#d0d0d0"}`,
        backgroundColor: "#f5f5f5",
        display: "flex",
        alignItems: "center",
      }}
    >
      <div style={{ flex: 1 }}>
        <label
          style={{
            display: "block",
            fontSize: "11px",
            color: error ? "#c0392b" : "#888",
            padding: "8px 16px 2px",
            letterSpacing: "0.3px",
          }}
        >
          {label}
        </label>
        <input
          type={type}
          value={value}
          autoFocus={autoFocus}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          style={{
            width: "100%",
            background: "none",
            border: "none",
            outline: "none",
            fontSize: "14px",
            color: "#1a1a1a",
            padding: "2px 16px 10px",
          }}
        />
      </div>
      {rightEl && (
        <div style={{ paddingRight: "16px", flexShrink: 0 }}>{rightEl}</div>
      )}
    </div>
    {error && (
      <p style={{ fontSize: "11px", color: "#c0392b", marginTop: "4px", paddingLeft: "2px" }}>
        {error}
      </p>
    )}
  </div>
);

// ─── Eye Icon ─────────────────────────────────────────────────────────────────
const EyeIcon: React.FC<{ show: boolean; onClick: () => void }> = ({ show, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    style={{ background: "none", border: "none", cursor: "pointer", padding: 0, lineHeight: 0 }}
  >
    {show ? (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="1.5">
        <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94" />
        <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19" />
        <line x1="1" y1="1" x2="23" y2="23" />
      </svg>
    ) : (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="1.5">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    )}
  </button>
);

// ─── Alert ─────────────────────────────────────────────────────────────────────
const Alert: React.FC<{ text: string; status: "error" | "success" }> = ({ text, status }) => (
  <div
    style={{
      padding: "12px 16px",
      marginBottom: "20px",
      backgroundColor: status === "error" ? "#fdf2f2" : "#f0faf4",
      border: `1px solid ${status === "error" ? "#e8c5c5" : "#a8d8b8"}`,
      fontSize: "13px",
      color: status === "error" ? "#c0392b" : "#27ae60",
      lineHeight: "1.5",
    }}
  >
    {text}
  </div>
);

// ─── Main Component ────────────────────────────────────────────────────────────
const LoginComponent: React.FC = () => {
  const { form, step, isPending, formAlert, onContinue, onFormSubmit, onBackToEmail } = useLogin();
  const [showPassword, setShowPassword] = React.useState(false);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f8f8f8",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "flex-end",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          minHeight: "100vh",
          backgroundColor: "#fff",
          padding: "48px 40px",
          boxShadow: "-4px 0 20px rgba(0,0,0,0.06)",
        }}
      >
        {/* Header */}
        <div style={{ marginBottom: "40px" }}>
          <h1
            style={{
              fontSize: "16px",
              fontWeight: 700,
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: "#1a1a1a",
              marginBottom: "0",
            }}
          >
            My Account
          </h1>
        </div>

        {/* Alert */}
        {formAlert && <Alert text={formAlert.text} status={formAlert.status} />}

        {/* ── STEP 1: Email ── */}
        {step === "email" && (
          <>
            <p
              style={{
                fontSize: "13px",
                fontWeight: 700,
                letterSpacing: "2px",
                textTransform: "uppercase",
                color: "#1a1a1a",
                marginBottom: "24px",
              }}
            >
              Log In
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                onContinue();
              }}
            >
              <KInput
                type="email"
                value={form.email || ""}
                onChange={(v) => form.onEmailChange(v)}
                placeholder=" "
                label="Email"
                autoFocus
                error={(form as any).emailErrorMessage || undefined}
              />

              <button
                type="submit"
                disabled={isPending}
                style={{
                  width: "100%",
                  padding: "18px",
                  backgroundColor: isPending ? "#666" : "#1a1a1a",
                  color: "#fff",
                  border: "none",
                  cursor: isPending ? "not-allowed" : "pointer",
                  fontSize: "12px",
                  fontWeight: 700,
                  letterSpacing: "3px",
                  textTransform: "uppercase",
                  marginTop: "8px",
                  transition: "background-color 0.2s",
                }}
              >
                {isPending ? "..." : "Continue"}
              </button>
            </form>

            {/* Register link */}
            <div style={{ marginTop: "32px", textAlign: "center" }}>
              <span style={{ fontSize: "13px", color: "#666" }}>
                Hesabınız yok mu?{" "}
              </span>
              <Link href="/account/register">
                <a
                  style={{
                    fontSize: "13px",
                    color: "#1a1a1a",
                    fontWeight: 600,
                    textDecoration: "underline",
                  }}
                >
                  Kayıt Ol
                </a>
              </Link>
            </div>

            {/* Benefits */}
            <div style={{ marginTop: "48px", paddingTop: "32px", borderTop: "1px solid #f0f0f0" }}>
              <p
                style={{
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "#1a1a1a",
                  marginBottom: "16px",
                  lineHeight: "1.5",
                }}
              >
                Benefit from a better experience with a KENZO account:
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {[
                  "Gain access to exclusive events",
                  "Manage your orders and returns",
                  "Create and save your wishlist",
                  "Save time during your purchases",
                  "Receive personalized recommendations",
                ].map((item) => (
                  <li
                    key={item}
                    style={{
                      fontSize: "13px",
                      color: "#555",
                      padding: "5px 0",
                      paddingLeft: "16px",
                      position: "relative",
                      lineHeight: "1.5",
                    }}
                  >
                    <span
                      style={{
                        position: "absolute",
                        left: 0,
                        top: "7px",
                        width: "5px",
                        height: "5px",
                        borderRadius: "50%",
                        backgroundColor: "#555",
                      }}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}

        {/* ── STEP 2: Password ── */}
        {step === "password" && (
          <>
            <p
              style={{
                fontSize: "13px",
                fontWeight: 700,
                letterSpacing: "2px",
                textTransform: "uppercase",
                color: "#1a1a1a",
                marginBottom: "8px",
              }}
            >
              Log In
            </p>

            {/* Back / email display */}
            <button
              type="button"
              onClick={onBackToEmail}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: "13px",
                color: "#666",
                padding: 0,
                marginBottom: "24px",
                textDecoration: "underline",
              }}
            >
              ← {form.email}
            </button>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                onFormSubmit();
              }}
            >
              <KInput
                type={showPassword ? "text" : "password"}
                value={(form as any).password || ""}
                onChange={(v) => (form as any).onPasswordChange(v)}
                placeholder=" "
                label="Password"
                autoFocus
                error={(form as any).passwordErrorMessage || undefined}
                rightEl={
                  <EyeIcon
                    show={showPassword}
                    onClick={() => setShowPassword((p) => !p)}
                  />
                }
              />

              <button
                type="submit"
                disabled={isPending}
                style={{
                  width: "100%",
                  padding: "18px",
                  backgroundColor: isPending ? "#666" : "#1a1a1a",
                  color: "#fff",
                  border: "none",
                  cursor: isPending ? "not-allowed" : "pointer",
                  fontSize: "12px",
                  fontWeight: 700,
                  letterSpacing: "3px",
                  textTransform: "uppercase",
                  marginTop: "8px",
                  transition: "background-color 0.2s",
                }}
              >
                {isPending ? "..." : "Log In"}
              </button>
            </form>

            {/* Forgot password */}
            <div style={{ marginTop: "16px", textAlign: "center" }}>
              <Link href="/account/forgot-password">
                <a
                  style={{
                    fontSize: "12px",
                    color: "#666",
                    textDecoration: "underline",
                    letterSpacing: "0.3px",
                  }}
                >
                  Şifremi Unuttum
                </a>
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default LoginComponent;
