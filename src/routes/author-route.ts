import { sValidator } from "@hono/standard-validator";
import { Hono } from "hono";
import z from "zod";
import { db } from "../db/db.ts";
import { eq } from "drizzle-orm";
import { AuthorTable } from "../db/schema.ts";

const authRouter = new Hono();
type Author = {
  id: string;
  name: string;
  birthday?: Date | null;
};

const authorSchema = z.object({
  name: z.string().min(1),
  birthday: z.coerce.date().optional(),
});
const updateSchema = z.object({
  name: z.string().min(1).optional(),
  birthday: z.coerce.date().nullable().optional(),
});

authRouter.get("/", async (c) => {
  const authors = await db.query.AuthorTable.findMany();
  return c.json(authors);
});

authRouter.get("/:id", async (c) => {
  const id = c.req.param("id");
  const author = await db.query.AuthorTable.findFirst({
    where: { id },
  });
  if (author == null) {
    return c.json({ error: "Author not found" }, 404);
  }
  return c.json(author);
});

authRouter.post("/", sValidator("json", authorSchema), async (c) => {
  const data = c.req.valid("json");
  const [author] = await db.insert(AuthorTable).values(data).returning();
  return c.json(author, 201);
});

authRouter.put("/:id", sValidator("json", updateSchema), async (c) => {
  const id = c.req.param("id");
  const data = c.req.valid("json");

  const [author] = await db
    .update(AuthorTable)
    .set(data)
    .where(eq(AuthorTable.id, id))
    .returning();
  if (author == null) {
    return c.json({ error: "Author not found" }, 404);
  }
  return c.json(author, 201);
});
authRouter.delete("/:id", async (c) => {
  const id = c.req.param("id");

  await db.delete(AuthorTable).where(eq(AuthorTable.id, id))

  return c.body(null, 204);
});

export default authRouter;
