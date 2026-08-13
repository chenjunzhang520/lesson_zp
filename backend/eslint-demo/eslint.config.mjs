import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  { 
    files: ["**/*.{js,mjs,cjs}"], 
    plugins: { js }, extends: ["js/recommended"], 
    languageOptions: { globals: {...globals.browser, ...globals.node} },
    rules: {
      // 2 表示错误  2=error 级别  1=warn 警告  0=off 关闭
      "no-var": 2, // 不能用var
      "no-console": 1, // 开发时用，上线后不用
      "quotes": ["error", "double"], // 引号必须使用双引号
      "semi": ["error", "always"], // 分号必须使用
      "indent": ["error", 2], // 缩进必须使用2个空格
    }
  },
]);
