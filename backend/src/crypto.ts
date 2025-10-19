import crypto from "crypto";

export type KeyPair = {
  publicKeyPem: string;
  privateKeyPem: string;
  algorithm: string;
};

let keypair: KeyPair | null = null;

export function ensureKeypair(): KeyPair {
  if (keypair) return keypair;

  // generate an RSA keypair (2048 bits)
  const { publicKey, privateKey } = crypto.generateKeyPairSync("rsa", {
    modulusLength: 2048,
    publicKeyEncoding: { type: "spki", format: "pem" },
    privateKeyEncoding: { type: "pkcs8", format: "pem" }
  });

  keypair = {
    publicKeyPem: publicKey,
    privateKeyPem: privateKey,
    algorithm: "RSA"
  };

  return keypair;
}

export function signData(data: string): Buffer {
  const kp = ensureKeypair();

  return crypto.sign(
    "sha384", // The hash algorithm to use *inside* PSS
    Buffer.from(data, "utf8"), // The raw data to sign
    {
      key: kp.privateKeyPem,
      padding: crypto.constants.RSA_PKCS1_PSS_PADDING, // Specify PSS padding
      saltLength: 32 // Recommended salt length for SHA-384
    }
  );
}