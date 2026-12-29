
import "dotenv/config";
import { app } from "./app.js";
import { connectDB } from "./config/db.js";

const PORT = 4000;

const startServer = async () => {
  console.log("1. Starting server...");

  console.log(
    "2. MongoDB URI found:",
    !!process.env.MONGODB_URI
  );

  const databaseUsername = process.env.MONGODB_URI?.match(
    /^mongodb\+srv:\/\/([^:]+)/
  )?.[1];

  console.log("3. Database username:", JSON.stringify(databaseUsername));

  await connectDB();

  console.log("4. Database function completed");

  app.listen(PORT, () => {
    console.log(`Orqestra API is running on port ${PORT}`);
  });
};

startServer();
