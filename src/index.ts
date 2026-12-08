import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import authorRoutes from './routes/author-route.ts'
import authRoutes from './routes/auth-route.ts'
import { env } from './data/env.ts';

const app = new Hono()

app.get("/health", (c) =>{
   return c.json({status: "OK"})
});

app.route("/authors", authorRoutes);
app.route("/users", authRoutes);

serve({
  fetch: app.fetch,
  port: env.PORT
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})
