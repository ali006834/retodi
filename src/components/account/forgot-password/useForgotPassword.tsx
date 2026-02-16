import { useState } from "react";
import { ForgotPasswordForm, useStore } from "@ikas/storefront";

export type FormAlert = {
  status: "error" | "success";
  text: string;
};

export default function useForgotPassword() {
  const store = useStore();

  const [form] = useState(
    () =>
      new ForgotPasswordForm({
        message: {
          requiredRule: "Bu alan zorunludur.",
          emailRule: "Geçerli bir e-posta adresi giriniz.",
        },
      })
  );

  const [isPending, setPending] = useState(false);
  const [formAlert, setFormAlert] = useState<FormAlert | null>(null);
  const [isSuccess, setSuccess] = useState(false);

  const onFormSubmit = async () => {
    if (isPending) return;
    if (!form.email) {
      setFormAlert({ status: "error", text: "E-posta adresinizi giriniz." });
      return;
    }
    setPending(true);
    setFormAlert(null);

    try {
      // Check if email exists first (patron pattern)
      const isEmailExist = await store.customerStore.checkEmail(form.email);
      if (!isEmailExist) {
        setFormAlert({
          status: "error",
          text: "Bu e-posta adresine kayıtlı hesap bulunamadı.",
        });
        return;
      }

      const response = await form.submit();
      if (!response.isSuccess) {
        setFormAlert({
          status: "error",
          text: "İşlem sırasında bir hata oluştu. Lütfen tekrar deneyin.",
        });
        return;
      }
      setSuccess(true);
    } catch {
      setFormAlert({
        status: "error",
        text: "Bir hata oluştu. Lütfen tekrar deneyin.",
      });
    } finally {
      setPending(false);
    }
  };

  return { form, isPending, formAlert, isSuccess, onFormSubmit };
}
