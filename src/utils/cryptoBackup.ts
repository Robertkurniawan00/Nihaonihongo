/**
 * Client-side AES-256-GCM + PBKDF2 backup encryption using Web Crypto API,
 * plus an explicit user-triggered WebDAV PUT/GET sync helper.
 * Passphrases are never persisted anywhere in storage.
 */
const PBKDF2_ITERATIONS = 150000;

export interface EncryptedEnvelope {
  format: "nihaonihongo-encrypted-backup";
  version: 1;
  salt: string;
  iv: string;
  ciphertext: string;
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function base64ToBytes(b64: string): Uint8Array {
  const binary = atob(b64);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}

async function deriveAesKey(passphrase: string, salt: Uint8Array): Promise<CryptoKey> {
  const enc = new TextEncoder();
  const baseKey = await globalThis.crypto.subtle.importKey(
    "raw",
    enc.encode(passphrase),
    "PBKDF2",
    false,
    ["deriveKey"]
  );
  return globalThis.crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: salt as BufferSource,
      iterations: PBKDF2_ITERATIONS,
      hash: "SHA-256",
    },
    baseKey,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"]
  );
}

export async function encryptBackupJson(
  plaintextJson: string,
  passphrase: string
): Promise<string> {
  if (passphrase.length < 6) {
    throw new Error("Passphrase minimal 6 karakter.");
  }
  const salt = globalThis.crypto.getRandomValues(new Uint8Array(16));
  const iv = globalThis.crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveAesKey(passphrase, salt);
  const encrypted = await globalThis.crypto.subtle.encrypt(
    { name: "AES-GCM", iv: iv as BufferSource },
    key,
    new TextEncoder().encode(plaintextJson)
  );
  const envelope: EncryptedEnvelope = {
    format: "nihaonihongo-encrypted-backup",
    version: 1,
    salt: bytesToBase64(salt),
    iv: bytesToBase64(iv),
    ciphertext: bytesToBase64(new Uint8Array(encrypted)),
  };
  return JSON.stringify(envelope, null, 2);
}

export async function decryptBackupJson(
  envelopeJson: string,
  passphrase: string
): Promise<string> {
  const parsed = JSON.parse(envelopeJson) as Partial<EncryptedEnvelope>;
  if (
    parsed.format !== "nihaonihongo-encrypted-backup" ||
    parsed.version !== 1 ||
    !parsed.salt ||
    !parsed.iv ||
    !parsed.ciphertext
  ) {
    throw new Error("Format backup terenkripsi tidak valid.");
  }
  const salt = base64ToBytes(parsed.salt);
  const iv = base64ToBytes(parsed.iv);
  const ciphertext = base64ToBytes(parsed.ciphertext);
  const key = await deriveAesKey(passphrase, salt);
  const decrypted = await globalThis.crypto.subtle.decrypt(
    { name: "AES-GCM", iv: iv as BufferSource },
    key,
    ciphertext as BufferSource
  );
  return new TextDecoder().decode(decrypted);
}

function buildBasicAuthHeader(username: string, password: string): string {
  return `Basic ${btoa(`${username}:${password}`)}`;
}

export async function webdavUpload(
  url: string,
  body: string,
  username: string,
  password: string,
  fetchFn: typeof fetch = fetch
): Promise<void> {
  const res = await fetchFn(url, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: buildBasicAuthHeader(username, password),
    },
    body,
  });
  if (!res.ok) {
    throw new Error(`WebDAV upload failed (${res.status}).`);
  }
}

export async function webdavDownload(
  url: string,
  username: string,
  password: string,
  fetchFn: typeof fetch = fetch
): Promise<string> {
  const res = await fetchFn(url, {
    method: "GET",
    headers: {
      Authorization: buildBasicAuthHeader(username, password),
    },
  });
  if (!res.ok) {
    throw new Error(`WebDAV download failed (${res.status}).`);
  }
  return res.text();
}
