const Jimp = require('jimp');
const path = require('path');
const fs = require('fs');

const brainDir = path.join('C:', 'Users', 'pramo', '.gemini', 'antigravity-ide', 'brain', '4faf16fb-40d9-4523-9a80-3a0ee5012f7c');
const destDir = path.join(__dirname, '..', 'public', 'images');

const images = [
  { prefix: 'ss_hero_crystal_', out: 'ss_hero_crystal.png' },
  { prefix: 'ss_project_electrolyte_', out: 'ss_project_electrolyte.png' },
  { prefix: 'ss_project_interface_', out: 'ss_project_interface.png' },
  { prefix: 'ss_project_dendrite_', out: 'ss_project_dendrite.png' },
  { prefix: 'ss_project_thinfilm_', out: 'ss_project_thinfilm.png' },
  { prefix: 'ss_blog_featured_', out: 'ss_blog_featured.png' }
];

async function cropImages() {
  const files = fs.readdirSync(brainDir);
  
  for (const img of images) {
    const file = files.find(f => f.startsWith(img.prefix) && f.endsWith('.png'));
    if (!file) {
      console.log(`Could not find file starting with ${img.prefix}`);
      continue;
    }
    
    const srcPath = path.join(brainDir, file);
    const destPath = path.join(destDir, img.out);
    
    console.log(`Processing ${file}...`);
    try {
      const image = await Jimp.read(srcPath);
      // Generate image tool creates 1024x1024 images, we want 16:9 (1024x576)
      // Crop 224px from top and bottom: (1024 - 576) / 2 = 224
      image.crop({ x: 0, y: 224, w: 1024, h: 576 });
      await image.write(destPath);
      console.log(`Saved to ${destPath}`);
    } catch (err) {
      console.error(`Error processing ${file}:`, err);
    }
  }
}

cropImages();
