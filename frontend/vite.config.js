import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

// Advanced auto-copy script to bring images into the project
try {
  const artifactDir = 'C:/Users/DELL/.gemini/antigravity-ide/brain/fedb9b6b-17ac-4b37-8eb7-d8f404f3315b';
  const targetDir = path.resolve(__dirname, 'public/images');
  
  // Ensure directory exists
  if (!fs.existsSync(targetDir)) fs.mkdirSync(targetDir, { recursive: true });
  
  // Copy Director Images
  fs.copyFileSync(path.join(artifactDir, 'media__1780394331537.png'), path.join(targetDir, 'prakash_sahoo.png'));
  fs.copyFileSync(path.join(artifactDir, 'media__1780394512332.png'), path.join(targetDir, 'ashish_dash.png'));
  fs.copyFileSync(path.join(artifactDir, 'media__1780394623167.png'), path.join(targetDir, 'ashutosh_mishra.png'));
  fs.copyFileSync(path.join(artifactDir, 'media__1780394819741.png'), path.join(targetDir, 'ajit_sabat.png'));
  fs.copyFileSync(path.join(artifactDir, 'uploaded_media_1780394992596.png'), path.join(targetDir, 'arun_dash.png'));
  
  // Also copy the missing loan images from earlier
  fs.copyFileSync(path.join(artifactDir, 'women_loan_1780389385427.png'), path.join(targetDir, 'women_loan.png'));
  fs.copyFileSync(path.join(artifactDir, 'gold_loan_photo_1780393026561.png'), path.join(targetDir, 'gold_loan.png'));
  
  // Copy Mr. Satya image from the current conversation
  const currentArtifactDir = 'C:/Users/DELL/.gemini/antigravity-ide/brain/84cb60fe-e5f2-406f-8cd2-b597bf422fc5';
  fs.copyFileSync(path.join(currentArtifactDir, 'media__1780478725119.png'), path.join(targetDir, 'satya.png'));
  
  // Copy Team Member Images
  fs.copyFileSync(path.join(currentArtifactDir, 'media__1780479330852.png'), path.join(targetDir, 'ashish_dash.png'));
  fs.copyFileSync(path.join(currentArtifactDir, 'media__1780479340367.png'), path.join(targetDir, 'ashutosh_mishra.png'));
  fs.copyFileSync(path.join(currentArtifactDir, 'media__1780479348471.png'), path.join(targetDir, 'ajit_sabat.png'));
  fs.copyFileSync(path.join(currentArtifactDir, 'media__1780479364929.png'), path.join(targetDir, 'rupak_dassarma.png'));
  
  // Copy Event Images from the current conversation
  const currentConversationDir = 'C:/Users/DELL/.gemini/antigravity-ide/brain/9f6accb9-2132-46b7-ae67-570de547cc8d';
  const eventImages = [
    { src: 'media__1780554768290.jpg', dest: 'event1.jpg' },
    { src: 'media__1780554783421.jpg', dest: 'event2.jpg' },
    { src: 'media__1780554796215.jpg', dest: 'event3.jpg' },
    { src: 'media__1780554810535.jpg', dest: 'event4.jpg' },
    { src: 'media__1780554824620.jpg', dest: 'event5.jpg' }
  ];
  eventImages.forEach(img => {
    const srcPath = path.join(currentConversationDir, img.src);
    const destPath = path.join(targetDir, img.dest);
    if (fs.existsSync(srcPath)) {
      try {
        fs.copyFileSync(srcPath, destPath);
        console.log(`Copied event image ${img.dest} successfully.`);
      } catch (err) {
        console.error(`Failed to copy event image ${img.dest}:`, err.message);
      }
    } else {
      console.log(`Event image source not found: ${srcPath}`);
    }
  });
  
  console.log('✅ Successfully pulled all images into public/images!');
} catch (e) {
  console.log('⚠️ Could not copy images automatically. Error:', e.message);
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
