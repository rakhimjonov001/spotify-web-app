import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import {
  Home,
  Search,
  Library,
  Bell,
  Users,
  Download,
} from "lucide-react";
import Sidebar from "./Sidebar";
import MainContent from "./MainContent";

const Layout: React.FC = () => {
  const [user, setUser] = useState<any>(null);

  async function fetchUserData(token: string) {
    try {
      const res = await fetch("https://api.spotify.com/v1/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      return {
        image: data?.images?.[0]?.url,
        name: data?.display_name,
      };
    } catch (e) {
      console.log(e);
    }
  }

  useEffect(() => {
    const hash = window.location.hash;
    let token = window.localStorage.getItem("token");

    if (!token && hash) {
      token =
        hash
          .substring(1)
          .split("&")
          .find((elem) => elem.startsWith("access_token"))
          ?.split("=")[1] ?? null;

      if (token) {
        window.localStorage.setItem("token", token);
        window.location.hash = "";
        fetchUserData(token).then((data) => setUser(data));
        return;
      }
    }

    if (token) {
      fetchUserData(token).then((data) => setUser(data));
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      {/* HEADER */}
      <header className="flex items-center justify-between px-4 py-2 bg-[#121212] border-b border-[#2a2a2a] sticky top-0 z-50">
        {/* LEFT ICONS */}
        <div className="flex items-center gap-3">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg"
            alt="Spotify"
            className="w-7 h-7"
          />
          <Home className="w-5 h-5 text-gray-300 hover:text-white cursor-pointer" />
          <Search className="w-5 h-5 text-gray-300 hover:text-white cursor-pointer" />
          <Library className="w-5 h-5 text-gray-300 hover:text-white cursor-pointer" />
        </div>

        {/* SEARCH BAR */}
        <div className="flex items-center bg-[#1e1e1e] px-3 py-1 rounded-full w-[400px]">
          <Search className="w-4 h-4 text-gray-400 mr-2" />
          <input
            type="text"
            placeholder="Что хочешь включить?"
            className="bg-transparent outline-none text-sm w-full text-gray-200 placeholder-gray-400"
          />
        </div>

        {/* RIGHT BUTTONS */}
        <div className="flex items-center gap-4">
          <Button className="bg-white text-black rounded-full text-sm px-4 py-1 font-medium hover:bg-gray-200">
            Узнать больше о Premium
          </Button>
          <button className="text-sm text-gray-300 hover:text-white flex items-center gap-1">
            <Download className="w-4 h-4" />
            Установить приложение
          </button>
          <Bell className="w-5 h-5 text-gray-300 hover:text-white cursor-pointer" />
          <Users className="w-5 h-5 text-gray-300 hover:text-white cursor-pointer" />

          {/* USER / LOGIN */}
          {user ? (
            <div className="flex items-center gap-3">
              <Avatar>
                {user.image ? (
                  <img
                    src={user.image}
                    alt={user.name}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-medium">
                    {user.name?.[0] || "U"}
                  </div>
                )}
              </Avatar>
              <span className="hidden sm:block text-sm font-medium">
                {user.name}
              </span>
            </div>
          ) : (
            <Button
              variant="default"
              size="sm"
              onClick={() => (window.location.href = "/Login")}
            >
              Войти
            </Button>
          )}
        </div>
      </header>

      {/* BODY */}
      <div className="flex flex-1">
        <Sidebar />
        <MainContent />
      </div>
    </div>
  );
};

export default Layout;
