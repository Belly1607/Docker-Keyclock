import Keycloak from "keycloak-js";
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

const keycloak = new Keycloak({
  url: "http://localhost:8080",
  realm: "notes-app",
  clientId: "node-app-client"
});

keycloak.init({ 
  onLoad: "login-required",
  checkLoginIframe: false  // ← add this
}).then((authenticated) => {

  if (authenticated) {

    ReactDOM.createRoot(document.getElementById("root")).render(
      <React.StrictMode>
        <App keycloak={keycloak} />
      </React.StrictMode>
    );

  }

});