import "dotenv/config";
import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { eq } from "drizzle-orm";
import { students } from "./db/schema.js";
const client = createClient({
  url: process.env.DB_FILE_NAME!,
});

const db = drizzle({ client });


// INSERT a student
const [student] = await db.insert(students).values({
  name: "Hazem",
  age: 25,
  grade: 1,
}).returning();
console.log("New user created!");

// SELECT all students
const result = await db.select().from(students);

console.log("Students in database:");
console.log(result);

// UPDATE the student created above
await db
  .update(students)
  .set({ age: 26 })
  .where(eq(students.id, student.id));
console.log("User info updated!");

// DELETE the student created above
await db.delete(students).where(eq(students.id, student.id));
console.log("User deleted!");

client.close();
