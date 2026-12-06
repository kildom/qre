import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { dirname, extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const outputDirectory = resolve('dist-browser');
const repositoryDirectory = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const standaloneFiles = new Map([
    ['/standalone.html', resolve('standalone.html')],
    ['/standalone/qre.js', resolve(repositoryDirectory, 'dist/browser/qre.js')],
    ['/standalone/qre.min.js', resolve(repositoryDirectory, 'dist/browser/qre.min.js')],
    ['/bundlers.html', resolve('bundlers.html')],
    ['/bundles/esbuild-esm.js', resolve('main.mjs.esbuild.js')],
    ['/bundles/esbuild-cjs.js', resolve('main.cjs.esbuild.js')],
    ['/bundles/webpack.js', resolve('dist/main.webpack.js')],
]);
const contentTypes = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
};

const server = createServer(async (request, response) => {
    if (request.method !== 'GET') {
        response.writeHead(405).end();
        return;
    }

    try {
        const pathname = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname);
        const relativePath = pathname === '/' ? '/index.html' : pathname;
        const standaloneFile = standaloneFiles.get(relativePath);
        const filePath = standaloneFile ?? resolve(outputDirectory, `.${relativePath}`);
        if (!standaloneFile && !filePath.startsWith(`${outputDirectory}${sep}`)) {
            response.writeHead(400).end('Invalid path');
            return;
        }

        const contents = await readFile(filePath);
        response.writeHead(200, {
            'Content-Type': contentTypes[extname(filePath)] ?? 'application/octet-stream',
        });
        response.end(contents);
    } catch (error) {
        console.error('Failed to serve browser test asset:', error);
        response.writeHead(500).end('Failed to serve browser test asset');
    }
});

let browser;
try {
    await new Promise((resolveListen, rejectListen) => {
        server.once('error', rejectListen);
        server.listen(0, '127.0.0.1', resolveListen);
    });

    const address = server.address();
    if (!address || typeof address === 'string') {
        throw new Error('Could not determine the local test server address.');
    }

    browser = await chromium.launch({ headless: true, timeout: 20_000 });
    const page = await browser.newPage();
    const pageErrors = [];
    const consoleMessages = [];
    page.on('pageerror', error => pageErrors.push(error));
    page.on('console', message => {
        if (message.type() === 'error') {
            pageErrors.push(new Error(message.text()));
        } else if (message.type() === 'log') {
            consoleMessages.push(message.text());
        }
    });

    const baseUrl = `http://127.0.0.1:${address.port}`;
    const checkPage = async (pathname, resultIds) => {
        const response = await page.goto(`${baseUrl}${pathname}`, {
            waitUntil: 'load',
            timeout: 10_000,
        });
        if (!response?.ok()) {
            throw new Error(`Browser test page ${pathname} returned HTTP ${response?.status() ?? 'no response'}.`);
        }

        await page.waitForFunction(ids => ids.every(id => {
            const status = document.getElementById(id)?.dataset.status;
            return status === 'passed' || status === 'failed';
        }), resultIds, { timeout: 10_000 });

        const results = await page.locator('output').evaluateAll(outputs => outputs.map(output => ({
            id: output.id,
            status: output.dataset.status,
            text: output.textContent,
        })));
        const failures = results.filter(result => resultIds.includes(result.id) && result.status !== 'passed');
        if (failures.length || results.length < resultIds.length) {
            throw new Error(`Browser tests failed: ${failures.map(result => `${result.id}: ${result.text}`).join('; ')}`);
        }
        console.log(results.map(result => `${result.id}: ${result.text}`).join('\n'));
    };

    await checkPage('/', ['result']);
    await checkPage('/standalone.html', ['standalone-normal', 'standalone-minified']);

    const bundleLogStart = consoleMessages.length;
    const bundleResponse = await page.goto(`${baseUrl}/bundlers.html`, {
        waitUntil: 'load',
        timeout: 10_000,
    });
    if (!bundleResponse?.ok()) {
        throw new Error(`Bundler browser test returned HTTP ${bundleResponse?.status() ?? 'no response'}.`);
    }
    const bundleLogs = consoleMessages.slice(bundleLogStart);
    const successLogs = bundleLogs.filter(message => message === '/OK/s');
    if (successLogs.length !== 3) {
        throw new Error(`Expected three successful browser bundle executions, received ${successLogs.length}.`);
    }
    console.log('esbuild ESM, esbuild CJS, and webpack bundles passed in Chromium');

    if (pageErrors.length) {
        throw new Error(`Browser reported an uncaught error: ${pageErrors.map(error => error.message).join('; ')}`);
    }
} finally {
    try {
        await browser?.close();
    } finally {
        if (server.listening) {
            await new Promise((resolveClose, rejectClose) => {
                server.close(error => error ? rejectClose(error) : resolveClose());
            });
        }
    }
}
