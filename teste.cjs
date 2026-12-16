const fs=require('node:fs'),vm=require('node:vm')
const js=fs.readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('</script>')[0]
vm.runInNewContext(js+`
home=()=>{}
if(score("O CAFÉ!", "o cafe")!==100||score("blue cat","cat")!==53||score("dog","cat")!==0)throw Error("score")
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
}`,{console,setTimeout,clearTimeout,location:{hash:''},document:{querySelector:()=>({value:'',focus(){}})}})

// Exercise the UI with a simulated clock and transport.
for(let languageId=0;languageId<3;languageId++){
 const nodes={},handlers=[]
 function element(){return {value:'',style:{},children:[],append(x){this.children.push(x)},focus(){},insertAdjacentHTML(){this.lastChild={}},getContext(){return {fillRect(){}}},toDataURL(){return 'data:image/jpeg;base64,AAA='}}}
 const document={documentElement:{},createElement:element,querySelector:q=>nodes[q]??=element()}
 let now=0
 vm.runInNewContext(js+`
 lang=languageId;home()
 $('#nick').value='Lou';portrait()
 if(!$('#portrait').innerHTML.includes('svg'))throw Error('avatar')
 names=['Lou','Bia','Sol'];faces=[1,2,3]
 links=[{send(){}},{send(){}}]
 lobby();start()
 for(let i=0;i<3;i++)accept(i,{r:0,value:'blue cat'})
 relay(1,'<hello>')
 if(!$('#log').children[0].innerHTML.includes('&lt;hello&gt;'))throw Error('chat')
 advance()
 if(books[2].length!==2)throw Error('timer')
 for(let i=1;i<3;i++)accept(i,{r:1,value:'data:image/jpeg;base64,AAA='})
 for(let i=0;i<3;i++)accept(i,{r:2,value:['blue cat','cat','dog'][i]})
 if(scores.join()!=='100,53,0'||!$('#players').innerHTML.includes('100 pts'))throw Error('ranking')
 console.log('UI',lang,'OK')
 `,{console,languageId,document,location:{hash:''},scrollTo(){},Date:{now:()=>now},setTimeout,clearTimeout,clearInterval(){},setInterval:fn=>handlers.push(fn),advance(){now+=90000;handlers.at(-1)()}})
}
