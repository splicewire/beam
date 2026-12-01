import assert from 'node:assert/strict';
import { realpathSync } from 'node:fs';
import { createRequire } from 'node:module';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';
import { launchBrowser } from '../../beam-workflows/scripts/_browser.mjs';
const root = fileURLToPath(new URL('../', import.meta.url));
const require = createRequire(realpathSync(path.join(root, 'node_modules/tsup/package.json')));
const { build } = require('esbuild');
const dir = await mkdtemp(path.join(tmpdir(), 'prototype-desk-'));
let browser, server;
try {
 await build({stdin: {contents: `import React from 'react';import {createRoot} from 'react-dom/client';import {PrototypeDesk} from './src/PrototypeDesk';const nav=[{items:[{key:'one',label:'One',icon:()=>null},{key:'two',label:'Two',icon:()=>null}]}];createRoot(document.getElementById('root')).render(<PrototypeDesk nav={nav} breakpoint={Number(new URLSearchParams(location.search).get('breakpoint'))||900} breadcrumb="Section" actions={<button>Action</button>}><button>Canvas</button></PrototypeDesk>);`,resolveDir:root,loader:'tsx'},bundle:true,format:'esm',outfile:path.join(dir,'app.js'),jsx:'automatic'});
 server = createServer(async (req,res) => {res.setHeader('content-type',req.url==='/app.js'?'text/javascript':'text/html');res.end(req.url==='/app.js'?await readFile(path.join(dir,'app.js')):'<html><body><div id="root"></div><script type="module" src="/app.js"></script></body></html>');});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 browser=await launchBrowser();const page=await browser.newPage();const url=`http://127.0.0.1:${server.address().port}`;
 await page.setViewportSize({width:1440,height:900});await page.goto(url);
 await page.getByRole('button',{name:'Canvas',exact:true}).waitFor();
 assert.equal(await page.getByRole('button',{name:'Menu: open navigation',exact:true}).count(),0,'wide desk has no drawer trigger');
 await page.setViewportSize({width:390,height:844});
 const trigger=page.getByRole('button',{name:'Menu: open navigation',exact:true});await trigger.waitFor({timeout:5000});
 const dialog=page.getByRole('dialog',{name:'Navigation',exact:true});
 for (const close of ['escape','close','item']) {
  await trigger.click();await dialog.waitFor();
  assert.equal(await dialog.evaluate(el=>el.contains(document.activeElement)),true,'focus enters drawer');
  await page.keyboard.press('Shift+Tab');assert.equal(await dialog.evaluate(el=>el.contains(document.activeElement)),true,'focus remains modal');
  if(close==='escape') await page.keyboard.press('Escape');
  if(close==='close') await dialog.getByRole('button',{name:'Close navigation',exact:true}).click();
  if(close==='item') await dialog.getByRole('button',{name:'Two',exact:true}).click();
  await dialog.waitFor({state:'hidden'});assert.equal(await trigger.evaluate(el=>el===document.activeElement),true,'focus returns to trigger');
 }
 await trigger.click();await dialog.waitFor();await page.setViewportSize({width:900,height:900});await dialog.waitFor({state:'hidden'});
 assert.equal(await trigger.count(),0,'900 is wide');
 await page.setViewportSize({width:899,height:900});await page.getByRole('button',{name:'Menu: open navigation',exact:true}).waitFor();
 await page.setViewportSize({width:900,height:900});
 await page.goto(url+'?breakpoint=1000');await page.getByRole('button',{name:'Menu: open navigation',exact:true}).waitFor();
 console.log('PASS: wide1440, narrow390, Escape/close/item, modal focus and return, resize900, custom breakpoint1000');
} finally {await browser?.close();if(server)await new Promise(resolve=>server.close(resolve));await rm(dir,{recursive:true,force:true});}
