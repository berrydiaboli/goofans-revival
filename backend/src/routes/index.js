import fs from 'node:fs/promises';
import path from 'node:path';
import url from 'node:url';

export default async function() {
    const root = path.dirname(url.fileURLToPath(import.meta.url))
    return (await Promise.all((await fs.readdir(root, {withFileTypes: true, recursive: true}))
        .filter(f => !f.isDirectory() && f.parentPath !== root).map(f => import(url.pathToFileURL(path.join(f.parentPath, f.name))))))
        .map(m => m.default);
}