import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) {
  throw new Error("Missing MONGODB_URI environment variable");
}

const globalForMongo = globalThis;

if (!globalForMongo._mongoClient) {
  globalForMongo._mongoClient = new MongoClient(uri);
}

if (!globalForMongo._mongoClientPromise) {
  globalForMongo._mongoClientPromise = globalForMongo._mongoClient.connect();
}

const db = globalForMongo._mongoClient.db("goodgather");

const baseURL =
  process.env.BETTER_AUTH_URL || "https://good-gather-platfrom-app.vercel.app";

export const auth = betterAuth({
  baseURL,
  secret: process.env.BETTER_AUTH_SECRET,
  trustedOrigins: [
    "https://good-gather-platfrom-app.vercel.app",
    "https://good-gather-platform.vercel.app",
    "http://localhost:3000",
  ],
  database: mongodbAdapter(db),
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    },
  },
});