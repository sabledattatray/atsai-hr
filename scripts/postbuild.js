const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const webDir = path.join(rootDir, 'apps', 'web');

// 1. Clean and copy apps/web/.next to root .next (excluding huge webpack cache)
const webNext = path.join(webDir, '.next');
const rootNext = path.join(rootDir, '.next');

if (fs.existsSync(webNext)) {
  try {
    console.log('Cleaning previous root .next directory...');
    fs.rmSync(rootNext, { recursive: true, force: true });

    console.log('Copying apps/web/.next to root .next (excluding cache)...');
    fs.cpSync(webNext, rootNext, {
      recursive: true,
      filter: (src) => {
        const rel = path.relative(webNext, src);
        return rel !== 'cache' && !rel.startsWith(`cache${path.sep}`);
      },
    });
    console.log('Successfully staged .next to root.');
  } catch (err) {
    console.error('Error staging .next to root:', err.message);
    process.exit(1);
  }
} else {
  console.error('Error: apps/web/.next does not exist after build.');
  process.exit(1);
}

// 2. Copy public assets to root if present
const webPublic = path.join(webDir, 'public');
const rootPublic = path.join(rootDir, 'public');

if (fs.existsSync(webPublic)) {
  try {
    fs.rmSync(rootPublic, { recursive: true, force: true });
    fs.cpSync(webPublic, rootPublic, { recursive: true });
    console.log('Successfully staged public assets to root.');
  } catch (err) {
    console.warn('Warning: could not copy public to root:', err.message);
  }
}

// 3. Copy next.config.js to root for `next start`
const webConfig = path.join(webDir, 'next.config.js');
const rootConfig = path.join(rootDir, 'next.config.js');

if (fs.existsSync(webConfig)) {
  try {
    fs.copyFileSync(webConfig, rootConfig);
    console.log('Successfully staged next.config.js to root.');
  } catch (err) {
    console.warn('Warning: could not copy next.config.js to root:', err.message);
  }
}
