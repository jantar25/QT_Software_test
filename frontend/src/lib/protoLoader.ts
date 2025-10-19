import protobuf from "protobufjs";

let rootPromise: Promise<protobuf.Root> | null = null;

export async function loadProto() {
  if (!rootPromise) {
    rootPromise = protobuf.load("/user.proto");
  }
  return rootPromise;
}

export async function decodeUsers(buffer: ArrayBuffer) {
  const root = await loadProto();
  const UsersList = root.lookupType("proto.UsersList");
  const decoded = UsersList.decode(new Uint8Array(buffer));
  const obj = UsersList.toObject(decoded, { bytes: Uint8Array });
  return obj.users;
}

export async function decodePublicKey(buffer: ArrayBuffer) {
  const root = await loadProto();
  const PublicKey = root.lookupType("proto.PublicKey");
  const decoded = PublicKey.decode(new Uint8Array(buffer));
  const obj = PublicKey.toObject(decoded, { bytes: Uint8Array });
  return obj;
}
