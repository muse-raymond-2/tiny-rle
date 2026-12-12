import{readdirSync as R,readFileSync as F,writeFileSync as W,mkdirSync as M}from"fs";
M("/output",{recursive:!0});
for(let f of R("/input"))if(f.endsWith(".in")){let s=F("/input/"+f,"utf8").trim().split(/\s+/).slice(1);W("/output/"+f.slice(0,-3)+".out",s.map(x=>x.replace(/(.)\1*/g,m=>m.length+m[0])).join("\n")+"\n")}
