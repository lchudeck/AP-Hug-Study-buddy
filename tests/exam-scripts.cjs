// Follow the delivery manifest so regrouping adjacent sources keeps both
// exam fixtures exercising the same generated code as the browser.
const manifest = require('../scripts/startup-assets.json');
const sources = new Set([
  'reliability-core.js', 'app.js', 'ced-practice.js',
  'unit1-question-bank-v3.js', 'units2-7-question-bank-v3.js',
  'image-mcq-bank.js', 'stimulus-sets.js', 'stimulus-sets-extra.js',
  'real-data-stimulus.js', 'authentic-stimulus-v3.js', 'adaptive-stimulus-v2.js',
  'stimulus-clusters-frq-v4.js', 'student-reliability-patch.js'
]);
module.exports = manifest
  .filter(entry => entry.sources.some(source => sources.has(source)))
  .map(entry => 'assets/' + entry.file);
