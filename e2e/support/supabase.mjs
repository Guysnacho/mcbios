// A stand-in for the suite and Supabase Auth that the Next server can reach: before it lets /dashboard through,
// the proxy looks up the org and asks who is signed in, and a browser route can't answer a server's request.
import { createServer } from "node:http";

import { readFileSync } from "node:fs";

const USER = JSON.parse(readFileSync(new URL("./user.json", import.meta.url), "utf8"));

const ORG = JSON.parse(readFileSync(new URL("./org.json", import.meta.url), "utf8"));

createServer((req, res) => {
  const signedIn = /^Bearer [\w-]+\.[\w-]+\.[\w-]+$/.test(req.headers.authorization ?? "");
  const body = req.url?.startsWith("/api/org/by-name/")
    ? ORG
    : req.url?.startsWith("/auth/v1/user") && signedIn
      ? USER
      : null;
  res.writeHead(req.url === "/" || body ? 200 : 401, {
    "content-type": "application/json",
    "access-control-allow-origin": "*",
    "access-control-allow-headers": "*",
  });
  res.end(JSON.stringify(body ?? {}));
}).listen(3151, "127.0.0.1");
