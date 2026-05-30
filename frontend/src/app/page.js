"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api, setAccessToken } from "@/lib/api";

export default function Home() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const stored = sessionStorage.getItem("accessToken");
    if (!stored) {
      router.replace("/login");
      return;
    }
    setAccessToken(stored);
    api.getMe().then((res) => {
      if (res.ok) {
        router.replace("/dashboard");
      } else {
        sessionStorage.removeItem("accessToken");
        setAccessToken(null);
        router.replace("/login");
      }
      setChecking(false);
    });
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin h-8 w-8 border-2 border-emerald-500 border-t-transparent rounded-full" />
    </div>
  );
}
