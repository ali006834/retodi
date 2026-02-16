import React from "react";
import { Link } from "@ikas/storefront";
import useForgotPassword from "./useForgotPassword";

const ForgotPasswordComponent: React.FC = () => {
  const { form, isPending, formAlert, isSuccess, onFormSubmit } = useForgotPassword();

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
            }}
          >
            My Account
          </h1>
        </div>

        <p
          style={{
            fontSize: "13px",
            fontWeight: 700,
            letterSpacing: "2px",
            textTransform: "uppercase",
            color: "#1a1a1a",
            marginBottom: "16px",
          }}
        >
          Şifremi Unuttum
        </p>

        {isSuccess ? (
          /* Success state */
          <div>
            <div
              style={{
                padding: "16px",
                backgroundColor: "#f0faf4",
                border: "1px solid #a8d8b8",
                fontSize: "13px",
                color: "#27ae60",
                lineHeight: "1.6",
                marginBottom: "24px",
              }}
            >
              Şifre sıfırlama bağlantısı e-posta adresinize gönderildi.
              Lütfen e-postanızı kontrol edin.
            </div>
            <Link href="/account/login">
              <a
                style={{
                  display: "block",
                  textAlign: "center",
                  fontSize: "12px",
                  color: "#1a1a1a",
                  textDecoration: "underline",
                  letterSpacing: "0.3px",
                }}
              >
                Giriş sayfasına dön
              </a>
            </Link>
          </div>
        ) : (
          <>
            <p
              style={{
                fontSize: "13px",
                color: "#666",
                lineHeight: "1.6",
                marginBottom: "24px",
              }}
            >
              E-posta adresinizi girin, şifre sıfırlama bağlantısı göndereceğiz.
            </p>

            {/* Alert */}
            {formAlert && (
              <div
                style={{
                  padding: "12px 16px",
                  marginBottom: "20px",
                  backgroundColor: formAlert.status === "error" ? "#fdf2f2" : "#f0faf4",
                  border: `1px solid ${formAlert.status === "error" ? "#e8c5c5" : "#a8d8b8"}`,
                  fontSize: "13px",
                  color: formAlert.status === "error" ? "#c0392b" : "#27ae60",
                  lineHeight: "1.5",
                }}
              >
                {formAlert.text}
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                onFormSubmit();
              }}
            >
              {/* Email input */}
              <div style={{ marginBottom: "16px" }}>
                <div
                  style={{
                    border: "1px solid #d0d0d0",
                    backgroundColor: "#f5f5f5",
                  }}
                >
                  <label
                    style={{
                      display: "block",
                      fontSize: "11px",
                      color: "#888",
                      padding: "8px 16px 2px",
                    }}
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    value={form.email || ""}
                    autoFocus
                    onChange={(e) => form.onEmailChange(e.target.value)}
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
              </div>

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
                }}
              >
                {isPending ? "..." : "Gönder"}
              </button>
            </form>

            <div style={{ marginTop: "24px", textAlign: "center" }}>
              <Link href="/account/login">
                <a
                  style={{
                    fontSize: "12px",
                    color: "#666",
                    textDecoration: "underline",
                  }}
                >
                  ← Giriş sayfasına dön
                </a>
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ForgotPasswordComponent;
