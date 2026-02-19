import type {State} from "./state.js"

export function cleanInput(str:string):string[]{
str = str.toLowerCase().trim();
if (str.length==0) return [];
return str.split(/\s+/)
}

export function startREPL(state:State) {
  state.rl.prompt();

  state.rl.on("line", async (input) => {
    const inputArray = cleanInput(input);

    if (inputArray.length === 0) {
      state.rl.prompt();
      return;
    }

    const commandName = inputArray[0];
    const command = state.commands[commandName];
    const args = inputArray.slice(1)
    if (!command) {
      console.log("Unknown command");
      state.rl.prompt();
      return;
    }

    try {
      await command.callback(state, ...args);
    } catch (err) {
      console.error(err);
    }

    state.rl.prompt();
  });
}
