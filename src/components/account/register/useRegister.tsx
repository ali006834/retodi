import { useState } from "react";
import { RegisterForm } from "@ikas/storefront";
import { useRouter } from "next/router";

export type FormAlert = {
  status: "error" | "success";
  text: string;
};

export default function useRegister(initialEmail?: string) {
  const router = useRouter();

  const [form] = useState(
    () =>
      new RegisterForm({
        message: {
          requiredRule: "Bu alan zorunludur.",
          emailRule: "Geçerli bir e-posta adresi giriniz.",
          minLengthRule: () => "Şifre en az 6 karakter olmalıdır.",
          passwordConfirmRule: "Şifreler eşleşmiyor.",
          phoneRule: () => "Geçerli bir telefon numarası giriniz.",
        },
      })
  );

  // Pre-fill email if passed from login step
  useState(() => {
    if (initialEmail) {
      form.onEmailChange(initialEmail);
    }
  });

  const [isPending, setPending] = useState(false);
  const [formAlert, setFormAlert] = useState<FormAlert | null>(null);
  const [marketingEmail, setMarketingEmail] = useState(false);
  const [marketingMobile, setMarketingMobile] = useState(false);

  const onFormSubmit = async () => {
    if (isPending) return;
    setPending(true);
    setFormAlert(null);

    try {
      const response = await form.submit();
      if (!response.isSuccess) {
        setFormAlert({
          status: "error",
          text: "Kayıt olunamadı. Lütfen bilgilerinizi kontrol edin.",
        });
        return;
      }
      router.push("/account");
    } catch {
      setFormAlert({
        status: "error",
        text: "Kayıt sırasında bir hata oluştu. Lütfen tekrar deneyin.",
      });
    } finally {
      setPending(false);
    }
  };

  return {
    form,
    isPending,
    formAlert,
    marketingEmail,
    marketingMobile,
    setMarketingEmail,
    setMarketingMobile,
    onFormSubmit,
  };
}
