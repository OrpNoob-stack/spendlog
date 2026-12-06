require("dotenv").config();
const app = require("./app");
const { connectDB } = require("./src/config/database");
const mongoose = require("mongoose");
async function main() {
  // Fail closed if the stable ownership secret is missing.
  require("./src/middleware/anonymousSession").getSecret();
  await connectDB();
  const server = app.listen(process.env.PORT || 3000, "0.0.0.0", () =>
    console.log("SpendLog ready on port " + (process.env.PORT || 3000)),
  );
  function close() {
    server.close(() => mongoose.disconnect().finally(() => process.exit(0)));
  }
  process.on("SIGTERM", close);
  process.on("SIGINT", close);
}
main().catch((e) => {
  console.error("Startup failed:", e.message);
  process.exit(1);
});
