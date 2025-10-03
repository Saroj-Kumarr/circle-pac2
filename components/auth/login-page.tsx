"use client";

import type React from "react";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { ArrowRight, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { RoleSelector } from "./role-selector";
import { loginUser, sendOtp, verifyOtp } from "@/lib/nirnayApi";
import { toast } from "sonner";
import LangSelect from "../LangSelect";
import { t } from "i18next";

type Role = "sarpanch" | "mptc-zptc" | "mla" | "admin" | null;

export default function LoginPage() {
  const [selectedRole, setSelectedRole] = useState<Role>(null);

  // shared fields
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // MLA OTP flow
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  // loading flags
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

  const isMla = selectedRole === "mla";
  const canSubmitPwd = useMemo(
    () => !!email && !!password && !isMla,
    [email, password, isMla]
  );
  const canSendOtp = useMemo(
    () => !!email && isMla && !otpSent,
    [email, isMla, otpSent]
  );
  const canVerifyOtp = useMemo(
    () => !!email && !!otp && isMla && otpSent,
    [email, otp, isMla, otpSent]
  );

  function persistAuth(token: string) {
    localStorage.setItem("cpac_auth_token", token);
    localStorage.setItem("user_role", selectedRole || "");
  }

  async function handlePwdLogin(e?: React.FormEvent) {
    e?.preventDefault();
    if (!canSubmitPwd) return;

    

    try {
      setIsLoading(true);
      const res = await loginUser({ email, password });

      console.log("login", res);

      persistAuth(res.token);
      toast.success("Logged in successfully");
      router.push("/voter-database");
    } catch (err: any) {
      toast.error(err?.message || "Login failed");
    } finally {
      setIsLoading(false);
    }
  }

  async function handleSendOtp(e?: React.FormEvent) {
    e?.preventDefault();
    if (!canSendOtp) return;

    try {
      setIsLoading(true);
      const res = await sendOtp({ email });

      // console.log("first", res);
      if (res.status) {
        setOtpSent(true);
        setOtp(res.otp || "");
        toast.success(res.message || "OTP sent to your email");
      } else {
        toast.error(res.message || "Failed to send OTP");
      }
    } catch (err: any) {
      toast.error(err?.message || "Failed to send OTP");
    } finally {
      setIsLoading(false);
    }
  }

  async function handleVerifyOtp(e?: React.FormEvent) {
    e?.preventDefault();
    if (!canVerifyOtp) return;

    try {
      setIsLoading(true);
      const res = await verifyOtp({ email, otp });
        localStorage.setItem("user_id", res.user_details._id);
       
      persistAuth(res.token);
      toast.success("OTP verified. Logged in.");
      router.push("/voter-database");
    } catch (err: any) {
      toast.error(err?.message || "OTP verification failed");
    } finally {
      setIsLoading(false);
    }
  }

  const handleBack = () => {
    setSelectedRole(null);
    // reset fields
    setEmail("");
    setPassword("");
    setOtp("");
    setOtpSent(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-muted/40 p-4 relative">
      <div className="w-full max-w-md mb-8">
        <div className="flex justify-center mb-6">
          <Image
            src="/logo_new.png"
            alt="Nearnay"
            width={180}
            height={60}
            className="h-12 object-contain"
          />
        </div>

        {selectedRole ? (
          <Card className="w-full">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>
                   {t('login_as')} {getRoleTitle(selectedRole)}
                </CardTitle>
                <Button variant="ghost" size="sm" onClick={handleBack}>
                  <RotateCcw className="mr-2 h-4 w-4" />
                  {t('change_role')}
                </Button>
              </div>
              <CardDescription>
                {isMla
                  ? t('enter_email_for_otp')
                  : t('enter_credentials_dashboard')}
              </CardDescription>
            </CardHeader>

            <CardContent>
              <form
                onSubmit={
                  isMla
                    ? otpSent
                      ? handleVerifyOtp
                      : handleSendOtp
                    : handlePwdLogin
                }
                className="space-y-4"
              >
                <div className="space-y-2">
                  <Label htmlFor="email">
                    {t('email')}
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    disabled={isLoading || (isMla && otpSent)}
                  />
                </div>

                {!isMla && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="password">{t('password')}</Label>
                      <Button
                        type="button"
                        variant="link"
                        size="sm"
                        className="p-0 h-auto text-xs"
                        onClick={() =>
                          toast("Please contact support to reset.")
                        }
                      >
                       {t('forgot_password')}
                      </Button>
                    </div>
                    <Input
                      id="password"
                      type="password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      disabled={isLoading}
                    />
                  </div>
                )}

                {isMla && otpSent && (
                  <div className="space-y-2">
                    <Label htmlFor="otp">{t('otp')}</Label>
                    <Input
                      id="otp"
                      inputMode="numeric"
                      placeholder={t('enter_otp')}
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      required
                      disabled={isLoading}
                    />
                    <Button
                      type="button"
                      variant="link"
                      size="sm"
                      className="p-0 h-auto text-xs"
                      onClick={handleSendOtp}
                      disabled={isLoading}
                    >
                      {t('resend_otp')}
                    </Button>
                  </div>
                )}
              </form>
            </CardContent>

            <CardFooter className="flex flex-col gap-2">
              {/* Primary action */}
              {!isMla ? (
                <Button
                  className="w-full bg-[#4CAF50] hover:bg-[#45A049] text-white"
                  onClick={handlePwdLogin}
                  disabled={!canSubmitPwd || isLoading}
                >
                  {isLoading ? "Logging in..." : "Login"}
                  {!isLoading && <ArrowRight className="ml-2 h-4 w-4" />}
                </Button>
              ) : !otpSent ? (
                <Button
                  className="w-full bg-[#4CAF50] hover:bg-[#45A049] text-white"
                  onClick={handleSendOtp}
                  disabled={!canSendOtp || isLoading}
                >
                  {isLoading ? <p>{t('sending_otp')}</p> : t('send_otp')}
                  {!isLoading && <ArrowRight className="ml-2 h-4 w-4" />}
                </Button>
              ) : (
                <Button
                  className="w-full bg-[#4CAF50] hover:bg-[#45A049] text-white"
                  onClick={handleVerifyOtp}
                  disabled={!canVerifyOtp || isLoading}
                >
                  {isLoading ? <p>{t('verifying')}</p> : t('verify_login')}
                  {!isLoading && <ArrowRight className="ml-2 h-4 w-4" />}
                </Button>
              )}

              {/* Secondary hint */}
              {isMla && !otpSent && (
                <p className="text-xs text-muted-foreground">
                 {t('email_otp_info')}
                </p>
              )}
            </CardFooter>
          </Card>
        ) : (
          <RoleSelector onRoleSelect={setSelectedRole} />
        )}
      </div>

      <p className="text-center text-sm text-muted-foreground mt-4">
        {t('need_help_contact')}{" "}
        <a
          href="mailto:support@nearnay.com"
          className="underline underline-offset-4 hover:text-primary"
        >
          support@nearnay.com
        </a>
      </p>

      <div className="absolute top-4 right-4">
        <LangSelect />
      </div>
    </div>
  );
}

function getRoleTitle(role: Role): string {
  switch (role) {
    case "sarpanch":
      return t('sarpanch');
    case "mptc-zptc":
      return t('mptc_zptc');
    case "mla":
      return t('mla');
    default:
      return "";
  }
}

