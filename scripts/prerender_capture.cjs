const puppeteer=require('puppeteer-core');const fs=require('fs');
(async()=>{
 const routes=JSON.parse(fs.readFileSync(process.argv[2])).slice(+process.argv[4],+process.argv[5]);
 const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--disable-gpu','--disable-dev-shm-usage']});
 const out={};
 for(const r of routes){
  const pg=await b.newPage();
  try{
   await pg.goto('http://localhost:8765/KARIM-SAAB-WEB-LAB/dist/index.html#'+r,{waitUntil:'load',timeout:8000});
   await new Promise(x=>setTimeout(x,350));
   out[r]=await pg.evaluate(()=>{const a=document.querySelector('#app');const m=a.querySelector('main')||a;return m.innerHTML});
  }catch(e){out[r]=null}
  await pg.close();
 }
 await b.close();fs.writeFileSync(process.argv[3],JSON.stringify(out));
})();
