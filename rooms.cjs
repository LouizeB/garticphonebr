const vm=require('vm'),assert=require('assert'),fs=require('fs')
const js=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]
function create(code){
 const ctx=vm.createContext({console,location:{hash:'#'+code},document:{querySelector:()=>({focus(){}})},clearTimeout,setTimeout:()=>1,assert})
 vm.runInContext(js+`
 assert(joining);assert.equal(readCode('https://game.test/#abc123'),'ABC123')
 names=['host'];faces=[0];code=invite
 const views=[]
 render=m=>views[0]=m
 function add(i){
 const handlers={}
 let c={on:(k,f)=>handlers[k]=f,send:m=>views[i]=m,handlers}
 attach(c);handlers.data({nick:'player'+i,face:1});return c
 }
 for(let i=1;i<=40;i++)add(i)
 lobby();assert.equal(views[40].reason,'full')
 assert.equal(names.length,40);assert.equal(new Set(faces).size,40)
 assert(views.slice(0,40).every(v=>v.code===invite))
 start()
 `,ctx)
 return ctx
}
const a=create('ABC123'),b=create('XYZ123')
for(const ctx of [a,b]) vm.runInContext(`
 valid=()=>true
 if(code==='ABC123') links[3].handlers.close()
 for(let r=0;r<7;r++){
 assert.equal(round,r)
 for(let i=0;i<40;i++)if(i!==4||code!=='ABC123')accept(i,{r,value:'scene'+i})
 }
 assert.equal(views[0].books.length,40)
 assert(books.every(b=>b.length===7))
 assert.equal(views[1].books.length,1)
 links[0].handlers.data({type:'story',album:39})
 assert.equal(views[1].book.length,7)
 console.log(code,'40 OK')
`,ctx)
