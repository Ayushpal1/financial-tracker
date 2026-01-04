import React from "react";
import ReactDOM from "react-dom/client";
import Dashboard from "./components/dashboard/Dashboard";

// renders the content dynamically in index.html
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Dashboard />
  </React.StrictMode>  // runs the application twice just a safety thing.
);
