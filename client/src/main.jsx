import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

import { PrivyProvider } from "@privy-io/react-auth";

import ai from "./images/ai.png";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <PrivyProvider
      appId="cmkv67nzd028rjj0cd67lctix"
      // clientId="your-app-client-id"
      config={{
        loginMethods: ["google", "email", "github"],
        appearance: {
          theme: "dark",
          primaryColor: "#4F46E5",
          logoUrl: ai,
        },
        // Create embedded wallets for users who don't have a wallet
        embeddedWallets: {
          ethereum: {
            createOnLogin: "users-without-wallets",
          },
        },
      }}
    >
      <App />
    </PrivyProvider>
  </StrictMode>,
);
