import "dotenv/config";
import express from "express";
import { createServer } from "vite";
import submitContact from "../api/contact-submission.js";
import createBlogAccount from "../api/create-blog-account.js";
import subscribeNewsletter from "../api/subscribe-newsletter.js";

const app = express();
const vite = await createServer({
  server: { middlewareMode: true },
  appType: "spa",
});
const port = Number(process.env.VITE_DEV_PORT) || 3000;

app.disable("x-powered-by");
app.use(express.json({ limit: "16kb" }));
app.all("/api/contact-submission", submitContact);
app.all("/api/create-blog-account", createBlogAccount);
app.all("/api/subscribe-newsletter", subscribeNewsletter);
app.use(vite.middlewares);

app.listen(port, "0.0.0.0", () => {
  console.log(`Development server running at http://localhost:${port}`);
});
