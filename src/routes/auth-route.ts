import { Hono } from "hono";
import { db } from "../db/db.ts";
import z from "zod";
import { sValidator } from "@hono/standard-validator";
import { userTable } from "../db/schema.ts";
import { eq } from "drizzle-orm";


const userRouter = new Hono();

//zod validation
export const registerSchema = z.object({
  email: z.email().min(1),
  password: z.string().min(8)
});
export const loginSchema = z.object({
  email: z.email().min(1),
  password: z.string().min(1)
});

userRouter.post("/register", async (c) => {

})
userRouter.post("/login", async (c) => {
  
})

export default userRouter