import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const config = {
  port: process.env.PORT,
  database: {
    url: process.env.MONOGOBD_URL,
  },
};

export default config;
