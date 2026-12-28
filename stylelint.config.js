export default {
  extends: ["stylelint-config-standard-scss"],
  rules: {
    "at-rule-empty-line-before": null,
    "color-hex-length": "long",
    "custom-property-empty-line-before": null,
    "declaration-empty-line-before": null,
    "selector-class-pattern": [
      "^[a-z][a-zA-Z0-9]*$",
      { message: (selector) => `Expected class selector "${selector}" to be camelCase` },
    ],
    "value-keyword-case": ["lower", { ignoreKeywords: ["currentColor"] }],
  },
};
