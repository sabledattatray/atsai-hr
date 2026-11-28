const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const webDir = path.join(rootDir, 'apps', 'web');

// 1. Copy .next to root
const webNext = path.join(webDir, '.next');
const rootNext = path.join(rootDir, '.next');

if (fs.existsSync(webNext)) {
  try {
    console.log('Copying apps/web/.next to root .next for Hostinger Next.js runner...');
    fs.cpSync(webNext, rootNext, { recursive: true });
    console.log('Successfully staged .next to root.');
  } catch (err) {
    console.warn('Warning: could not copy .next to root:', err.message);
  }
}

// 2. Copy public to root
const webPublic = path.join(webDir, 'public');
const rootPublic = path.join(rootDir, 'public');

if (fs.existsSync(webPublic)) {
  try {
    fs.cpSync(webPublic, rootPublic, { recursive: true });
    console.log('Successfully staged public assets to root.');
  } catch (err) {
    console.warn('Warning: could not copy public to root:', err.message);
  }
}
