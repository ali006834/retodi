import { useState } from "react";
import { LoginForm, useStore } from "@ikas/storefront";
import { useRouter } from "next/router";

export type FormAlert = {
  status: "error" | "success";
  text: string;
};

export default function useLogin() {
  const router = useRouter();
  const store = useStore();

  const [form] = useState(
    () =>
      new LoginForm({
        message: {
          requiredRule: "Bu alan zorunludur.",
          emailRule: "Geçerli bir e-posta adresi giriniz.",
          minLengthRule: () => "Şifre en az 6 karakter olmalıdır.",
        },
      })
  );

  const [step, setStep] = useState<"email" | "password">("email");
  const [isPending, setPending] = useState(false);
  const [formAlert, setFormAlert] = useState<FormAlert | null>(null);

  // Adım 1: Email ile devam
  const onContinue = async () => {
    if (!form.email) {
      setFormAlert({ status: "error", text: "E-posta adresinizi giriniz." });
      return;
    }
    if (isPending) return;
    setPending(true);
    setFormAlert(null);

    try {
      const isEmailExist = await store.customerStore.checkEmail(form.email);
      if (!isEmailExist) {
        // Email yoksa → register sayfasına yönlendir
        router.push(
          `/account/register?email=${encodeURIComponent(form.email)}`
        );
        return;
      }
      // Email varsa → şifre adımına geç
      setStep("password");
    } catch {
      setFormAlert({
        status: "error",
        text: "Bir hata oluştu. Lütfen tekrar deneyin.",
      });
    } finally {
      setPending(false);
    }
  };

  // Adım 2: Login
  const onFormSubmit = async () => {
    if (isPending) return;
    setPending(true);
    setFormAlert(null);

    try {
      const response = await form.login();
      if (!response.isSuccess) {
        setFormAlert({
          status: "error",
          text: "E-posta veya şifre hatalı. Lütfen tekrar deneyin.",
        });
        return;
      }
      if (form.redirect) {
        router.push(decodeURIComponent(form.redirect));
      } else {
        router.push("/account");
      }
    } catch {
      setFormAlert({
        status: "error",
        text: "Giriş yapılırken bir hata oluştu.",
      });
    } finally {
      setPending(false);
    }
  };

  const onBackToEmail = () => {
    setStep("email");
    setFormAlert(null);
  };

  return {
    form,
    step,
    isPending,
    formAlert,
    onContinue,
    onFormSubmit,
    onBackToEmail,
  };
}
