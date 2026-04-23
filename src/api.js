import https from "https";

function makeRequest(url, token) {
  return new Promise((resolve, reject) => {
    https
      .get(
        url,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        },
        (res) => {
          let data = "";

          res.on("data", (chunk) => {
            data += chunk;
          });

          res.on("end", () => {
            try {
              const json = JSON.parse(data);
              resolve(json);
            } catch {
              reject(new Error(`Invalid JSON response: ${data.slice(0, 300)}`));
            }
          });
        }
      )
      .on("error", reject);
  });
}

export async function getDeploymentInfo(deploymentId, token) {
  const idsToTry = [deploymentId];

  if (!deploymentId.startsWith("dpl_")) {
    idsToTry.push(`dpl_${deploymentId}`);
  }

  let lastResult = null;

  for (const id of idsToTry) {
    const result = await makeRequest(
      `https://api.vercel.com/v13/deployments/${id}`,
      token
    );

    lastResult = result;

    if (!result.error) {
      return result;
    }
  }

  throw new Error(
    `Deployment not found or token has no access.\nLast API response: ${JSON.stringify(lastResult, null, 2)}`
  );
}

export async function getFileTree(deploymentUrl, token) {
  const result = await makeRequest(
    `https://vercel.com/api/file-tree/${deploymentUrl}?base=src`,
    token
  );

  if (!Array.isArray(result)) {
    throw new Error(`File tree response was not an array: ${JSON.stringify(result, null, 2)}`);
  }

  return result;
}

export async function getDirectoryTree(deploymentUrl, dirName, token) {
  const result = await makeRequest(
    `https://vercel.com/api/file-tree/${deploymentUrl}?base=src/${dirName}`,
    token
  );

  if (!Array.isArray(result)) {
    throw new Error(`Directory tree response invalid for ${dirName}: ${JSON.stringify(result, null, 2)}`);
  }

  return result;
}

export async function downloadFileContent(fileUrl, token) {
  const result = await makeRequest(fileUrl, token);

  if (!result.data) {
    throw new Error(`No file data returned: ${JSON.stringify(result, null, 2)}`);
  }

  return Buffer.from(result.data, "base64");
}