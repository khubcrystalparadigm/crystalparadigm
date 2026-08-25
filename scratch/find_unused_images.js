const fs = require('fs');
const path = require('path');

function getAllFiles(dirPath, arrayOfFiles) {
  const files = fs.readdirSync(dirPath);
  arrayOfFiles = arrayOfFiles || [];
  files.forEach(function(file) {
    if (fs.statSync(dirPath + "/" + file).isDirectory()) {
      arrayOfFiles = getAllFiles(dirPath + "/" + file, arrayOfFiles);
    } else {
      arrayOfFiles.push(path.join(dirPath, "/", file));
    }
  });
  return arrayOfFiles;
}

function getDirSize(dirPath) {
  let size = 0;
  const files = getAllFiles(dirPath);
  files.forEach(file => {
    size += fs.statSync(file).size;
  });
  return size;
}

const rootDir = '.';
const beforeSize = getDirSize(rootDir);

const images = getAllFiles('public/images');
const codeFiles = [
  ...getAllFiles('src'),
  'tailwind.config.ts'
];

const unused = [];

images.forEach(img => {
  const basename = path.basename(img);
  let found = false;
  for (const codeFile of codeFiles) {
    if (codeFile.endsWith('.ts') || codeFile.endsWith('.tsx') || codeFile.endsWith('.js') || codeFile.endsWith('.json') || codeFile.endsWith('.css')) {
      const content = fs.readFileSync(codeFile, 'utf8');
      if (content.includes(basename)) {
        found = true;
        break;
      }
    }
  }
  if (!found) {
    unused.push(img);
  }
});

let deletedCount = 0;
unused.forEach(u => {
  try {
    fs.unlinkSync(u);
    deletedCount++;
  } catch (e) {
    console.error("Failed to delete", u, e);
  }
});

const afterSize = getDirSize(rootDir);

console.log("Deleted unused images:", deletedCount);
console.log("Size Before: " + (beforeSize / (1024 * 1024)).toFixed(2) + " MB");
console.log("Size After: " + (afterSize / (1024 * 1024)).toFixed(2) + " MB");
console.log("Space Saved: " + ((beforeSize - afterSize) / (1024 * 1024)).toFixed(2) + " MB");
