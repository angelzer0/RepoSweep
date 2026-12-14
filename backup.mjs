import {readFileSync,mkdtempSync} from "node:fs";
import {spawnSync} from "node:child_process";
import {resolve,join} from "node:path";
const file=process.argv[2];
if(!file)throw Error("Usage: node backup.mjs reposweep-inventory.json");
const rows=JSON.parse(readFileSync(file,"utf8").replace(/^\uFEFF/,""));
if(!Array.isArray(rows)||!rows.length||!rows.every(r=>/^[a-zA-Z0-9-]+\/[a-zA-Z0-9_.-]+$/.test(r.full_name)&&![".",".."].includes(r.full_name.split("/")[1])&&Number.isSafeInteger(r.id)))throw Error("Invalid inventory");
const dir=mkdtempSync(resolve("reposweep-backup-"));
console.log(dir);
for(const {full_name,id} of rows){
 const target=join(dir,id+".git");
 console.log(full_name,target);
 for(const args of [["clone","--mirror","https://github.com/"+full_name+".git",target],["-C",target,"fsck","--full"]]){
  if(spawnSync("git",args,{stdio:"inherit"}).status!==0)throw Error("Backup incomplete. Keep the originals.");
 }
}
console.log("Git mirrors verified. Keep the inventory with the mirrors.");
