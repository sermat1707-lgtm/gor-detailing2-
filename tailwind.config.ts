import type { Config } from "tailwindcss";
export default { content: ["./app/**/*.{ts,tsx}"], theme: { extend: {
  colors: { ink: "#0E0F12", asphalt: "#17191E", amber: "#FF6B00", steel: "#2E323A" },
  fontFamily: { head: ["Oswald", "Impact", "sans-serif"], body: ["Manrope", "system-ui", "sans-serif"] } } } } satisfies Config;
