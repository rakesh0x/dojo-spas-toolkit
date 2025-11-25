import fs from "fs-extra";
import path from "path";
import inquirer from "inquirer";

console.log("Dojo SPA Toolkit postinstall script is running...");

// Export as default for CLI usage
export default async function initCommand(opts) {
  const name = opts.name || "dojo-agent";
  const targetDir = path.resolve(process.cwd(), name);

  if (fs.existsSync(targetDir)) {
    console.error(`Error: Folder "${name}" already exists.`);
    process.exit(1);
  }

  console.log("Creating project:", name);

  const templateDir = path.resolve(
    new URL(import.meta.url).pathname,
    "../../templates/agent"
  );

  await fs.copy(templateDir, targetDir);

  const spaSrc = path.resolve(
    new URL(import.meta.url).pathname,
    "../../templates/spa"
  );
  await fs.copy(spaSrc, path.join(targetDir, "spa"));

  console.log("");
  console.log("Project created at ./" + name);
  console.log("Next:");
  console.log(`  cd ${name}`);
  console.log("  python agent.py");
}
