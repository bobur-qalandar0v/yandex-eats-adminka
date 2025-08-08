import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { AuthProvider } from "./Contexts/AuthContext";
import { BrowserRouter } from "react-router-dom";
import "../src/assets/scss/main.scss";

createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </AuthProvider>
);
