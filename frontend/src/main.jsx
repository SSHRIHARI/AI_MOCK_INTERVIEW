import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { GoogleOAuthProvider } from "@react-oauth/google";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <GoogleOAuthProvider clientId="795114268305-3fjlsks6vmkopkl7sndvf6vn5q8usbc6.apps.googleusercontent.com">
      <App />
    </GoogleOAuthProvider>
  </StrictMode>
);