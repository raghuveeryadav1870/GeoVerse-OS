import { Bell, LogOut, Settings2, User } from "lucide-react";
import SearchBar from "../components/Search/SearchBar";
import { useState } from "react";
import AuthForm from "../components/Auth/AuthForm";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { userEmail, logout } = useAuth();

  return (
    <header className="glass-surface z-20 flex h-16 items-center justify-between rounded-none border-x-0 border-t-0 px-4 md:px-6">
      <div className="text-xl font-bold text-white md:text-2xl">GeoVerse <span className="text-cyan-300">OS</span></div>

      <div className="hidden w-full max-w-xl md:block">
        <SearchBar />
      </div>

      <div className="relative flex items-center gap-3 text-white">
        <Link to="/settings" className="rounded-lg p-2 text-slate-300 hover:bg-white/10 hover:text-white" aria-label="Settings">
          <Settings2 size={19} />
        </Link>
        <button className="rounded-lg p-2 text-slate-300 hover:bg-white/10 hover:text-white" aria-label="Notifications"><Bell size={19} /></button>
        <button className="rounded-lg p-2 text-slate-300 hover:bg-white/10 hover:text-white" onClick={() => setOpen((value) => !value)} aria-label="Account">
          <User size={19} />
        </button>

        {open && (
          <div className="glass-panel absolute right-0 top-12 z-50 w-80 p-2">
            {userEmail ? (
              <div className="p-3">
                <div className="text-sm text-slate-300">Signed in as</div>
                <div className="mt-1 truncate font-medium">{userEmail}</div>
                <button className="mt-4 flex items-center gap-2 rounded-lg bg-rose-500/15 px-3 py-2 text-rose-100 hover:bg-rose-500/25" onClick={() => { logout(); setOpen(false); }}>
                  <LogOut size={16} /> Logout
                </button>
              </div>
            ) : (
              <AuthForm />
            )}
          </div>
        )}
      </div>
    </header>
  );
}
