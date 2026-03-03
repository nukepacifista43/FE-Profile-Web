// src/main.jsx
import React from "react";
import "swiper/css";
import "swiper/css/effect-coverflow";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

import { BrowserRouter } from "react-router-dom";
// import { GuestDataProvider } from "./contexts/GuestDataContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      {/* <GuestDataProvider> */}
        <App />
      {/* </GuestDataProvider> */}
    </BrowserRouter>
  </React.StrictMode>
);
