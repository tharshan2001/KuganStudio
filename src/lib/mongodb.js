import mongoose from "mongoose";
import { getCloudflareContext } from "@opennextjs/cloudflare";

// Cloudflare Workers do not let one request use a connection another request
// opened, so there each request gets its own. Elsewhere (the build) one is shared.
const perRequest = new WeakMap();
let shared = null;

function requestContext() {
  // next dev hands every request the same stand-in context, so share one connection there
  if (process.env.NODE_ENV === "development") return null;
  try {
    return getCloudflareContext().ctx;
  } catch {
    return null; // not running in a Worker
  }
}

function open(ctx) {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("Please define MONGODB_URI");

  const connection = mongoose.createConnection();
  connection.set("autoIndex", false); // indexes are made once, in defineModel
  connection.set("autoCreate", false);
  const entry = { connection, ready: connection.openUri(uri, { serverSelectionTimeoutMS: 5000, maxPoolSize: 5 }) };
  entry.ready.catch(() => {
    // try again on the next call
    if (ctx) perRequest.delete(ctx);
    else shared = null;
  });

  // Hang up once the page has been sent, so Atlas does not fill with idle connections
  ctx?.waitUntil(new Promise((resolve) => setTimeout(resolve, 25000)).then(() => connection.close()).catch(() => {}));
  return entry;
}

function current() {
  const ctx = requestContext();
  if (!ctx) return (shared ??= open(null));
  if (!perRequest.has(ctx)) perRequest.set(ctx, open(ctx));
  return perRequest.get(ctx);
}

export async function connectDB() {
  const { connection, ready } = current();
  await ready;
  return connection;
}

const indexed = new Set();

// A model that always uses the current request's connection
export function defineModel(name, schema) {
  const model = () => {
    const { connection } = current();
    const found = connection.models[name] || connection.model(name, schema);
    if (!indexed.has(name)) {
      indexed.add(name);
      found.createIndexes().catch(() => indexed.delete(name));
    }
    return found;
  };

  return new Proxy(function () {}, {
    get: (_, key) => {
      const target = model();
      const value = target[key];
      return typeof value === "function" ? value.bind(target) : value;
    },
    construct: (_, args) => new (model())(...args),
  });
}
