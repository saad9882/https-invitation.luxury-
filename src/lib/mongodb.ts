import { MongoClient } from "mongodb";
import dns from "dns";

// Use standard public DNS resolvers as fallback to ensure SRV records resolve cleanly
try {
  dns.setServers(["8.8.8.8", "1.1.1.1"]);
} catch {
  // Ignore in environments where setServers is restricted
}

// Fail fast (10s) instead of the driver default (30s) so a bad cluster address
// surfaces as a clear error before serverless function timeouts kick in.
const options = { serverSelectionTimeoutMS: 10000 };

const globalWithMongo = globalThis as typeof globalThis & {
  _mongoClientPromise?: Promise<MongoClient>;
};

/**
 * Thrown when MONGODB_URI is missing or still contains template placeholders.
 * The message is meant for server logs only — never send it to the browser.
 */
export class DatabaseConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DatabaseConfigError";
  }
}

function getMongoUri(): string {
  let uri = process.env.MONGODB_URI?.trim();
  if (uri && ((uri.startsWith('"') && uri.endsWith('"')) || (uri.startsWith("'") && uri.endsWith("'")))) {
    uri = uri.slice(1, -1).trim();
  }
  if (!uri) {
    throw new DatabaseConfigError(
      'Missing environment variable "MONGODB_URI". Set it in your Vercel Project Settings -> Environment Variables, then redeploy.'
    );
  }
  if (/<[^>]+>/.test(uri)) {
    const placeholder = uri.match(/<[^>]+>/)?.[0] || "<placeholder>";
    throw new DatabaseConfigError(
      `Environment variable "MONGODB_URI" still contains placeholder "${placeholder}". Remove the angle brackets and enter your actual password in Vercel.`
    );
  }
  if (!uri.startsWith("mongodb://") && !uri.startsWith("mongodb+srv://")) {
    throw new DatabaseConfigError(
      `Environment variable "MONGODB_URI" must start with "mongodb://" or "mongodb+srv://", but begins with "${uri.slice(0, 15)}...". Check for leading spaces or quotes in Vercel.`
    );
  }
  return uri;
}

// Create a lazy-thenable object that acts exactly like a Promise but only
// initiates the database connection when it is actively awaited or .then() is called.
// This keeps `next build` working even when MONGODB_URI is not available at build time.
const clientPromise = ({
  then(
    onfulfilled?: ((value: MongoClient) => any) | null,
    onrejected?: ((reason: any) => any) | null
  ): Promise<any> {
    if (!globalWithMongo._mongoClientPromise) {
      let uri: string;
      try {
        uri = getMongoUri();
      } catch (error) {
        return Promise.reject(error).then(onfulfilled, onrejected);
      }
      const client = new MongoClient(uri, options);
      globalWithMongo._mongoClientPromise = client.connect().catch((error) => {
        // Do not cache a failed connection: let the next request retry.
        globalWithMongo._mongoClientPromise = undefined;
        throw error;
      });
    }
    return globalWithMongo._mongoClientPromise.then(onfulfilled, onrejected);
  }
} as unknown) as Promise<MongoClient>;

export default clientPromise;
export { clientPromise };
