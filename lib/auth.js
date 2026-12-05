import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";
import { nextCookies } from "better-auth/next-js";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGODB_URI);
const db = client.db("skillswapLive");

export const auth = betterAuth({
  database: mongodbAdapter(db, { client }),
  emailAndPassword: {
    enabled: true,
    autoSignIn: true, // user is logged in right after registering
    minPasswordLength: 6, // assignment rule: at least 6 characters
  },
  plugins: [
    jwt(), // gives us tokens to protect the Express API
    nextCookies(), // must stay last
  ],
});