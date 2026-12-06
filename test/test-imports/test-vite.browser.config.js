const { defineConfig } = require('vite');

module.exports = defineConfig({
    build: {
        outDir: 'dist-browser',
        emptyOutDir: true,
    },
});
