const fs = require('fs');
const src = "C:\\Users\\DELL\\.gemini\\antigravity-ide\\brain\\c37852f3-6aa1-45e2-8e44-72eda5a34d38\\media__1780482226661.png";
const dest = "d:\\sabrimala\\frontend\\public\\images\\prakash_sahoo.png";
try {
  fs.copyFileSync(src, dest);
  console.log("Copied successfully");
} catch (err) {
  console.error("Error:", err);
}
