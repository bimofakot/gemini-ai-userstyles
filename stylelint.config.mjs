/** @type {import("stylelint").Config} */
export default {
  extends: ["stylelint-config-standard"],
  rules: {
    "at-rule-disallowed-list": ["import"],
    "at-rule-no-unknown": [
      true,
      {
        ignoreAtRules: ["-moz-document"],
      },
    ],
    "at-rule-no-vendor-prefix": null,
    "custom-property-pattern": null,
    "no-descending-specificity": null,
    "selector-class-pattern": null,
    "selector-id-pattern": null,
  },
};
