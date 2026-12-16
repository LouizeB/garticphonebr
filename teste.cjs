const fs=require('node:fs'),vm=require('node:vm')
const js=fs.readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('</script>')[0]
vm.runInNewContext(js+`
home=()=>{}
for(let n=3;n<=8;n++){
names=Array.from({length:n},(_,i)=>String(i))
let views=[]
render=m=>views[0]=m
links=names.slice(1).map((_,i)=>({send:m=>views[i+1]=m}))
start()
for(let r=0;r<n;r++){
for(let i=n-1;i>=0;i--){
if(views[i].r!==r||views[i].prev!==(r?String((i+n-1)%n)+'-'+(r-1):undefined))throw Error('pista')
valid=()=>true
accept(i,{r,value:i+'-'+r})
accept(i,{r,value:'duplicada'})
}}
if(!views.every(v=>v.type==='end'&&v.books.every(b=>new Set(b.map(a=>a.name)).size===n)))throw Error('galeria')
console.log(n,'OK')
}`,{console,location:{hash:''},document:{querySelector:()=>({value:''})}})
