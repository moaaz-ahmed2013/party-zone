const fs = require('fs');
const assert = require('assert');
const html = fs.readFileSync('app/src/main/assets/www/index.html', 'utf8');
['REACTION', 'DRAW', 'MAZE', 'TRIVIA'].forEach(game => {
  assert(html.includes(game), `Missing game module: ${game}`);
});
console.log('All 4 games verified in UI!');
