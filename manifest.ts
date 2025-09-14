import { Manifest } from "deno-slack-sdk/mod.ts";
import { EvalJsDefinition } from "./functions/eval_js.ts";

export default Manifest({
  name: "custom-util-steps",
  description: "便利なカスタムステップを提供します",
  icon: "assets/icon.png",
  botScopes: [
    "commands",
    "chat:write",
    "chat:write.public",
    "chat:write.customize",
  ],
  functions: [EvalJsDefinition],
  outgoingDomains: [],
  types: [],
});
