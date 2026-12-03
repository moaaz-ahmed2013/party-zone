const assert = require('assert');
const { TRIVIA_BANK, DRAW_WORDS, generateMaze } = require('../app/src/main/assets/www/engine.js');

assert(TRIVIA_BANK.length >= 10, 'Trivia bank must have at least 10 questions');
assert(DRAW_WORDS.length >= 10, 'Draw words list must have at least 10 words');
const maze = generateMaze(9);
assert.strictEqual(maze.length, 9);
assert.strictEqual(maze[7][1], 2, 'Key must exist in maze');
assert.strictEqual(maze[7][7], 3, 'Exit door must exist in maze');
console.log('Engine tests passed!');
