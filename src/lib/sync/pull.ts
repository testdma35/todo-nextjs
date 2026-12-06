import type { PullResponse } from "replicache";

const MAX_PULL_BYTES = 4 * 1024 * 1024;

export async function pull(cookie: number | null, clientGroupID: string): Promise<PullResponse> {
  const res = await fetch("/api/replicache/pull", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ cookie, clientGroupID, pullVersion: 1, schemaVersion: "" }),
  });
  if (!res.ok) {
    throw new Error(`Pull failed: ${res.status}`);
  }
  const length = Number(res.headers.get("content-length") ?? 0);
  if (length > MAX_PULL_BYTES) {
    console.warn(`Large pull: ${length} bytes`);
  }
  return (await res.json()) as PullResponse;
}
