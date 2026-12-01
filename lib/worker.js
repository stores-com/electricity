const fs = require('node:fs');
const path = require('node:path');
const workerThreads = require('node:worker_threads');

const processor = require('./processor');

const options = workerThreads.workerData.options;

/**
 * Lists the URL path of every file below a directory.
 * @param {string} relativeDirectory Directory to list, relative to the asset directory.
 */
function list(relativeDirectory) {
    const urlPaths = [];

    for (const entry of fs.readdirSync(path.join(options.directory, relativeDirectory), { withFileTypes: true })) {
        const relativePath = path.join(relativeDirectory, entry.name);
        const urlPath = `/${relativePath.split(path.sep).join('/')}`;

        if (entry.isDirectory()) {
            urlPaths.push(...list(relativePath));
        } else if (entry.isFile()) {
            if (path.extname(entry.name) === '.scss') {
                // SASS partials are compiled through the files that import them
                if (!entry.name.startsWith('_')) {
                    urlPaths.push(urlPath.replace(/\.scss$/, '.css'));
                }
            } else {
                urlPaths.push(urlPath);
            }
        }
    }

    return urlPaths;
}

const urlPaths = list('');

workerThreads.parentPort.postMessage({ total: urlPaths.length });

for (const urlPath of urlPaths) {
    try {
        workerThreads.parentPort.postMessage({ file: processor.processFile(urlPath, options), urlPath });
    } catch (err) {
        workerThreads.parentPort.postMessage({ error: `${urlPath}:\n    ${err}` });
    }
}

workerThreads.parentPort.postMessage({ done: true });
