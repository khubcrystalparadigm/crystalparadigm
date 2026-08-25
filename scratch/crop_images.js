const Jimp = require('jimp');
const path = require('path');

async function cropImage() {
  try {
    const imagePath = path.join(__dirname, '..', 'public', 'images', 'aerospace-merged.png');
    console.log('Reading image from:', imagePath);

    const image = await Jimp.read(imagePath);
    const width = image.bitmap.width;
    const height = image.bitmap.height;
    console.log(`Original Dimensions: ${width}x${height}`);

    // The image has 2 rows and 4 columns
    const cols = 4;
    const rows = 2;

    const cellWidth = Math.floor(width / cols);
    const cellHeight = Math.floor(height / rows);

    console.log(`Cell size: ${cellWidth}x${cellHeight}`);

    const names = [
      'aerospace_turbine_panel.png',
      'aerospace_blade_architecture_panel.png',
      'aerospace_workflow_panel.png',
      'aerospace_thermal_simulation_panel.png',
      'aerospace_crystal_structure_panel.png',
      'aerospace_key_results_panel.png',
      'aerospace_lens_manufacturing_panel.png',
      'aerospace_applications_panel.png'
    ];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const index = r * cols + c;
        const x = c * cellWidth;
        const y = r * cellHeight;

        console.log(`Cropping cell ${index} (${names[index]}) at [${x}, ${y}] with size [${cellWidth}, ${cellHeight}]`);

        // Clone and crop
        const cropped = image.clone().crop({ x, y, w: cellWidth, h: cellHeight });
        const outputPath = path.join(__dirname, '..', 'public', 'images', names[index]);
        await cropped.write(outputPath);
        console.log(`Saved: ${names[index]}`);
      }
    }

    console.log('Cropping complete!');
  } catch (error) {
    console.error('Error cropping image:', error);
  }
}

cropImage();
