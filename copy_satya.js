const fs = require('fs');
const path = require('path');

const src = "C:\\Users\\DELL\\.gemini\\antigravity-ide\\brain\\84cb60fe-e5f2-406f-8cd2-b597bf422fc5\\media__1780466261585.png";
const dst = "d:\\sabrimala\\frontend\\public\\images\\satya.png";

try {
  // Ensure target directory exists
  const targetDir = path.dirname(dst);
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }
  fs.copyFileSync(src, dst);
  console.log("Successfully copied satya.png");
} catch (e) {
  console.error("Failed to copy satya.png:", e.message);
}

