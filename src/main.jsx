import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import { AuthProvider } from "@/lib/AuthContext";
import { LanguageProvider } from "@/lib/LanguageContext";
import { ConsultationProvider } from "@/lib/ConsultationContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <LanguageProvider>
        <ConsultationProvider>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </ConsultationProvider>
      </LanguageProvider>
    </AuthProvider>
  </StrictMode>
);
