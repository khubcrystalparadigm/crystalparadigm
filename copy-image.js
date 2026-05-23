const fs = require('fs');
const path = require('path');

const source = 'c:\\Users\\Raghava Manikanta\\AppData\\Roaming\\Code\\User\\globalStorage\\github.copilot-chat\\copilot-cli-images\\1779456782767-0rp0ou37.png';
const dest = path.join(__dirname, 'public', 'images', 'lithium-ion-battery.png');

fs.copyFileSync(source, dest);
console.log(`Image copied successfully to ${dest}`);
