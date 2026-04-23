# Vercel Deployment Source Downloader

CLI tool to download and reconstruct source files from Vercel deployments.

## 🚀 Features

* Fetch deployment info from Vercel
* Download full project file tree
* Reconstruct project locally
* Interactive confirmation before download
* Works with `npx` (no install required)

---

## 📦 Usage

Run directly with `npx`:

```bash
npx vercel-deployment-source-downloader <deployment-id> <token>
```

Or use an environment variable:

```bash
VERCEL_TOKEN=your_token
npx vercel-deployment-source-downloader <deployment-id>
```

---

## 🔑 Getting your Vercel token

1. Go to: https://vercel.com/account/tokens
2. Click **"Create Token"**
3. Copy the generated token

Example token:

```txt
vcp_a1b2c3d4ExampleToken987654xyz
```

---

## 🆔 Getting your deployment ID

Open your deployment in the Vercel dashboard:

```
https://vercel.com/<team>/<project>/<deployment-id>
```

Example:

```
https://vercel.com/my-team/my-project/dpl_X7f9AbC123kLmN8QpR5tUvWxyz
```

👉 The deployment ID is the last part:

```txt
dpl_X7f9AbC123kLmN8QpR5tUvWxyz
```

---

## 🧩 How it works

The tool connects to Vercel, retrieves the deployment file tree, and downloads all files recursively.

It then reconstructs the project locally by:

* Recreating the original folder structure (`src/`, `public/`, etc.)
* Restoring files using Vercel deployment APIs
* Writing everything to disk as a normal project

---

## 🎯 Output

After running, you’ll get a local project like:

```txt
downloads/
  your-project/
    package.json
    src/
    public/
    ...
```

In most cases, you can run it with:

```bash
npm install
npm start
```

---

## 🛠️ Example

```bash
npx vercel-deployment-source-downloader dpl_X7f9AbC123kLmN8QpR5tUvWxyz vcp_a1b2c3d4ExampleToken987654xyz
```

---

## ⚠️ Notes

* Files are reconstructed from deployment artifacts
* Some projects may require environment variables or small fixes
* Always run:

```bash
npm install
```

---

## 🧠 Why this exists

Losing local source code sucks.
This tool helps you reconstruct a working project from Vercel deployments.

---

## 📄 License

ISC
