/**
 * Encryption for the private library, shared by `scripts/encrypt-library.mjs`
 * (encrypts) and the /books/private page (decrypts in the browser).
 *
 * Everything under public/vault/ is world-readable ciphertext, so secrecy rests
 * entirely on the passphrase: keep it long and random.
 */
export type VaultMeta = { salt: string; iterations: number };
export type VaultChapter = {
  id: string;
  title: string;
  bookTitle: string;
  part: string;
  guide?: string;
};

const IV_BYTES = 12;

export function fromBase64(text: string): Uint8Array<ArrayBuffer> {
  return Uint8Array.from(atob(text), c => c.charCodeAt(0));
}

export async function deriveKey(
  passphrase: string,
  meta: VaultMeta
): Promise<CryptoKey> {
  const material = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(passphrase.replace(/\s/g, "")),
    "PBKDF2",
    false,
    ["deriveKey"]
  );
  return crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      hash: "SHA-256",
      salt: fromBase64(meta.salt),
      iterations: meta.iterations,
    },
    material,
    { name: "AES-GCM", length: 256 },
    true,
    ["encrypt", "decrypt"]
  );
}

/** `name` is authenticated, so one file can't be swapped for another. */
export async function seal(
  key: CryptoKey,
  name: string,
  text: string
): Promise<Uint8Array> {
  const iv = crypto.getRandomValues(new Uint8Array(IV_BYTES));
  const encoder = new TextEncoder();
  const data = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv, additionalData: encoder.encode(name) },
    key,
    encoder.encode(text)
  );
  const out = new Uint8Array(IV_BYTES + data.byteLength);
  out.set(iv);
  out.set(new Uint8Array(data), IV_BYTES);
  return out;
}

/** Throws if the key is wrong or the file was altered. */
export async function open(
  key: CryptoKey,
  name: string,
  bytes: ArrayBuffer
): Promise<string> {
  const data = await crypto.subtle.decrypt(
    {
      name: "AES-GCM",
      iv: new Uint8Array(bytes, 0, IV_BYTES),
      additionalData: new TextEncoder().encode(name),
    },
    key,
    new Uint8Array(bytes, IV_BYTES)
  );
  return new TextDecoder().decode(data);
}
