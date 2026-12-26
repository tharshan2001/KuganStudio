// Set a new password for an admin account:
//   node scripts/reset-admin.mjs <database host> <database user>
// It asks for the database password, shows the accounts, then asks for the new
// password. Nothing typed is printed or saved.
import readline from "node:readline";
import { Writable } from "node:stream";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const [host, user] = process.argv.slice(2);
if (!process.env.MONGODB_URI && !(host && user)) {
  console.log("Usage: node scripts/reset-admin.mjs <database host> <database user>");
  process.exit(1);
}

let hidden = false;
const output = new Writable({
  write(chunk, encoding, done) {
    if (!hidden) process.stdout.write(chunk, encoding);
    done();
  },
});
const input = readline.createInterface({ input: process.stdin, output, terminal: Boolean(process.stdin.isTTY) });
const lines = input[Symbol.asyncIterator]();

async function ask(question, secret = false) {
  process.stdout.write(question);
  hidden = secret;
  const { value = "" } = await lines.next();
  hidden = false;
  if (secret) process.stdout.write("\n");
  return value;
}

async function main() {
  const uri = process.env.MONGODB_URI
    ?? `mongodb+srv://${user}:${encodeURIComponent(await ask("Database password: ", true))}@${host}/kuganstudio?retryWrites=true&w=majority`;

  await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
  const users = mongoose.connection.db.collection("users");
  const accounts = await users.find({}, { projection: { email: 1, role: 1 } }).toArray();
  if (!accounts.length) throw new Error("There are no accounts in this database");

  console.log("\nAccounts:");
  accounts.forEach((account, index) => console.log(`  ${index + 1}. ${account.email} (${account.role})`));
  const account = accounts[Number(await ask("\nNumber of the account to use: ")) - 1];
  if (!account) throw new Error("No account has that number");

  const password = await ask("New password (10 characters or more): ", true);
  if (password.length < 10) throw new Error("The password is too short");
  if ((await ask("Type it again: ", true)) !== password) throw new Error("The two passwords differ");

  if (account.role !== "admin" && (await ask("This account is not an admin. Make it one? (y/n) ")) !== "y")
    throw new Error("Nothing changed");

  await users.updateOne({ _id: account._id }, { $set: { password: await bcrypt.hash(password, 10), role: "admin", updatedAt: new Date() } });
  console.log(`\nDone. Sign in with ${account.email} and the new password.`);
}

main()
  .catch((error) => {
    console.log(`\nStopped: ${error.message}`);
    process.exitCode = 1;
  })
  .finally(async () => {
    input.close();
    await mongoose.disconnect();
  });
