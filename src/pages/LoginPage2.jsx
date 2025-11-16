import React, { useState } from "react";
import pronnaLogo from "../assets/p_svg_cut.svg";
import GobLogo from "../assets/logoGobColima.svg";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { useNavigate } from "react-router-dom";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { executeRecaptcha } = useGoogleReCaptcha();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Ejecutar reCAPTCHA v3 (descomenta en producción)
    // const token = await executeRecaptcha("login");
    // console.log("Token:", token);

    // Demo: simular validación
    const token = "demo_token";
    console.log("Token:", token);

    if (email === "admin@demo.com" && password === "1234") {
      navigate("/reportes");
    } else {
      alert("Credenciales incorrectas");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-[#356467] via-[#4a7c7f] to-[#254345] relative overflow-hidden">
      {/* Círculos decorativos animados */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#B69664]/20 rounded-full blur-3xl animate-pulse"></div>

      {/* Card con efecto glassmorphism */}
      <div className="relative w-full max-w-md">
        <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-white/10 rounded-3xl blur-xl"></div>

        <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl">
          {/* Logo */}
          <div className="flex justify-center mb-4">
            <img src={pronnaLogo} alt="PRONNA Logo" className="w-25 h-25" />
          </div>

          <h1 className="text-3xl font-bold text-white text-center mb-2">
            PRONNA
          </h1>
          <p className="text-white/70 text-center text-sm mb-8">
            Procuraduría de Protección de Niñas, Niños y Adolescentes
          </p>

          {/* Formulario */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Correo electrónico"
                className="w-full px-5 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-white/50 focus:bg-white/20 focus:border-white/40 outline-none transition"
              />
            </div>

            <div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Contraseña"
                className="w-full px-5 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-white/50 focus:bg-white/20 focus:border-white/40 outline-none transition"
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center text-white/80 cursor-pointer">
                <input type="checkbox" className="mr-2 accent-[#B69664]" />
                Recordarme
              </label>
              <a href="#" className="text-white/80 hover:text-white transition">
                ¿Olvidaste tu contraseña?
              </a>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl text-white font-semibold hover:bg-white/30 transition transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Iniciar sesión
            </button>
          </form>

          {/* Footer */}
          <div className="mt-8 pt-6 border-t border-white/10 flex justify-center">
            <img
              src={GobLogo}
              alt="Gobierno de Colima"
              className="h-12 object-contain opacity-80"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
