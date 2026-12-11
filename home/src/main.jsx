import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { LocaleProvider } from "./lib/i18n.jsx";
import "./index.css";

// Imperative demo scene mounts (GSAP pins) are happier without StrictMode double-invoke.
createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <LocaleProvider>
      <App />
    </LocaleProvider>
  </BrowserRouter>,
);
