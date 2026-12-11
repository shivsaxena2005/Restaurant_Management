import { handleChat } from "../../server/chatCore.js";

// Netlify Function (v2). Reached at /api/chat via the redirect in netlify.toml.
export default async (req, context) => {
  if (req.method !== "POST") return Response.json({ error: "Method not allowed" }, { status: 405 });
  let body;
  try { body = await req.json(); } catch { return Response.json({ error: "Invalid request." }, { status: 400 }); }
  const { status, data } = await handleChat(body, context?.ip);
  return Response.json(data, { status });
};
