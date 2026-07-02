import dotenv from "dotenv";

dotenv.config();

export const config = {
  database: {
    url: process.env.DATABASE_URL || "postgresql://crm_user:crm_password@localhost:5432/crm_db",
  },
  server: {
    port: parseInt(process.env.PORT || "4000"),
    env: process.env.NODE_ENV || "development",
  },
  jwt: {
    secret: process.env.JWT_SECRET || "your_super_secret_key_change_this_in_production",
    expiration: process.env.JWT_EXPIRATION || "7d",
  },
};
