import React, { useState, useEffect } from "react";
import { LoginForm, RegisterForm, ForgotPasswordForm, useStore } from "@ikas/storefront";
import { observer } from "mobx-react-lite";

// ─── Shared Styles ────────────────────────────────────────────────────────────
const KInput: React.FC<{
  type?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  label: string;
  error?: string;
  rightEl?: React.ReactNode;
  autoFocus?: boolean;
  required?: boolean;
}> = ({ type = "text", value, onChange, placeholder, label, error, rightEl, autoFocus, required }) => (
  <div style={{ marginBottom: "12px" }}>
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
          {required && <span style={{ color: "#c0392b" }}> *</span>}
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
      {rightEl && <div style={{ paddingRight: "16px", flexShrink: 0 }}>{rightEl}</div>}
    </div>
    {error && (
      <p style={{ fontSize: "11px", color: "#c0392b", marginTop: "4px", paddingLeft: "2px" }}>
        {error}
      </p>
    )}
  </div>
);

const KSelect: React.FC<{
  value: string;
  onChange: (v: string) => void;
  label: string;
  options: { value: string; label: string }[];
}> = ({ value, onChange, label, options }) => (
  <div style={{ marginBottom: "12px" }}>
    <div style={{ border: "1px solid #d0d0d0", backgroundColor: "#f5f5f5", position: "relative" }}>
      <label style={{ display: "block", fontSize: "11px", color: "#888", padding: "8px 16px 2px" }}>
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: "100%",
          background: "none",
          border: "none",
          outline: "none",
          fontSize: "14px",
          color: value ? "#1a1a1a" : "#aaa",
          padding: "2px 40px 10px 16px",
          appearance: "none",
          cursor: "pointer",
        }}
      >
        <option value="">Seçiniz</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2"
        style={{ position: "absolute", right: "16px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </div>
  </div>
);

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

const DobSelect: React.FC<{
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}> = ({ label, value, onChange, options }) => (
  <div style={{ flex: 1, border: "1px solid #d0d0d0", backgroundColor: "#f5f5f5", position: "relative" }}>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{
        width: "100%",
        background: "none",
        border: "none",
        outline: "none",
        fontSize: "13px",
        color: value ? "#1a1a1a" : "#aaa",
        padding: "14px 32px 14px 12px",
        appearance: "none",
        cursor: "pointer",
      }}
    >
      <option value="">{label}</option>
      {options.map((o) => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2"
      style={{ position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
      <polyline points="6 9 12 15 18 9" />
    </svg>
  </div>
);

const KCheckbox: React.FC<{ checked: boolean; onChange: (v: boolean) => void; label: string }> = ({ checked, onChange, label }) => (
  <label style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer", fontSize: "13px", color: "#1a1a1a", userSelect: "none" }}>
    <span
      style={{
        width: "18px", height: "18px", flexShrink: 0,
        border: "1px solid #c0c0c0",
        backgroundColor: checked ? "#1a1a1a" : "#fff",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}
      onClick={() => onChange(!checked)}
    >
      {checked && (
        <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
          <polyline points="1.5,6 4.5,9 10.5,3" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </span>
    {label}
  </label>
);

const Alert: React.FC<{ text: string; status: "error" | "success" }> = ({ text, status }) => (
  <div
    style={{
      padding: "12px 16px",
      marginBottom: "16px",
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

// ─── Login View ───────────────────────────────────────────────────────────────
type ViewType = "login" | "register" | "forgot-password";

const LoginView: React.FC<{
  onSwitchToRegister: (email: string) => void;
  onSwitchToForgotPassword: () => void;
  onSuccess: () => void;
}> = observer(({ onSwitchToRegister, onSwitchToForgotPassword, onSuccess }) => {
  const store = useStore();
  const [form] = useState(() => new LoginForm({
    message: {
      requiredRule: "Bu alan zorunludur.",
      emailRule: "Geçerli bir e-posta adresi giriniz.",
      minRule: "Şifre en az 6 karakter olmalıdır.",
    },
  }));
  const [step, setStep] = useState<"email" | "password">("email");
  const [isPending, setPending] = useState(false);
  const [alert, setAlert] = useState<{ text: string; status: "error" | "success" } | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const onContinue = async () => {
    if (!form.email) { setAlert({ status: "error", text: "E-posta adresinizi giriniz." }); return; }
    if (isPending) return;
    setPending(true);
    setAlert(null);
    try {
      const exists = await store.customerStore.checkEmail(form.email);
      if (!exists) {
        onSwitchToRegister(form.email);
        return;
      }
      setStep("password");
    } catch {
      setAlert({ status: "error", text: "Bir hata oluştu. Lütfen tekrar deneyin." });
    } finally {
      setPending(false);
    }
  };

  const onSubmit = async () => {
    if (isPending) return;
    setPending(true);
    setAlert(null);
    try {
      const res = await form.login();
      if (!res.isSuccess) {
        setAlert({ status: "error", text: "E-posta veya şifre hatalı. Lütfen tekrar deneyin." });
        return;
      }
      onSuccess();
    } catch {
      setAlert({ status: "error", text: "Giriş yapılırken bir hata oluştu." });
    } finally {
      setPending(false);
    }
  };

  return (
    <div style={{ padding: "0 0 32px" }}>
      {/* Tabs */}
      <div style={{ display: "flex", borderBottom: "1px solid #e0e0e0", marginBottom: "28px" }}>
        <div style={{ padding: "14px 0", marginRight: "32px", fontSize: "13px", fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase", color: "#1a1a1a", borderBottom: "2px solid #1a1a1a" }}>
          Log In
        </div>
        <button
          onClick={() => onSwitchToRegister("")}
          style={{ padding: "14px 0", fontSize: "13px", fontWeight: 400, letterSpacing: "2px", textTransform: "uppercase", color: "#999", background: "none", border: "none", cursor: "pointer" }}
        >
          Register
        </button>
      </div>

      {alert && <Alert text={alert.text} status={alert.status} />}

      {step === "email" ? (
        <>
          <form onSubmit={(e) => { e.preventDefault(); onContinue(); }}>
            <KInput
              type="email"
              value={form.email || ""}
              onChange={(v) => form.onEmailChange(v)}
              placeholder=" "
              label="Email *"
              autoFocus
              error={(form as any).emailErrorMessage || undefined}
            />
            <button
              type="submit"
              disabled={isPending}
              style={{
                width: "100%", padding: "18px",
                backgroundColor: isPending ? "#666" : "#1a1a1a",
                color: "#fff", border: "none",
                cursor: isPending ? "not-allowed" : "pointer",
                fontSize: "12px", fontWeight: 700, letterSpacing: "3px",
                textTransform: "uppercase", marginTop: "8px",
              }}
            >
              {isPending ? "..." : "Continue"}
            </button>
          </form>

          <div style={{ marginTop: "40px", paddingTop: "28px", borderTop: "1px solid #f0f0f0" }}>
            <p style={{ fontSize: "13px", fontWeight: 700, color: "#1a1a1a", marginBottom: "14px", lineHeight: "1.5" }}>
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
                <li key={item} style={{ fontSize: "13px", color: "#555", padding: "4px 0", paddingLeft: "14px", position: "relative", lineHeight: "1.5" }}>
                  <span style={{ position: "absolute", left: 0, top: "9px", width: "4px", height: "4px", borderRadius: "50%", backgroundColor: "#555" }} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </>
      ) : (
        <>
          <button
            type="button"
            onClick={() => { setStep("email"); setAlert(null); }}
            style={{ display: "flex", alignItems: "center", gap: "6px", background: "none", border: "none", cursor: "pointer", fontSize: "13px", color: "#666", padding: 0, marginBottom: "20px", textDecoration: "underline" }}
          >
            ← {form.email}
          </button>

          <form onSubmit={(e) => { e.preventDefault(); onSubmit(); }}>
            <KInput
              type={showPassword ? "text" : "password"}
              value={(form as any).password || ""}
              onChange={(v) => (form as any).onPasswordChange(v)}
              placeholder=" "
              label="Password *"
              autoFocus
              error={(form as any).passwordErrorMessage || undefined}
              rightEl={<EyeIcon show={showPassword} onClick={() => setShowPassword((p) => !p)} />}
            />
            <button
              type="submit"
              disabled={isPending}
              style={{
                width: "100%", padding: "18px",
                backgroundColor: isPending ? "#666" : "#1a1a1a",
                color: "#fff", border: "none",
                cursor: isPending ? "not-allowed" : "pointer",
                fontSize: "12px", fontWeight: 700, letterSpacing: "3px",
                textTransform: "uppercase", marginTop: "8px",
              }}
            >
              {isPending ? "..." : "Log In"}
            </button>
          </form>

          <div style={{ marginTop: "16px", textAlign: "center" }}>
            <button
              onClick={onSwitchToForgotPassword}
              style={{ background: "none", border: "none", cursor: "pointer", fontSize: "12px", color: "#666", textDecoration: "underline" }}
            >
              Şifremi Unuttum
            </button>
          </div>
        </>
      )}
    </div>
  );
});

// ─── Register View ─────────────────────────────────────────────────────────────
const RegisterView: React.FC<{
  initialEmail?: string;
  onSwitchToLogin: () => void;
  onSuccess: () => void;
}> = observer(({ initialEmail, onSwitchToLogin, onSuccess }) => {
  const [form] = useState(() => {
    const f = new RegisterForm({
      message: {
        requiredRule: "Bu alan zorunludur.",
        emailRule: "Geçerli bir e-posta adresi giriniz.",
        minRule: "Şifre en az 6 karakter olmalıdır.",
        phoneRule: "Geçerli bir telefon numarası giriniz.",
      },
    });
    if (initialEmail) f.onEmailChange(initialEmail);
    return f;
  });

  const [isPending, setPending] = useState(false);
  const [alert, setAlert] = useState<{ text: string; status: "error" | "success" } | null>(null);
  const [marketingAccepted, setMarketingAccepted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);
  const [confirmError, setConfirmError] = useState("");

  const onSubmit = async () => {
    if (isPending) return;
    // Client-side confirm check
    if (form.password !== confirmPassword) {
      setConfirmError("Şifreler eşleşmiyor.");
      return;
    }
    setConfirmError("");
    form.isMarketingAccepted = marketingAccepted;
    setPending(true);
    setAlert(null);
    try {
      const res = await form.register();
      if (!res.isSuccess) {
        setAlert({ status: "error", text: "Kayıt olunamadı. Lütfen bilgilerinizi kontrol edin." });
        return;
      }
      onSuccess();
    } catch {
      setAlert({ status: "error", text: "Kayıt sırasında bir hata oluştu. Lütfen tekrar deneyin." });
    } finally {
      setPending(false);
    }
  };

  return (
    <div style={{ padding: "0 0 32px" }}>
      {/* Tabs */}
      <div style={{ display: "flex", borderBottom: "1px solid #e0e0e0", marginBottom: "28px" }}>
        <button
          onClick={onSwitchToLogin}
          style={{ padding: "14px 0", marginRight: "32px", fontSize: "13px", fontWeight: 400, letterSpacing: "2px", textTransform: "uppercase", color: "#999", background: "none", border: "none", cursor: "pointer" }}
        >
          Log In
        </button>
        <div style={{ padding: "14px 0", fontSize: "13px", fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase", color: "#1a1a1a", borderBottom: "2px solid #1a1a1a" }}>
          Register
        </div>
      </div>

      {alert && <Alert text={alert.text} status={alert.status} />}

      <form onSubmit={(e) => { e.preventDefault(); onSubmit(); }}>
        <KInput type="email" value={form.email || ""} onChange={(v) => form.onEmailChange(v)} label="Email" required error={form.emailErrorMessage || undefined} />
        <KInput value={form.firstName || ""} onChange={(v) => form.onFirstNameChange(v)} label="First name" required error={form.firstNameErrorMessage || undefined} />
        <KInput value={form.lastName || ""} onChange={(v) => form.onLastNameChange(v)} label="Last name" required error={form.lastNameErrorMessage || undefined} />
        <KInput type="tel" value={form.phone || ""} onChange={(v) => form.onPhoneChange(v)} label="Phone" required error={form.phoneErrorMessage || undefined} />
        <KInput
          type={showPassword ? "text" : "password"}
          value={form.password || ""}
          onChange={(v) => form.onPasswordChange(v)}
          label="Password"
          required
          error={form.passwordErrorMessage || undefined}
          rightEl={<EyeIcon show={showPassword} onClick={() => setShowPassword((p) => !p)} />}
        />
        <KInput
          type={showConfirm ? "text" : "password"}
          value={confirmPassword}
          onChange={(v) => { setConfirmPassword(v); if (confirmError) setConfirmError(""); }}
          label="Confirm Password"
          required
          error={confirmError || undefined}
          rightEl={<EyeIcon show={showConfirm} onClick={() => setShowConfirm((p) => !p)} />}
        />

        {/* Marketing */}
        <div style={{ marginBottom: "24px", marginTop: "8px" }}>
          <p style={{ fontSize: "12px", color: "#1a1a1a", lineHeight: "1.6", marginBottom: "12px" }}>
            I would like to receive communications about products, services, and events, which may be personalized (I can unsubscribe at any time):
          </p>
          <KCheckbox checked={marketingAccepted} onChange={setMarketingAccepted} label="Email / Mobile" />
        </div>

        <button
          type="submit"
          disabled={isPending}
          style={{
            width: "100%", padding: "18px",
            backgroundColor: isPending ? "#666" : "#1a1a1a",
            color: "#fff", border: "none",
            cursor: isPending ? "not-allowed" : "pointer",
            fontSize: "12px", fontWeight: 700, letterSpacing: "3px",
            textTransform: "uppercase",
          }}
        >
          {isPending ? "..." : "Create Account"}
        </button>

        <p style={{ fontSize: "11px", color: "#888", lineHeight: "1.6", marginTop: "16px", textAlign: "center" }}>
          By clicking "CREATE AN ACCOUNT," I declare that I am at least 18 years old, have read and understood the{" "}
          <span style={{ textDecoration: "underline", cursor: "pointer" }}>Personal Data Protection Policy</span>. I also accept the{" "}
          <span style={{ textDecoration: "underline", cursor: "pointer" }}>General Terms and Conditions</span>.
        </p>
      </form>
    </div>
  );
});

// ─── Forgot Password View ──────────────────────────────────────────────────────
const ForgotPasswordView: React.FC<{
  onSwitchToLogin: () => void;
}> = observer(({ onSwitchToLogin }) => {
  const store = useStore();
  const [form] = useState(() => new ForgotPasswordForm({
    message: {
      requiredRule: "Bu alan zorunludur.",
      emailRule: "Geçerli bir e-posta adresi giriniz.",
    },
  }));
  const [isPending, setPending] = useState(false);
  const [alert, setAlert] = useState<{ text: string; status: "error" | "success" } | null>(null);
  const [isSuccess, setSuccess] = useState(false);

  const onSubmit = async () => {
    if (isPending) return;
    if (!form.email) { setAlert({ status: "error", text: "E-posta adresinizi giriniz." }); return; }
    setPending(true);
    setAlert(null);
    try {
      const exists = await store.customerStore.checkEmail(form.email);
      if (!exists) {
        setAlert({ status: "error", text: "Bu e-posta adresine kayıtlı hesap bulunamadı." });
        return;
      }
      const res = await form.submit();
      if (!res.isSuccess) {
        setAlert({ status: "error", text: "İşlem sırasında bir hata oluştu. Lütfen tekrar deneyin." });
        return;
      }
      setSuccess(true);
    } catch {
      setAlert({ status: "error", text: "Bir hata oluştu. Lütfen tekrar deneyin." });
    } finally {
      setPending(false);
    }
  };

  return (
    <div style={{ padding: "0 0 32px" }}>
      <button
        onClick={onSwitchToLogin}
        style={{ display: "flex", alignItems: "center", gap: "6px", background: "none", border: "none", cursor: "pointer", fontSize: "13px", color: "#666", padding: 0, marginBottom: "24px", textDecoration: "underline" }}
      >
        ← Log In
      </button>

      <p style={{ fontSize: "13px", fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase", color: "#1a1a1a", marginBottom: "16px" }}>
        Şifremi Unuttum
      </p>

      {isSuccess ? (
        <div>
          <div style={{ padding: "16px", backgroundColor: "#f0faf4", border: "1px solid #a8d8b8", fontSize: "13px", color: "#27ae60", lineHeight: "1.6", marginBottom: "24px" }}>
            Şifre sıfırlama bağlantısı e-posta adresinize gönderildi. Lütfen e-postanızı kontrol edin.
          </div>
          <button
            onClick={onSwitchToLogin}
            style={{ display: "block", width: "100%", textAlign: "center", fontSize: "12px", color: "#1a1a1a", textDecoration: "underline", background: "none", border: "none", cursor: "pointer" }}
          >
            Giriş sayfasına dön
          </button>
        </div>
      ) : (
        <>
          <p style={{ fontSize: "13px", color: "#666", lineHeight: "1.6", marginBottom: "20px" }}>
            E-posta adresinizi girin, şifre sıfırlama bağlantısı göndereceğiz.
          </p>
          {alert && <Alert text={alert.text} status={alert.status} />}
          <form onSubmit={(e) => { e.preventDefault(); onSubmit(); }}>
            <KInput
              type="email"
              value={form.email || ""}
              onChange={(v) => form.onEmailChange(v)}
              label="Email *"
              autoFocus
            />
            <button
              type="submit"
              disabled={isPending}
              style={{
                width: "100%", padding: "18px",
                backgroundColor: isPending ? "#666" : "#1a1a1a",
                color: "#fff", border: "none",
                cursor: isPending ? "not-allowed" : "pointer",
                fontSize: "12px", fontWeight: 700, letterSpacing: "3px",
                textTransform: "uppercase", marginTop: "8px",
              }}
            >
              {isPending ? "..." : "Gönder"}
            </button>
          </form>
        </>
      )}
    </div>
  );
});

// ─── Main AccountDrawer ────────────────────────────────────────────────────────
interface AccountDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const AccountDrawer: React.FC<AccountDrawerProps> = observer(({ isOpen, onClose }) => {
  const [view, setView] = useState<ViewType>("login");
  const [registrationEmail, setRegistrationEmail] = useState("");

  // ESC ile kapat
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => { if (e.key === "Escape" && isOpen) onClose(); };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  // Body scroll
  useEffect(() => {
    if (isOpen) { document.body.style.overflow = "hidden"; }
    else { document.body.style.overflow = ""; }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  // Drawer kapanınca view'i sıfırla
  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => { setView("login"); setRegistrationEmail(""); }, 300);
    }
  }, [isOpen]);

  const handleSwitchToRegister = (email: string) => {
    setRegistrationEmail(email);
    setView("register");
  };

  const handleSuccess = () => {
    onClose();
    // Sayfayı yenile — IKAS store MobX güncellemesi için
    window.location.reload();
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        style={{
          position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: "rgba(0,0,0,0.5)",
          zIndex: 9998,
          animation: "fadeIn 0.3s ease",
        }}
      />

      {/* Drawer */}
      <div
        style={{
          position: "fixed", top: 0, right: 0, bottom: 0,
          width: "420px", maxWidth: "100%",
          backgroundColor: "#fff",
          zIndex: 9999,
          display: "flex", flexDirection: "column",
          boxShadow: "-4px 0 20px rgba(0,0,0,0.1)",
          animation: "slideInRight 0.3s ease",
          overflowY: "auto",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "24px 32px 20px",
            borderBottom: "1px solid #e8e8e8",
            flexShrink: 0,
          }}
        >
          <h2 style={{ fontSize: "14px", fontWeight: 700, letterSpacing: "3px", textTransform: "uppercase", color: "#1a1a1a", margin: 0 }}>
            My Account
          </h2>
          <button
            onClick={onClose}
            aria-label="Close"
            style={{ background: "none", border: "none", cursor: "pointer", padding: "4px", display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div style={{ flex: 1, padding: "28px 32px", minHeight: 0 }}>
          {view === "login" && (
            <LoginView
              onSwitchToRegister={handleSwitchToRegister}
              onSwitchToForgotPassword={() => setView("forgot-password")}
              onSuccess={handleSuccess}
            />
          )}
          {view === "register" && (
            <RegisterView
              initialEmail={registrationEmail}
              onSwitchToLogin={() => setView("login")}
              onSuccess={handleSuccess}
            />
          )}
          {view === "forgot-password" && (
            <ForgotPasswordView
              onSwitchToLogin={() => setView("login")}
            />
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideInRight { from { transform: translateX(100%); } to { transform: translateX(0); } }
      `}</style>
    </>
  );
});

export default AccountDrawer;
