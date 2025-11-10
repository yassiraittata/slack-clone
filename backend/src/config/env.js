import "dotenv/config";
import { port, str, cleanEnv } from "envalid";

const env = cleanEnv(process.env, {
  PORT: port({
    default: 5000,
  }),
  MONGO_URI: str(),
  CLERK_PUBLISHABLE_KEY: str(),
  CLERK_SECRET_KEY: str(),
  STREAM_API_KEY: str(),
  STREAM_API_SECRET: str(),
  SENTRY_DSN: str(),
  INNGEST_EVENT_KEY: str(),
  INNGEST_SIGNIN_KEY: str(),
});

export default env;
