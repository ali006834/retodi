import React from "react";
import { Link } from "@ikas/storefront";
import { useRouter } from "next/router";
import useRegister from "./useRegister";

// ─── Input ────────────────────────────────────────────────────────────────────
const KInput: React.FC<{
  type?: string;
  value: string;
  onChange: (v: string) => void;
  label: string;
  error?: string;
  rightEl?: React.ReactNode;
  required?: boolean;
}> = ({ type = "text", value, onChange, label, error, rightEl, required }) => (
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
          onChange={(e) => onChange(e.target.value)}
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

// ─── Select ───────────────────────────────────────────────────────────────────
const KSelect: React.FC<{
  value: string;
  onChange: (v: string) => void;
  label: string;
  options: { value: string; label: string }[];
}> = ({ value, onChange, label, options }) => (
  <div style={{ marginBottom: "12px" }}>
    <div
      style={{
        border: "1px solid #d0d0d0",
        backgroundColor: "#f5f5f5",
        position: "relative",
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
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <svg
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#888"
        strokeWidth="2"
        style={{
          position: "absolute",
          right: "16px",
          top: "50%",
          transform: "translateY(-50%)",
          pointerEvents: "none",
        }}
      >
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </div>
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

// ─── DOB Select ───────────────────────────────────────────────────────────────
const DobSelect: React.FC<{
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}> = ({ label, value, onChange, options }) => (
  <div
    style={{
      flex: 1,
      border: "1px solid #d0d0d0",
      backgroundColor: "#f5f5f5",
      position: "relative",
    }}
  >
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
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
    <svg
      width="10"
      height="10"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#888"
      strokeWidth="2"
      style={{
        position: "absolute",
        right: "10px",
        top: "50%",
        transform: "translateY(-50%)",
        pointerEvents: "none",
      }}
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  </div>
);

// ─── Checkbox ─────────────────────────────────────────────────────────────────
const KCheckbox: React.FC<{
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}> = ({ checked, onChange, label }) => (
  <label
    style={{
      display: "flex",
      alignItems: "center",
      gap: "10px",
      cursor: "pointer",
      fontSize: "13px",
      color: "#1a1a1a",
      userSelect: "none",
    }}
  >
    <span
      style={{
        width: "18px",
        height: "18px",
        flexShrink: 0,
        border: "1px solid #c0c0c0",
        backgroundColor: checked ? "#1a1a1a" : "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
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
const RegisterComponent: React.FC = () => {
  const router = useRouter();
  const initialEmail = router.query.email as string | undefined;

  const {
    form,
    isPending,
    formAlert,
    marketingEmail,
    marketingMobile,
    setMarketingEmail,
    setMarketingMobile,
    onFormSubmit,
  } = useRegister(initialEmail);

  const [showPassword, setShowPassword] = React.useState(false);
  const [showConfirm, setShowConfirm] = React.useState(false);
  const [dobDay, setDobDay] = React.useState("");
  const [dobMonth, setDobMonth] = React.useState("");
  const [dobYear, setDobYear] = React.useState("");

  // DOB options
  const days = Array.from({ length: 31 }, (_, i) => ({
    value: String(i + 1).padStart(2, "0"),
    label: String(i + 1).padStart(2, "0"),
  }));
  const months = [
    { value: "01", label: "01" }, { value: "02", label: "02" },
    { value: "03", label: "03" }, { value: "04", label: "04" },
    { value: "05", label: "05" }, { value: "06", label: "06" },
    { value: "07", label: "07" }, { value: "08", label: "08" },
    { value: "09", label: "09" }, { value: "10", label: "10" },
    { value: "11", label: "11" }, { value: "12", label: "12" },
  ];
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 100 }, (_, i) => ({
    value: String(currentYear - i),
    label: String(currentYear - i),
  }));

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
          overflowY: "auto",
        }}
      >
        {/* Header */}
        <div style={{ marginBottom: "32px" }}>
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

        {/* Register title + back to login */}
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: "space-between",
            marginBottom: "24px",
          }}
        >
          <p
            style={{
              fontSize: "13px",
              fontWeight: 700,
              letterSpacing: "2px",
              textTransform: "uppercase",
              color: "#1a1a1a",
            }}
          >
            Register
          </p>
          <Link href="/account/login">
            <a
              style={{
                fontSize: "12px",
                color: "#555",
                textDecoration: "underline",
                letterSpacing: "0.3px",
              }}
            >
              I already have an account
            </a>
          </Link>
        </div>

        {/* Alert */}
        {formAlert && <Alert text={formAlert.text} status={formAlert.status} />}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onFormSubmit();
          }}
        >
          {/* Email */}
          <KInput
            type="email"
            value={(form as any).email || ""}
            onChange={(v) => form.onEmailChange(v)}
            label="Email"
            required
            error={(form as any).emailErrorMessage || undefined}
          />

          {/* Civility */}
          <KSelect
            value={(form as any).civility || ""}
            onChange={(v) => (form as any).onCivilityChange?.(v)}
            label="Civility"
            options={[
              { value: "MR", label: "Bay" },
              { value: "MS", label: "Bayan" },
            ]}
          />

          {/* First Name */}
          <KInput
            value={(form as any).firstName || ""}
            onChange={(v) => (form as any).onFirstNameChange(v)}
            label="First name"
            required
            error={(form as any).firstNameErrorMessage || undefined}
          />

          {/* Last Name */}
          <KInput
            value={(form as any).lastName || ""}
            onChange={(v) => (form as any).onLastNameChange(v)}
            label="Last name"
            required
            error={(form as any).lastNameErrorMessage || undefined}
          />

          {/* Phone */}
          <KInput
            type="tel"
            value={(form as any).phone || ""}
            onChange={(v) => (form as any).onPhoneChange(v)}
            label="Phone"
            required
            error={(form as any).phoneErrorMessage || undefined}
          />

          {/* Password */}
          <KInput
            type={showPassword ? "text" : "password"}
            value={(form as any).password || ""}
            onChange={(v) => (form as any).onPasswordChange(v)}
            label="Password"
            required
            error={(form as any).passwordErrorMessage || undefined}
            rightEl={
              <EyeIcon show={showPassword} onClick={() => setShowPassword((p) => !p)} />
            }
          />

          {/* Confirm Password */}
          <KInput
            type={showConfirm ? "text" : "password"}
            value={(form as any).passwordConfirm || ""}
            onChange={(v) => (form as any).onPasswordConfirmChange(v)}
            label="Confirm Password"
            required
            error={(form as any).passwordConfirmErrorMessage || undefined}
            rightEl={
              <EyeIcon show={showConfirm} onClick={() => setShowConfirm((p) => !p)} />
            }
          />

          {/* Date of Birth */}
          <div style={{ marginBottom: "20px" }}>
            <p
              style={{
                fontSize: "12px",
                color: "#888",
                marginBottom: "8px",
                letterSpacing: "0.3px",
              }}
            >
              Date of Birth
            </p>
            <div style={{ display: "flex", gap: "8px" }}>
              <DobSelect
                label="DD"
                value={dobDay}
                onChange={(v) => {
                  setDobDay(v);
                  if (v && dobMonth && dobYear) {
                    (form as any).onBirthDateChange?.(`${dobYear}-${dobMonth}-${v}`);
                  }
                }}
                options={days}
              />
              <DobSelect
                label="MM"
                value={dobMonth}
                onChange={(v) => {
                  setDobMonth(v);
                  if (dobDay && v && dobYear) {
                    (form as any).onBirthDateChange?.(`${dobYear}-${v}-${dobDay}`);
                  }
                }}
                options={months}
              />
              <DobSelect
                label="YYYY"
                value={dobYear}
                onChange={(v) => {
                  setDobYear(v);
                  if (dobDay && dobMonth && v) {
                    (form as any).onBirthDateChange?.(`${v}-${dobMonth}-${dobDay}`);
                  }
                }}
                options={years}
              />
            </div>
          </div>

          {/* Marketing consent */}
          <div style={{ marginBottom: "28px" }}>
            <p
              style={{
                fontSize: "12px",
                color: "#1a1a1a",
                lineHeight: "1.6",
                marginBottom: "16px",
              }}
            >
              I would like to receive communications about products, services, and events,
              which may be personalized (I can unsubscribe at any time):
            </p>
            <div style={{ display: "flex", gap: "32px" }}>
              <KCheckbox
                checked={marketingEmail}
                onChange={setMarketingEmail}
                label="Email"
              />
              <KCheckbox
                checked={marketingMobile}
                onChange={setMarketingMobile}
                label="Mobile"
              />
            </div>
          </div>

          {/* Submit */}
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
              transition: "background-color 0.2s",
            }}
          >
            {isPending ? "..." : "Create Account"}
          </button>

          {/* Privacy policy */}
          <p
            style={{
              fontSize: "11px",
              color: "#888",
              lineHeight: "1.6",
              marginTop: "20px",
              textAlign: "center",
            }}
          >
            By clicking "CREATE AN ACCOUNT," I declare that I am at least 18 years old,
            have read and understood the{" "}
            <span style={{ textDecoration: "underline", cursor: "pointer" }}>
              Personal Data Protection Policy
            </span>
            . I also accept the{" "}
            <span style={{ textDecoration: "underline", cursor: "pointer" }}>
              General Terms and Conditions
            </span>
            .
          </p>
        </form>
      </div>
    </div>
  );
};

export default RegisterComponent;
