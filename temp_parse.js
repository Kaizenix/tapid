const fs = require('fs');
const lines = fs.readFileSync('src/App.jsx', 'utf8').split(/\r?\n/);
let stack = [];
const regex = /<div\b|<\/div>/g;
for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  let match;
  while ((match = regex.exec(line)) !== null) {
    if (match[0] === '<div') {
      stack.push({ line: i + 1, col: match.index + 1, text: line.trim() });
    } else if (match[0] === '</div>') {
      if (stack.length === 0) {
        console.log('Unmatched close at', i + 1, line.trim());
      } else {
        stack.pop();
      }
    }
  }
}
console.log('stack len', stack.length);
if (stack.length > 0) console.log('top unmatched', stack[stack.length - 1]);
