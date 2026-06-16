const fs = require("fs");
const path = require("path");
const { extractFull } = require("node-7z");
const sevenBin = require("7zip-bin");

const root = path.join(__dirname, "..");
const archive = path.join(root, "imgwow.7z");
const target = path.join(root, "imgwow");

function flattenNestedFolder(baseDir) {
  const nested = path.join(baseDir, "imgwow");
  if (!fs.existsSync(nested) || !fs.statSync(nested).isDirectory()) {
    return;
  }

  for (const entry of fs.readdirSync(nested)) {
    fs.renameSync(path.join(nested, entry), path.join(baseDir, entry));
  }

  fs.rmdirSync(nested);
}

if (fs.existsSync(target) && fs.readdirSync(target).length > 0) {
  flattenNestedFolder(target);
  console.log("Assets already available in imgwow/");
  process.exit(0);
}

if (!fs.existsSync(archive)) {
  console.error("Missing imgwow.7z archive.");
  process.exit(1);
}

fs.mkdirSync(target, { recursive: true });

const stream = extractFull(archive, target, {
  $bin: sevenBin.path7za
});

stream.on("end", () => {
  flattenNestedFolder(target);
  console.log("Extracted game assets to imgwow/");
});

stream.on("error", (error) => {
  console.error("Failed to extract assets:", error.message);
  process.exit(1);
});
