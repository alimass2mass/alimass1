import fs from 'fs';
import path from 'path';

const srcIcon = path.join(process.cwd(), 'src/assets/images/studymind_icon_1780116520796.png');
const publicDir = path.join(process.cwd(), 'public');

if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

// Copy icon to public as icon-192.png and icon-512.png
fs.copyFileSync(srcIcon, path.join(publicDir, 'icon-192.png'));
fs.copyFileSync(srcIcon, path.join(publicDir, 'icon-512.png'));

console.log('PWA assets copied successfully.');
