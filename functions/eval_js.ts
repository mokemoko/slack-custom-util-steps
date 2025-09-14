import { DefineFunction, Schema, SlackFunction } from "deno-slack-sdk/mod.ts";

export const EvalJsDefinition = DefineFunction({
  callback_id: "eval_js",
  title: "JavaScript文字列を実行",
  description: "指定された文字列をJavaScriptとして実行し、結果を返します",
  source_file: "functions/eval_js.ts",
  input_parameters: {
    properties: {
      code: {
        type: Schema.types.string,
        description: "JavaScriptコードとして実行したい文字列",
      },
    },
    required: ["code"],
  },
  output_parameters: {
    properties: {
      result: {
        type: Schema.types.string,
        description: "JavaScriptコードの実行結果（評価値）",
      },
      error: {
        type: Schema.types.string,
        description:
          "JavaScriptコードの実行中にエラーが発生した場合、そのエラーメッセージ",
      },
    },
    required: [],
  },
});

export default SlackFunction(EvalJsDefinition, async ({ inputs }) => {
  const code = String(inputs.code ?? "");
  try {
    const AsyncFunction =
      Object.getPrototypeOf(async function () {}).constructor;
    const fn = new AsyncFunction(`"use strict";\nreturn ${code}`);
    const value = await fn();

    return { outputs: { result: String(value) } };
  } catch (e) {
    console.error(e);
    return { error: "スクリプトの実行に失敗しました" };
  }
});
