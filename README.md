# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `oxlint-tsgolint` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.

## Deploying to GitHub Pages

The site deploys automatically to GitHub Pages when changes are pushed to `main`.
In the repository settings, open **Pages** and select **GitHub Actions** as the
build and deployment source.

To connect `nkbinnovation.in`, add these DNS records with your domain provider:

| Type | Host/name | Value |
| --- | --- | --- |
| A | `@` (or blank) | `185.199.108.153` |
| A | `@` (or blank) | `185.199.109.153` |
| A | `@` (or blank) | `185.199.110.153` |
| A | `@` (or blank) | `185.199.111.153` |
| CNAME | `www` | `tejaswi91.github.io` |

Keep any other DNS records you use (such as MX records). Once the DNS changes
have propagated, add `nkbinnovation.in` as the custom domain under **Settings >
Pages** and enable **Enforce HTTPS** when it becomes available.
