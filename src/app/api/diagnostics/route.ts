import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { stripe } from "@/lib/stripe";

export const dynamic = "force-dynamic";

export async function GET() {
  const mongoUriRaw = process.env.MONGODB_URI?.trim();
  let mongoUriClean = mongoUriRaw;
  if (mongoUriClean && ((mongoUriClean.startsWith('"') && mongoUriClean.endsWith('"')) || (mongoUriClean.startsWith("'") && mongoUriClean.endsWith("'")))) {
    mongoUriClean = mongoUriClean.slice(1, -1).trim();
  }

  const hasPlaceholders = Boolean(mongoUriClean && /<[^>]+>/.test(mongoUriClean));
  const startsWithMongo = Boolean(mongoUriClean && (mongoUriClean.startsWith("mongodb://") || mongoUriClean.startsWith("mongodb+srv://")));

  let mongoConnected = false;
  let mongoError: string | null = null;

  if (mongoUriClean && !hasPlaceholders && startsWithMongo) {
    try {
      const client = await clientPromise;
      await client.db("admin").command({ ping: 1 });
      mongoConnected = true;
    } catch (err: any) {
      mongoError = err.message || String(err);
    }
  }

  const stripeSecret = process.env.STRIPE_SECRET_KEY?.trim();
  const stripePublishable = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY?.trim();

  return NextResponse.json({
    timestamp: new Date().toISOString(),
    status: mongoConnected ? "healthy" : "action_required",
    vercel: {
      env: process.env.VERCEL_ENV || "unknown",
      url: process.env.VERCEL_URL || null,
      projectProductionUrl: process.env.VERCEL_PROJECT_PRODUCTION_URL || null,
      commitSha: process.env.VERCEL_GIT_COMMIT_SHA || null,
      commitMessage: process.env.VERCEL_GIT_COMMIT_MESSAGE || null,
    },
    mongodb: {
      isSet: Boolean(mongoUriRaw),
      startsWithValidProtocol: startsWithMongo,
      hasPlaceholders,
      placeholderFound: hasPlaceholders ? mongoUriClean?.match(/<[^>]+>/)?.[0] : null,
      connected: mongoConnected,
      error: mongoError,
    },
    stripe: {
      secretKeySet: Boolean(stripeSecret),
      secretKeyPrefix: stripeSecret ? stripeSecret.slice(0, 7) + "..." : null,
      publishableKeySet: Boolean(stripePublishable),
      publishableKeyPrefix: stripePublishable ? stripePublishable.slice(0, 10) + "..." : null,
      stripeInstanceInitialized: Boolean(stripe),
    },
    environment: process.env.NODE_ENV || "unknown",
  });
}
