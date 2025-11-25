#!/usr/bin/env node
import { Command } from "commander";
import inquirer from "inquirer";
import initCommand from "../src/commands/init.js";

const program = new Command();

async function main() {
  program
    .name("dojo-spas-toolkit")
    .description("CLI for generating Dojo RL agent projects with SPA interfaces")
    .version("1.0.4")
    .option("--name <name>", "Project directory name", "dojo-agent")
    .action(async (options) => {
      let name = options.name;
      if (!options.name || options.name === "dojo-agent") {
        const answers = await inquirer.prompt([
          {
            type: "input",
            name: "name",
            message: "Enter the name of the project directory:",
            default: "dojo-agent",
          },
        ]);
        name = answers.name;
      }
      await initCommand({ name });
    });

  // If no subcommand or options, prompt interactively
  if (process.argv.length <= 2) {
    await program.parseAsync([process.argv[0], process.argv[1], "--name", "dojo-agent"]);
  } else {
    await program.parseAsync(process.argv);
  }
}

main();
