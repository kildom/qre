const path = require('node:path');
const { defineConfig } = require('vite');

module.exports = defineConfig({
    build: {
        lib: {
            entry: path.resolve(__dirname, 'main.mjs'),
            formats: ['iife'],
            name: 'QreTest',
            fileName: () => 'main.vite.js',
        },
        outDir: 'dist-vite',
        emptyOutDir: true,
    },
});
