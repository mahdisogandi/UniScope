const ACCESS_CODE_ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";

export function generateAccessCode(): string {
  const randomBytes = crypto.getRandomValues(new Uint8Array(32));

  return Array.from(
    randomBytes,
    (byte) => ACCESS_CODE_ALPHABET[byte & 31],
  ).join("");
}

export async function hashAccessCode(accessCode: string): Promise<string> {
  const encoded = new TextEncoder().encode(accessCode);

  const digest = await crypto.subtle.digest("SHA-256", encoded);

  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}
