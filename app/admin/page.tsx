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

import { toast } from "sonner";

export default function LoginPage() {
  // shared fields
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-muted/40 p-4">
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

        <Card className="w-full">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Login as Admin</CardTitle>
            </div>
            <CardDescription>
              Enter your credentials to access your dashboard.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form
              onSubmit={() => {
                toast.success("Logged in successfully!");
                router.push("/voter-database");
                localStorage.setItem("cpac_auth_token", "Mock_token");
                localStorage.setItem("user_role", "admin");
              }}
              className="space-y-4"
            >
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={isLoading}
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <Button
                    type="button"
                    variant="link"
                    size="sm"
                    className="p-0 h-auto text-xs"
                    onClick={() => toast("Please contact support to reset.")}
                  >
                    Forgot password?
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
            </form>
          </CardContent>

          <CardFooter className="flex flex-col gap-2">
            {/* Primary action */}

            <Button
              className="w-full bg-[#4CAF50] hover:bg-[#45A049] text-white"
              onClick={() => {
                toast.success("Logged in successfully!");
                router.push("/voter-database");
                localStorage.setItem("cpac_auth_token", "Mock_token");
                localStorage.setItem("user_role", "admin");
              }}
              disabled={isLoading}
            >
              {isLoading ? "Logging in..." : "Login"}
              {!isLoading && <ArrowRight className="ml-2 h-4 w-4" />}
            </Button>
          </CardFooter>
        </Card>
      </div>

      <p className="text-center text-sm text-muted-foreground mt-4">
        Need help? Contact{" "}
        <a
          href="mailto:support@nearnay.com"
          className="underline underline-offset-4 hover:text-primary"
        >
          support@nearnay.com
        </a>
      </p>
    </div>
  );
}
