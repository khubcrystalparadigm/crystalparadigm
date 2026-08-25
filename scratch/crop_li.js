const jimpModule = require('jimp');
const path = require('path');
const fs = require('fs');

const Jimp = jimpModule.Jimp || jimpModule;

async function processImage() {
  const brainDir = 'C:\\Users\\pramo\\.gemini\\antigravity-ide\\brain\\df5e36bf-d836-47d3-9b91-09fe660ffe20';
  const pngFile = path.join(brainDir, 'media__1783055988418.png');
  const jpgFile = path.join(brainDir, 'media__1783055202518.jpg');

  let fileToUse = pngFile;
  if (!fs.existsSync(pngFile)) {
    console.log('PNG file not found, trying JPG...');
    fileToUse = jpgFile;
  }

  if (!fs.existsSync(fileToUse)) {
    console.error('No source image found in brain directory.');
    return;
  }

  console.log('Reading source image from:', fileToUse);
  const image = await Jimp.read(fileToUse);
  const w = image.bitmap.width;
  const h = image.bitmap.height;
  console.log(`Dimensions: ${w}x${h}`);

  // In the uploaded image, the battery is centered in the upper section.
  // The bottom details card starts around y = 58% of height.
  // We crop the top 58% of the image to get only the battery cell.
  const cropHeight = Math.floor(h * 0.58);
  console.log(`Cropping to: ${w}x${cropHeight}`);

  const cropped = image.clone().crop({ x: 0, y: 0, w: w, h: cropHeight });
  const outputPath = path.join(__dirname, '..', 'public', 'images', 'lithium-ion-exploded.png');
  await cropped.write(outputPath);
  console.log(`Successfully saved cropped image to: ${outputPath}`);
}

processImage().catch(err => console.error(err));
