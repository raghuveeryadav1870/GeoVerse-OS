import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Loader2, Lock, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { z } from "zod";
import { useAuth } from "../../context/AuthContext";

const schema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  remember: z.boolean(),
});

type AuthFormValues = z.infer<typeof schema>;

interface AuthFormProps {
  initialMode?: "login" | "register";
}

export default function AuthForm({ initialMode = "login" }: AuthFormProps) {
  const mode = initialMode;
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register: registerField,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AuthFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "", remember: true },
  });

  async function onSubmit(values: AuthFormValues) {
    try {
      if (mode === "login") await login(values.email, values.password, values.remember);
      else await register(values.email, values.password, values.remember);
      toast.success(mode === "login" ? "Welcome back" : "Account created");
      navigate("/", { replace: true });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Authentication failed";
      toast.error(message);
    }
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4"
    >
      <div>
        <label className="text-xs font-medium uppercase text-slate-400">Email</label>
        <div className="mt-2 flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-white shadow-inner">
          <Mail size={18} className="text-cyan-300" />
          <input className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-slate-500" placeholder="you@geoverse.ai" type="email" {...registerField("email")} />
        </div>
        {errors.email && <p className="mt-1 text-xs text-rose-300">{errors.email.message}</p>}
      </div>

      <div>
        <label className="text-xs font-medium uppercase text-slate-400">Password</label>
        <div className="mt-2 flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-white shadow-inner">
          <Lock size={18} className="text-cyan-300" />
          <input className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-slate-500" placeholder="password" type={showPassword ? "text" : "password"} {...registerField("password")} />
          <button type="button" onClick={() => setShowPassword((value) => !value)} className="rounded p-1 text-slate-300 hover:bg-white/10 hover:text-white" aria-label={showPassword ? "Hide password" : "Show password"}>
            {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
          </button>
        </div>
        {errors.password && <p className="mt-1 text-xs text-rose-300">{errors.password.message}</p>}
      </div>

      <div className="flex items-center justify-between text-sm">
        <label className="flex items-center gap-2 text-slate-300">
          <input type="checkbox" className="h-4 w-4 accent-cyan-400" {...registerField("remember")} />
          Remember me
        </label>
        <Link className="text-cyan-300 hover:text-cyan-200" to={mode === "login" ? "/register" : "/login"}>
          {mode === "login" ? "Create account" : "Sign in"}
        </Link>
      </div>

      <button disabled={isSubmitting} className="flex w-full items-center justify-center gap-2 rounded-lg bg-cyan-400 px-4 py-3 font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-70" type="submit">
        {isSubmitting && <Loader2 size={18} className="animate-spin" />}
        {mode === "login" ? "Sign in" : "Create account"}
      </button>
    </motion.form>
  );
}
