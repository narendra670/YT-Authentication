"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api, setAccessToken, getAccessToken } from "@/lib/api";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = sessionStorage.getItem("accessToken");
    if (!stored) {
      router.replace("/login");
      return;
    }
    setAccessToken(stored);
    loadUser();
  }, [router]);

  const loadUser = async () => {
    const res = await api.getMe();
    if (!res.ok) {
      sessionStorage.removeItem("accessToken");
      setAccessToken(null);
      router.replace("/login");
      return;
    }
    const data = await res.json();
    setUser(data.user);
    setLoading(false);
  };

  const handleLogout = async () => {
    await api.logout();
    sessionStorage.removeItem("accessToken");
    setAccessToken(null);
    router.replace("/login");
  };

  const handleLogoutAll = async () => {
    await api.logoutAll();
    sessionStorage.removeItem("accessToken");
    setAccessToken(null);
    router.replace("/login");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin h-8 w-8 border-2 border-emerald-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-12">
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8">
        <div className="flex items-center gap-4 mb-6">
          <div className="h-12 w-12 rounded-full bg-emerald-600 flex items-center justify-center text-lg font-semibold">
            {user?.username?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-lg font-semibold">{user?.username}</h2>
            <p className="text-sm text-zinc-400">{user?.email}</p>
          </div>
        </div>

        <div className="border-t border-zinc-800 pt-4 space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-zinc-400">Status</span>
            <span className="text-emerald-400">
              {user?.verified ? "Verified" : "Unverified"}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-zinc-400">Email</span>
            <span className="text-zinc-200">{user?.email}</span>
          </div>
        </div>

        <div className="mt-8 space-y-2">
          <button
            onClick={handleLogout}
            className="w-full py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-sm transition"
          >
            Sign out
          </button>
          <button
            onClick={handleLogoutAll}
            className="w-full py-2 bg-red-900/40 hover:bg-red-900/60 text-red-400 rounded-lg text-sm transition"
          >
            Sign out of all devices
          </button>
        </div>
      </div>
    </div>
  );
}
