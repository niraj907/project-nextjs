import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error(
    'Please define the MONGODB_URI environment variable inside your environment configuration (.env or .env.local)'
  );
}

/**
 * Interface representing the structure of our cached Mongoose connection.
 */
interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

/**
 * Extend the NodeJS global type to store the cached connection.
 * This prevents creating multiple connections during hot-reloads in development.
 */
declare global {
  // eslint-disable-next-line no-var
  var mongoose: MongooseCache | undefined;
}

// Check if there is already a cached connection in the global object
if (!global.mongoose) {
  global.mongoose = { conn: null, promise: null };
}
const cached = global.mongoose;


/**
 * Connects to MongoDB using the MONGODB_URI environment variable.
 * Caches the connection to prevent redundant connections in development.
 * 
 * @returns {Promise<typeof mongoose>} The connected Mongoose instance.
 */
async function dbConnect(): Promise<typeof mongoose> {
  // Return cached connection if it exists
  if (cached.conn) {
    return cached.conn;
  }

  // If there is no existing connection promise, create one
  if (!cached.promise) {
    const opts = {
      bufferCommands: false, // Disable commands buffering to prevent hanging requests when the connection is down
    };

    cached.promise = mongoose.connect(MONGODB_URI!, opts).then((mongooseInstance) => {
      return mongooseInstance;
    });
  }

  try {
    // Await the connection promise to resolve
    cached.conn = await cached.promise;
  } catch (error) {
    // If connection fails, clear the cached promise so we can retry on next request
    cached.promise = null;
    throw error;
  }

  return cached.conn;
}

export default dbConnect;
