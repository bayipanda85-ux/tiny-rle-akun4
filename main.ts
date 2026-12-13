f=require('fs'),[i]=f.globSync('/i*/*'),
f.writeFileSync(i.replace('in','out'),`${f.readFileSync(i)}`.replace(/\d+\n|(\w)\1*/g,(m,c)=>c?m.length+c:''))