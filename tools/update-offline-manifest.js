/* Run after changing runtime bytes, before verification/commit. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const game=path.join(__dirname,'../game'),file=path.join(game,'offline-manifest.js'),context={self:{}};
vm.runInNewContext(fs.readFileSync(file,'utf8'),context);
const manifest=context.self.WITCH_OFFLINE;manifest.hashes={};manifest.bytes={};
for(const entry of manifest.files){if(entry==='offline-manifest.js')continue;const data=fs.readFileSync(path.join(game,entry.split('?')[0]));manifest.hashes[entry]=crypto.createHash('sha256').update(data).digest('hex');manifest.bytes[entry]=data.length;}
fs.writeFileSync(file,'self.WITCH_OFFLINE='+JSON.stringify(manifest)+';\n');
console.log('Recorded '+Object.keys(manifest.hashes).length+' runtime fingerprints for v'+manifest.version);
