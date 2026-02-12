const fs = require('fs');
const path = require('path');
const out = path.join(__dirname, '..', 'dist');
if (!fs.existsSync(out)) fs.mkdirSync(out);
['server.js'].forEach(f => fs.copyFileSync(path.join(__dirname, '..', f), path.join(out, f)));
console.log('Built to dist/');
