
export async function fetchPublicKey() {
  const res = await fetch("http://localhost:5000/users/publicKey");
  const buf = await res.arrayBuffer();
  const { algorithm, key } = await (await import("./protoLoader")).decodePublicKey(buf);
  console.log("Fetched public key with algorithm:", algorithm);
  return new TextDecoder().decode(key);
}

export async function fetchUsersProto() {
  const res = await fetch("http://localhost:5000/users/export");
  const buf = await res.arrayBuffer();
  return (await import("./protoLoader")).decodeUsers(buf);
}