(async function(){
  const input=document.getElementById('searchInput');
  const output=document.getElementById('searchResults');
  if(!input||!output)return;
  let pages=[];
  try{const response=await fetch('search-index.json');if(response.ok)pages=await response.json();}catch{}
  input.addEventListener('input',()=>{
    const query=input.value.trim().toLocaleLowerCase('fa');
    output.replaceChildren();
    if(query.length<2)return;
    const matches=pages.map(page=>({...page,score:(page.title+' '+page.keywords+' '+page.content).toLocaleLowerCase('fa').split(query).length-1})).filter(page=>page.score>0).sort((a,b)=>b.score-a.score).slice(0,8);
    if(!matches.length){const p=document.createElement('p');p.textContent='نتیجه‌ای پیدا نشد.';p.style.padding='10px 15px';output.append(p);return;}
    for(const page of matches){const link=document.createElement('a');link.href=page.url;link.textContent=page.title+' — '+page.summary;output.append(link);}
  });
})();
