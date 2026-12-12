import{readdirSync,readFileSync,writeFileSync,mkdirSync}from'fs';
mkdirSync('/output',{recursive:!0});
for(let f of readdirSync('/input'))if(f.endsWith('.in')){let s=(readFileSync('/input/'+f)+'').split(/\r?\n/);writeFileSync('/output/'+f.slice(0,-3)+'.out',s.slice(1,-~s[0]).map(x=>x.replace(/(.)\1*/g,y=>y.length+y[0])+'\n').join(''))}
