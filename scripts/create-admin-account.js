const { pbkdf2Sync, randomBytes } = require("node:crypto");
const { createInterface } = require("node:readline");

function ask(question) {
  const readline = createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => readline.question(question, (answer) => {
    readline.close();
    resolve(answer.trim());
  }));
}

function askHidden(question) {
  return new Promise((resolve, reject) => {
    if (!process.stdin.isTTY || typeof process.stdin.setRawMode !== "function") {
      reject(new Error("Run this script in an interactive terminal so the password can be hidden."));
      return;
    }

    process.stdout.write(question);
    let value = "";
    const input = process.stdin;
    const finish = (result, error) => {
      input.removeListener("data", onData);
      input.setRawMode(false);
      input.pause();
      process.stdout.write("\n");
      if (error) reject(error);
      else resolve(result);
    };
    const onData = (chunk) => {
      const character = chunk.toString();
      if (character === "\u0003") {
        finish("", new Error("Cancelled."));
      } else if (character === "\r" || character === "\n") {
        finish(value);
      } else if (character === "\u007f" || character === "\b") {
        value = value.slice(0, -1);
      } else if (character.length === 1 && character >= " ") {
        value += character;
      }
    };

    input.resume();
    input.setRawMode(true);
    input.on("data", onData);
  });
}

function sqlLiteral(value) {
  return `'${value.replace(/'/g, "''")}'`;
}

async function main() {
  const username = await ask("Admin username (3-32 letters, numbers, . _ or -): ");
  const fullName = await ask("Full name: ");
  if (!/^[a-zA-Z0-9._-]{3,32}$/.test(username)) {
    throw new Error("Username must be 3-32 characters and contain only letters, numbers, ., _ or -.");
  }
  if (!fullName || fullName.length > 120) {
    throw new Error("Full name is required and must be 120 characters or fewer.");
  }

  const password = await askHidden("Password (minimum 12 characters): ");
  const confirmation = await askHidden("Confirm password: ");
  if (password.length < 12) throw new Error("Password must contain at least 12 characters.");
  if (password !== confirmation) throw new Error("Passwords do not match.");

  const salt = randomBytes(16).toString("hex");
  const passwordHash = pbkdf2Sync(password, salt, 100000, 64, "sha512").toString("hex");
  process.stdout.write(
    "\nCopy and run this SQL once in the Supabase SQL Editor:\n\n" +
    `insert into public.admin_users (username, full_name, role, password_hash, salt, active) values (${sqlLiteral(username)}, ${sqlLiteral(fullName)}, 'super_admin', ${sqlLiteral(passwordHash)}, ${sqlLiteral(salt)}, true);\n`
  );
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : "Could not generate admin account SQL.");
  process.exitCode = 1;
});
