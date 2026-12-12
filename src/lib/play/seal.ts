export interface SealedBackup {
  iv: string;
  salt: string;
  payload: string;
}

function bytesToB64(bytes: Uint8Array): string {
  let bin = "";
  for (const byte of bytes) bin += String.fromCharCode(byte);
  return btoa(bin);
}

function b64ToBytes(value: string): Uint8Array {
  const bin = atob(value);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

async function derive(passphrase: string, salt: Uint8Array): Promise<CryptoKey> {
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(passphrase), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", salt: salt as BufferSource, iterations: 120_000, hash: "SHA-256" },
    base,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}

/** La nube solo recibe esto. El nombre y el teléfono no salen de la tablet en claro. */
export async function sealBackup(json: string, passphrase: string): Promise<SealedBackup> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await derive(passphrase, salt);
  const cipher = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(json));
  return { iv: bytesToB64(iv), salt: bytesToB64(salt), payload: bytesToB64(new Uint8Array(cipher)) };
}

export async function openBackup(sealed: SealedBackup, passphrase: string): Promise<string | null> {
  try {
    const salt = b64ToBytes(sealed.salt);
    const iv = b64ToBytes(sealed.iv);
    const key = await derive(passphrase, salt);
    const clear = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: iv as BufferSource },
      key,
      b64ToBytes(sealed.payload) as BufferSource,
    );
    return new TextDecoder().decode(clear);
  } catch {
    return null;
  }
}
