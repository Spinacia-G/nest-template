# Backend Template

---

## Description

Temporary backend server.

## Project setup

```bash
$ pnpm install
```

## Compile and run the project

```bash
# watch mode
$ pnpm run start:dev
```

## Build

```bash
# Compile TypeScript to `dist` folder (the build output contains runtime JavaScript only; it does not include `node_modules`)
$ pnpm run build

# Produce the single Windows executable file with `pkg`
$ npx pkg . --targets node18-win-x64 --output backend.exe
```

## Deployment

Copy the generated `backend.exe` file in the root directory and the folders excluded in `package.pkg.assets` to the Windows-x64 server, and double-click the exe to start.
