"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Phone, Shield } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useLanguage } from "@/context/LanguageContext";
import { useAuthStore } from "@/store/useAuthStore";
import { DEFAULT_COUNTRY_CODE } from "@/lib/constants";
import { sendOTP, verifyOTP } from "@/lib/mock-services";

export default function LoginPage() {
  const { t } = useLanguage();
  const router = useRouter();
  const login = useAuthStore((s) => s.login);
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSendOtp = async () => {
    if (!phone || phone.length < 8) {
      setError("Please enter a valid phone number");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const fullPhone = phone.startsWith("+") ? phone : `${DEFAULT_COUNTRY_CODE}${phone.replace(/\D/g, "")}`;
      const res = await sendOTP(fullPhone);
      if (res.success) {
        setStep("otp");
      } else {
        setError(res.message);
      }
    } catch {
      setError("Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (otp.length !== 6) {
      setError("Please enter the 6-digit code");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const fullPhone = phone.startsWith("+") ? phone : `${DEFAULT_COUNTRY_CODE}${phone.replace(/\D/g, "")}`;
      const res = await verifyOTP(fullPhone, otp);
      if (res.success) {
        login(fullPhone);
        router.push("/");
      } else {
        setError("Invalid OTP. Please try again.");
      }
    } catch {
      setError("Verification failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[var(--background)] to-[var(--card)]">
      {/* Trust indicators */}
      <div className="p-6 flex items-center justify-between">
        <div className="flex items-center gap-2 text-[var(--secondary)]">
          <Shield className="w-6 h-6" />
          <span className="font-semibold text-sm">RTA Verified</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-center px-6 pb-12 max-w-md mx-auto w-full">
        <div className="animate-fade-in">
          <h1 className="text-2xl font-bold text-[var(--foreground)] mb-2">
            {t.login.title}
          </h1>
          <p className="text-[var(--muted)] mb-8">
            {t.login.subtitle}
          </p>

          {step === "phone" ? (
            <div className="space-y-5">
              <Input
                label={t.login.phoneLabel}
                placeholder={t.login.phonePlaceholder}
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                icon={<Phone className="w-5 h-5" />}
              />
              {error && <p className="text-sm text-[var(--danger)]">{error}</p>}
              <Button
                fullWidth
                size="lg"
                onClick={handleSendOtp}
                loading={loading}
              >
                {t.login.sendOtp}
              </Button>
            </div>
          ) : (
            <div className="space-y-5">
              <p className="text-sm text-[var(--muted)]">{t.login.otpSent}</p>
              <Input
                label="OTP"
                placeholder={t.login.otpPlaceholder}
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
              />
              {error && <p className="text-sm text-[var(--danger)]">{error}</p>}
              <Button
                fullWidth
                size="lg"
                onClick={handleVerifyOtp}
                loading={loading}
              >
                {t.login.verifyOtp}
              </Button>
              <button
                type="button"
                onClick={() => {
                  setStep("phone");
                  setOtp("");
                  setError("");
                }}
                className="w-full text-center text-sm text-[var(--primary)] font-medium hover:underline"
              >
                {t.login.back}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
