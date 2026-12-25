import "server-only";
import mongoose from "mongoose";

/**
 * Keep the connection and in-flight connection promise on globalThis so hot
 * reloads in development reuse the same MongoDB connection.
 *
 * @type {typeof globalThis & {
 *   mongoose?: {
 *     conn: import("mongoose").Connection | null;
 *     promise: Promise<import("mongoose").Connection> | null;
 *   };
 * }}
 */
const globalWithMongoose = globalThis;

const cached =
  globalWithMongoose.mongoose ??
  (globalWithMongoose.mongoose = { conn: null, promise: null });

/** @returns {Promise<import("mongoose").Connection>} */
export default async function connectToDatabase() {
  if (cached.conn) {
    return cached.conn;
  }

  // Prefer the conventional name while supporting the existing env key.
  const uri = process.env.MONGODB_URI || process.env.MONOGO_URI;
  if (!uri) {
    throw new Error("Set MONGODB_URI in your environment to connect to MongoDB.");
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(uri).then(() => mongoose.connection);
  }

  try {
    cached.conn = await cached.promise;
  } catch (error) {
    cached.promise = null;
    throw error;
  }

  return cached.conn;
}
