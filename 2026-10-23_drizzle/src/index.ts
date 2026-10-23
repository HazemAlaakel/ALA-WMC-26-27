import "dotenv/config";
import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { students } from "./db/schema.js";
const client = createClient({
  url: process.env.DB_FILE_NAME!,
});

const db = drizzle({ client });


// INSERT a student
await db.insert(students).values({
  name: "Hazem",
  age: 25,
  grade: 1,
});

// SELECT all students
const result = await db.select().from(students);

console.log("Students in database:");
console.log(result);