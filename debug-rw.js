const rw = require('react-window');
console.log('Keys:', Object.keys(rw));
console.log('List:', rw.List);
console.log('FixedSizeList:', rw.FixedSizeList);
try {
    const esm = require('react-window/dist/react-window.js'); // This mimics ESM somewhat
    console.log('ESM Keys:', Object.keys(esm));
} catch (e) { }
