import pronnaLogo from "../assets/p_svg_cut.svg";
import GobLogo from "../assets/logoGobColima.svg";
import React, { useState } from "react";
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
    <div className="min-h-screen flex flex-col justify-center items-center px-5 bg-gradient-to-br from-[#f5f7fa] to-[#a8cdd1]">
      <form
        className="bg-[#356467] text-white rounded-lg shadow-xl p-8 w-full max-w-md text-center transform transition hover:-translate-y-1 hover:shadow-2xl"
        onSubmit={handleSubmit}
      >
        <img src={pronnaLogo} className="w-20 mx-auto" alt="Pronna logo" />

        <h1 className="text-2xl font-semibold mt-2">PRONNA</h1>
        <h2 className="text-xl mt-2">Iniciar sesión</h2>

        <p className="text-sm mt-2">
          Ingrese el correo electrónico que registró y su contraseña
        </p>

        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-11/12 mt-4 px-4 py-3 rounded-lg border-2 border-gray-300 text-white focus:border-gray-500 focus:ring-2 focus:ring-indigo-400 outline-none transition"
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-11/12 mt-3 px-4 py-3 rounded-lg border-2 border-gray-300 text-white focus:border-gray-500 focus:ring-2 focus:ring-indigo-400 outline-none transition"
        />

        <a href="#" className="block mt-1 text-sm text-white hover:underline">
          Olvidé mi contraseña
        </a>

        <button
          type="submit"
          className="w-full mt-4 py-3 bg-[#B69664] text-white rounded-xl font-semibold transition transform hover:scale-105 hover:bg-[#612233]"
        >
          Iniciar sesión
        </button>
      </form>

      <img src={GobLogo} className="w-40 mt-4" alt="Gobierno logo" />
    </div>
  );
}

export default LoginPage;
