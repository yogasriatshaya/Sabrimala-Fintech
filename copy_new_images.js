const fs = require('fs');
const path = require('path');

const srcDir = "C:\\Users\\DELL\\.gemini\\antigravity-ide\\brain\\de54ae87-7fb5-4eae-94e0-bff1a6dd74ba";
const destDir = "d:\\sabrimala\\frontend\\public\\images";

const images = [
  'media__1780550372090.jpg',
  'media__1780550400977.jpg',
  'media__1780550413860.jpg',
  'media__1780550443488.jpg'
];

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

images.forEach(img => {
  const srcPath = path.join(srcDir, img);
  const destPath = path.join(destDir, img);
  try {
    fs.copyFileSync(srcPath, destPath);
    console.log(`Copied ${img} to public/images/`);
  } catch (err) {
    console.error(`Error copying ${img}:`, err.message);
  }
});
