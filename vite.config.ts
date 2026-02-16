import { defineConfig } from "vite";
import fs from "fs";
import path from "path";

const certPath = path.resolve(__dirname, "cert.pem");
const keyPath = path.resolve(__dirname, "key.pem");

export default defineConfig({
  server: {
    host: true,
    https: {
      key: fs.readFileSync(keyPath),
      cert: fs.readFileSync(certPath),
    },
  },
});
