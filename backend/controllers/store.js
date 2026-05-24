const fs = require('fs');
const path = require('path');

function filePath(fileName) {
  return path.join(__dirname, '..', 'database', fileName);
}

function readJson(fileName) {
  const data = fs.readFileSync(filePath(fileName), 'utf8');
  return JSON.parse(data);
}

function writeJson(fileName, data) {
  fs.writeFileSync(filePath(fileName), JSON.stringify(data, null, 2));
}

function nextId(items) {
  if (!items.length) {
    return 1;
  }

  return Math.max(...items.map((item) => Number(item.id))) + 1;
}

module.exports = {
  readJson,
  writeJson,
  nextId
};
