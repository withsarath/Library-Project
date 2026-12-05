import { sValidator } from "@hono/standard-validator";
import { Hono } from "hono";
import z from "zod";

const authRouter = new Hono();
type Author = {
  id: string;
  name: string;
  birthday?: Date | null;
};

const authors: Author[] = [
  { id: "1", name: "sarath" },
  { id: "2", name: "appu" },
  { id: "3", name: "appu", birthday: new Date() },
];

const authorSchema = z.object({
  name: z.string().min(1),
  birthday: z.coerce.date().optional(),
});
const updateSchema = z.object({
  name: z.string().min(1).optional(),
  birthday: z.coerce.date().nullable().optional(),
});

authRouter.get("/", (c) => {
  return c.json(authors);
});

authRouter.get("/:id", (c) => {
  const id = c.req.param("id");
  const author = authors.find((a) => a.id === id);
  if (author == null) {
    return c.json({ error: "Author not found" }, 404);
  }
  return c.json(author);
});

authRouter.post("/", sValidator("json", authorSchema), (c) => {
  const data = c.req.valid("json");
  const author = { id: crypto.randomUUID(), ...data };
  authors.push(author);
  return c.json(author, 201);
});

authRouter.put("/:id", sValidator("json", updateSchema), (c) => {
  const id = c.req.param("id");
  const data = c.req.valid("json");

  const author = authors.find((a) => a.id === id);
  if (author == null) {
    return c.json({ error: "Author not found" }, 404);
  }
  if (data.name !== undefined) {
    author.name = data.name;
  }
  if (data.birthday !== undefined) {
    author.birthday = data.birthday;
  }
  return c.json(author, 201);
});
authRouter.delete("/:id",(c) => {
  const id = c.req.param("id");

  const index = authors.findIndex((a) => a.id === id);
  if (index === -1) {
    return c.json({ error: "Author not found" }, 404);
  }
  authors.splice(index, 1)

  return c.body(null, 204);
});

export default authRouter;
