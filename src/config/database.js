import "dotenv/config"
import pg from "pg";

const { Client } = pg;

export const client = new Client({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password:process.env.DB_PASS,
    database: pracess.env.DB_NAME
});