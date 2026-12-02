import {cp,mkdir,readdir,writeFile,readFile} from 'node:fs/promises';
await mkdir('dist',{recursive:true}); await cp('site','dist',{recursive:true}); await mkdir('dist/vendor',{recursive:true});
await cp('node_modules/chess.js/dist/esm/chess.js','dist/vendor/chess.js');
const dir='node_modules/stockfish/bin'; const files=await readdir(dir); const engine=files.find(f=>/^stockfish-19.*-lite-single\.js$/.test(f)); if(!engine)throw Error('No se encontró Stockfish lite-single: '+files.join(', '));
for(const f of files.filter(f=>f===engine||f.startsWith(engine.slice(0,-3)+'.'))) await cp(`${dir}/${f}`,`dist/vendor/${f}`);
await writeFile('dist/vendor/config.js',`export const engineURL = new URL(${JSON.stringify('./'+engine)}, import.meta.url);`);
for(const pkg of ['stockfish','chess.js']){const root='node_modules/'+pkg;for(const f of await readdir(root))if(/^(license|copying|authors)(\.|$)/i.test(f))await cp(`${root}/${f}`,`dist/vendor/${pkg}-${f}`);}
console.log('Compilación lista en dist/');
