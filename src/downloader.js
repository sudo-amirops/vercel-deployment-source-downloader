import { mkdirSync, writeFileSync, existsSync } from "fs";
import { join, dirname } from "path";
import { getDirectoryTree, downloadFileContent } from "./api.js";

function resolveFileUrl(link, deploymentId) {
  const hashMatch = link.match(/\/files\/([a-f0-9]+)$/);

  if (hashMatch) {
    return `https://vercel.com/api/v7/deployments/${deploymentId}/files/${hashMatch[1]}`;
  }

  if (link.startsWith("http")) {
    return link;
  }

  if (link.startsWith("/")) {
    return `https://vercel.com${link}`;
  }

  return null;
}

export async function downloadTree({
  nodes,
  token,
  deploymentId,
  deploymentUrl,
  projectName,
  outputBase = "download"

}) {
  const safeProjectName = (projectName || "unknown-project").replace(/[<>:"/\\|?*]+/g, "-");
    const outputDir = join(process.cwd(), outputBase, safeProjectName);
  mkdirSync(outputDir, { recursive: true });

  async function processNode(node, currentPath = "", relativePath = "") {
    const fullPath = join(currentPath, node.name);
    const relativeFilePath = relativePath
      ? `${relativePath}/${node.name}`
      : node.name;

    if (node.type === "directory") {
      mkdirSync(fullPath, { recursive: true });

      let children = node.children;
      if (!children) {
        children = await getDirectoryTree(deploymentUrl, relativeFilePath, token);
      }

      for (const child of children) {
        await processNode(child, fullPath, relativeFilePath);
      }
      return;
    }

    if (node.type === "file" && node.link) {
      const fileUrl = resolveFileUrl(node.link, deploymentId);

      if (!fileUrl) {
        console.log(`Skipping unresolved link: ${relativeFilePath}`);
        return;
      }

      if (existsSync(fullPath)) {
        console.log(`Skipping existing file: ${relativeFilePath}`);
        return;
      }

      const content = await downloadFileContent(fileUrl, token);
      mkdirSync(dirname(fullPath), { recursive: true });
      writeFileSync(fullPath, content);

      console.log(`Downloaded: ${relativeFilePath}`);
    }
  }

  for (const node of nodes) {
    await processNode(node, outputDir, "");
  }

  return outputDir;
}