import path from "path";
import protobuf from "protobufjs";

const protoPath = path.join(__dirname, "..", "proto", "user.proto");

let rootPromise = protobuf.load(protoPath);

export async function getTypes() {
  const root = await rootPromise;
  const User = root.lookupType("proto.User");
  const UsersList = root.lookupType("proto.UsersList");
  const PublicKey = root.lookupType("proto.PublicKey");
  return { root, User, UsersList, PublicKey };
}
