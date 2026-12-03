/* Regression: no late JavaScript may override the canonical homepage's static
 * search title and description. Also verify interior routes remain dynamic. */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {chromium} = require('playwright');
const original = fs.readFileSync('dist/index.html','utf8');
const TITLE = original.match(/<title>([^<]*)<\/title>/)[1];
const DESCRIPTION = original.match(/<meta name="description" content="([^"]*)">/)[1];
const BASE = 'http://127.0.0.1:8765/dist/index.html';
const binary = ['/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser'].find(fs.existsSync);
(async()=>{
  const browser = await chromium.launch({headless:true,...(binary?{executablePath:binary}:{}),args:['--no-sandbox','--disable-dev-shm-usage']});
  try{
    for(const language of ['ar','en']){
      for(const width of [390,1440]){
        const page = await browser.newPage({viewport:{width,height:900}});
        const errors=[];
        page.on('pageerror',e=>errors.push(e.message));
        await page.goto(BASE+'#/'+language,{waitUntil:'domcontentloaded',timeout:25000});
        await page.locator('#app > main h1').waitFor({timeout:15000});
        await page.waitForFunction(()=>document.querySelector('header.ks-shared-header')!==null,{timeout:15000});
        await page.waitForTimeout(200);
        const data=await page.evaluate(()=>({
          title:document.title,
          description:document.querySelector('meta[name="description"]')?.content,
          lang:document.documentElement.lang,
          shareWarning:document.querySelector('#ks-share-status')?.hasAttribute('data-nosnippet'),
          mainExcluded:document.querySelector('#app > main')?.hasAttribute('data-nosnippet')
        }));
        assert.equal(data.title,TITLE,'Homepage title overridden ('+language+', '+width+'px)');
        assert.equal(data.description,DESCRIPTION,'Homepage description overridden ('+language+', '+width+'px)');
        assert.equal(data.lang,language);
        assert.equal(data.shareWarning,true,'Exclude technical share note, not article text');
        assert.equal(data.mainExcluded,false,'Do not exclude the main editorial content');
        assert.equal(errors.length,0,'Unhandled page error: '+errors.join('; '));
        await page.close();
        console.log('HOME METADATA OK',language,width);
      }
    }
    const page=await browser.newPage();
    await page.goto(BASE+'#/ar/about',{waitUntil:'domcontentloaded',timeout:25000});
    await page.locator('#app > main h1').waitFor({timeout:15000});
    await page.waitForTimeout(200);
    assert.notEqual(await page.title(),TITLE,'Inner pages retain descriptive route titles');
    await page.goto(BASE+'#/ar',{waitUntil:'domcontentloaded',timeout:25000});
    await page.locator('#app > main h1').waitFor({timeout:15000});
    await page.waitForTimeout(200);
    assert.equal(await page.title(),TITLE,'Returning home must restore the official title');
    await page.close();
    console.log('INNER ROUTE AND RETURN TO HOME OK');
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
