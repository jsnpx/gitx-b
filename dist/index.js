#!/usr/bin/env node
var r=require("util"),s=r.promisify(require("child_process").exec),t=process.argv.slice(2).filter(o=>!o.startsWith("-")),i=t.length>0?t[0]:"dist";(async function(){let{stdout:o,stderr:e}=await s(`npm i && npm run build && git add -A && git commit --no-verify -am "woohoo" && git push --all && rm -rf ./node_modules && rm -rf ./${i}`);console.log(o),console.log(e)})();
