import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Settings from "./pages/Settings";
import { MapProvider } from "./context/MapContext";
import { LayerProvider } from "./context/LayerContext";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";

function ProtectedHome() {
  const { token } = useAuth();
  return token ? <Home /> : <Navigate to="/login" replace />;
}

function ProtectedSettings() {
  const { token } = useAuth();
  return token ? <Settings /> : <Navigate to="/login" replace />;
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster position="top-right" toastOptions={{ style: { background: "#0f172a", border: "1px solid rgba(255,255,255,0.12)", color: "#e2e8f0" } }} />
        <LayerProvider>
          <MapProvider>
            <Routes>
              <Route path="/" element={<ProtectedHome />} />
              <Route path="/settings" element={<ProtectedSettings />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </MapProvider>
        </LayerProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
