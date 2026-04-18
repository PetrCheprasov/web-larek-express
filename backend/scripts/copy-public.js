const fs = require('fs');
const path = require('path');

const src = path.join(__dirname, '..', 'src', 'public');
const dest = path.join(__dirname, '..', 'dist', 'public');

if (fs.existsSync(src)) {
  fs.cpSync(src, dest, { recursive: true });
}
