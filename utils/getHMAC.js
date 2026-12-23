function convertToHexString(buffer) {
  return Array.from(new Uint8Array(buffer))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export async function getHMAC(key, message) {
  const encoder = new TextEncoder();
  const encodedKey = encoder.encode(key);
  const encodedMessage = encoder.encode(message);

  const cryptoKeyObj = await crypto.subtle.importKey(
    "raw",
    encodedKey,
    {
      name: "HMAC",
      hash: "SHA-256",
    },
    false,
    ["sign"],
  );

  const HMACbuffer = await crypto.subtle.sign(
    "HMAC",
    cryptoKeyObj,
    encodedMessage,
  );

  return convertToHexString(HMACbuffer);
}
