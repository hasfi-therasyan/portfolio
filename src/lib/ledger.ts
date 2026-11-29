export interface LedgerEntry {
  id: string;
  index: number;
  exhibitId: string;
  title: string;
  summary: string;
  timestamp: string;
  prevHash: string;
  hash: string;
  tampered?: boolean;
}

export async function sha256(message: string): Promise<string> {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest("SHA-256", msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function computeEntryHash(
  index: number,
  exhibitId: string,
  title: string,
  summary: string,
  timestamp: string,
  prevHash: string
): Promise<string> {
  const payload = `${index}|${exhibitId}|${title}|${summary}|${timestamp}|${prevHash}`;
  return sha256(payload);
}

export async function verifyChain(
  entries: LedgerEntry[]
): Promise<{ valid: boolean; brokenFromIndex: number | null; verified: LedgerEntry[] }> {
  let brokenFromIndex: number | null = null;
  const verified: LedgerEntry[] = [];

  for (let i = 0; i < entries.length; i++) {
    const entry = entries[i];
    const expectedPrev = i === 0 ? "0".repeat(64) : entries[i - 1].hash;
    const expectedHash = await computeEntryHash(
      entry.index,
      entry.exhibitId,
      entry.title,
      entry.summary,
      entry.timestamp,
      expectedPrev
    );

    const isBroken =
      brokenFromIndex !== null ||
      entry.prevHash !== expectedPrev ||
      entry.hash !== expectedHash;

    if (isBroken && brokenFromIndex === null) {
      brokenFromIndex = i;
    }

    verified.push({
      ...entry,
      tampered: isBroken,
    });
  }

  return {
    valid: brokenFromIndex === null,
    brokenFromIndex,
    verified,
  };
}
