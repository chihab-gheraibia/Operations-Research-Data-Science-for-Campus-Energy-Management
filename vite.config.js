import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/Operations-Research-Data-Science-for-Campus-Energy-Management/",
});