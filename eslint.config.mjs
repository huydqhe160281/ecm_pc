/** @type {import('eslint').Linter.Config} */
export default [
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "dist/**",
      "*.config.{js,mjs,cjs,ts}",
      ".husky/**",
    ],
  },
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    rules: {
      // Basic rules - có thể mở rộng sau
      "no-unused-vars": "warn",
      "no-console": "warn",
    },
  },
];
