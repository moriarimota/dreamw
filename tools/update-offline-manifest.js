/* Run after changing runtime bytes, before verification/commit. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const game=path.join(__dirname,'../game'),file=path.join(game,'offline-manifest.js'),context={self:{}};
vm.runInNewContext(fs.readFileSync(file,'utf8'),context);
const manifest=context.self.WITCH_OFFLINE;manifest.hashes={};manifest.bytes={};
for(const entry of manifest.files){if(entry==='offline-manifest.js')continue;const data=fs.readFileSync(path.join(game,entry.split('?')[0]));manifest.hashes[entry]=crypto.createHash('sha256').update(data).digest('hex');manifest.bytes[entry]=data.length;}
fs.writeFileSync(file,'self.WITCH_OFFLINE='+JSON.stringify(manifest)+';\n');
const recovery=fs.readFileSync(path.join(__dirname,'update-recovery.html'),'utf8');
const worker=fs.readFileSync(path.join(game,'offline-worker.js'),'utf8').replace("if(!self.WITCH_OFFLINE)importScripts('./offline-manifest.js');",'');
fs.writeFileSync(path.join(game,'sw.js'),'// Generated self-contained updater. Run tools/update-offline-manifest.js.\nself.WITCH_OFFLINE='+JSON.stringify(manifest)+';\nself.WITCH_RECOVERY_HTML='+JSON.stringify(recovery)+';\n'+worker);
console.log('Recorded '+Object.keys(manifest.hashes).length+' runtime fingerprints for v'+manifest.version);
