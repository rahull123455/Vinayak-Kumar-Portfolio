import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { Analytics } from "@vercel/analytics/react";

import "./index.css";
import App from "./App.jsx";

const queryClient = new QueryClient({

  defaultOptions: {

    queries: {

      staleTime: 1000 * 60 * 30,

      refetchOnWindowFocus: false,

      retry: 1,

    },

  },

});

createRoot(
  document.getElementById("root")
).render(

  <StrictMode>

    <QueryClientProvider client={queryClient}>

      <App />

      <Analytics />

    </QueryClientProvider>

  </StrictMode>

);