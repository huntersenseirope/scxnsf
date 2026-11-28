// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App";
import { APP_NAME } from "./constants";
import { ThemeProvider } from "./ThemeProvider";
import "./index.css";

document.title = APP_NAME;

const rootEl = document.getElementById("root");
if (!rootEl) throw new Error("Missing #root element in index.html");

createRoot(rootEl).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>,
);
