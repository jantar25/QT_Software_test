async function importRsaPublicKey(pem: string) {
  const b64 = pem
    .replace(/-----BEGIN PUBLIC KEY-----/, "")
    .replace(/-----END PUBLIC KEY-----/, "")
    .replace(/\s+/g, "");

  const binaryDer = Uint8Array.from(atob(b64), c => c.charCodeAt(0));

  return crypto.subtle.importKey(
    "spki",
    binaryDer.buffer,
    {
      name: "RSA-PSS",
      hash: "SHA-384"
    },
    false,
    ["verify"]
  );
}

export async function verifySignature(publicPem: string, email: string, signature: Uint8Array) {
  const key = await importRsaPublicKey(publicPem);
  const enc = new TextEncoder();
  const dataBuffer =  enc.encode(email)
  const domSignature = new Uint8Array(signature)
  
  const verified = await crypto.subtle.verify(
    { name: "RSA-PSS", saltLength: 32 },
    key,
    domSignature,
    dataBuffer
  );
  console.log("Signature verified:", verified);
  return verified;
}
