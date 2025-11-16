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
    <div className="min-h-screen flex">
      {/* Lado izquierdo - Branding */}
      <div className="hidden lg:flex lg:w-3/8 bg-gradient-to-br from-[#356467] to-[#2a4d50] items-center justify-center p-12">
        <div className="text-white text-center max-w-md">
          <img
            src={pronnaLogo}
            alt="PRONNA Logo"
            className="w-32 h-32 mx-auto mb-6"
          />
          <h1 className="text-4xl font-bold mb-4">PRONNA</h1>
          <p className="text-lg text-white/80">
            Procuraduría de Protección de Niñas, Niños y Adolescentes
          </p>
        </div>
      </div>

      {/* Lado derecho - Formulario */}
      <div className="w-full lg:w-5/8 flex items-center justify-center p-8 bg-gray-50">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden text-center">
            <img
              src={pronnaLogo}
              alt="PRONNA Logo"
              className="w-16 h-16 mx-auto mb-2"
            />
            <h1 className="text-3xl font-bold text-[#356467]">PRONNA</h1>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Bienvenido
            </h2>
            <p className="text-gray-600 text-sm mb-8">
              Ingresa tus credenciales para continuar
            </p>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Correo electrónico
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#356467] focus:ring-2 focus:ring-[#356467]/20 outline-none transition text-gray-800"
                  placeholder="tu@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Contraseña
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#356467] focus:ring-2 focus:ring-[#356467]/20 outline-none transition text-gray-800"
                  placeholder="••••••••"
                />
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center text-gray-600">
                  <input type="checkbox" className="mr-2 rounded" />
                  Recordarme
                </label>
                <a
                  href="#"
                  className="text-[#356467] hover:underline font-medium"
                >
                  ¿Olvidaste tu contraseña?
                </a>
              </div>

              <button
                onClick={handleSubmit}
                className="w-full py-3 bg-[#356467] text-white rounded-lg font-semibold hover:bg-[#2a4d50] transition transform hover:scale-[1.02] active:scale-[0.98]"
              >
                Iniciar sesión
              </button>
            </div>

            <div className="mt-6 flex items-center justify-center">
              <img
                src={GobLogo}
                alt="Gobierno de Colima"
                className="h-16 object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
