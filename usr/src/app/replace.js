const fs = require('fs');
let data = fs.readFileSync('src/data.ts', 'utf8');
data = data.replace(/\?auto=format&fit=crop&q=80&w=/g, '?auto=format&fit=crop&sat=-100&q=80&w=');
fs.writeFileSync('src/data.ts', data);
