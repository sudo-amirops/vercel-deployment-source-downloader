import { getDeploymentInfo, getFileTree } from "./api.js";
import { downloadTree } from "./downloader.js";
import readline from "readline";

function ask(question) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer.trim().toLowerCase());
    });
  });
}

export async function run({ deploymentId, token }) {
  console.log("🔍 Fetching deployment info...\n");

  const deployment = await getDeploymentInfo(deploymentId, token);

  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("📦  Deployment Found");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log(`🧩 Project: ${deployment.name}`);
  console.log(`🌐 URL:     ${deployment.url}`);
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

  const answer = await ask("👉 Proceed with download? (Y/n): ");

  if (answer === "n") {
    console.log("\n❌ Download cancelled.\n");
    process.exit(0);
  }

  console.log("\n📂 Fetching file tree...");
  const fileTree = await getFileTree(deployment.url, token);

  console.log(`📁 Found ${fileTree.length} top-level items\n`);

  console.log("⬇️  Starting download...\n");

  const outputDir = await downloadTree({
    nodes: fileTree,
    token,
    deploymentId,
    deploymentUrl: deployment.url,
    projectName: deployment.name
  });

  console.log("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("✅ Download complete!");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log(`📂 Saved to: ${outputDir}\n`);

  console.log("🚀 Next steps:");
  console.log(`cd "${outputDir}"`);
  console.log("npm install");
  console.log("npm start\n");

  console.log("⚠️  Don't forget to run npm install\n");
}