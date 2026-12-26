import "dotenv/config";
import { sql } from "drizzle-orm";
import { db } from "@/db";

async function testDatabase() {
  try {
    const result = await db.execute(sql`SELECT NOW()`);

    console.log("Database connected successfully");
    console.log(result);
  } catch (error) {
    console.error("Database connection failed", error);
    process.exit(1);
  }
}

testDatabase();
