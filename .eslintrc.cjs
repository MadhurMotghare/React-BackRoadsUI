module.exports = {
  parser: "@typescript-eslint/parser", // Tells ESLint to use the TS parser
  parserOptions: {
    ecmaVersion: 2020,
    sourceType: "module",
    ecmaFeatures: { jsx: true },
  },
  settings: {
    react: { version: "detect" }, // Auto-detect React version
  },
  plugins: ["@typescript-eslint", "react", "react-hooks"],
  extends: [
    "eslint:recommended", // Base rules
    "plugin:react/recommended", // React rules
    "plugin:react-hooks/recommended", // React hooks rules
    "plugin:@typescript-eslint/recommended", // TS rules
    "prettier", // Disables conflicting rules
  ],
  rules: {
    // Add or override rules here if needed
  },
};
