#!/usr/bin/env node
const util = require('util');
const exec = util.promisify(require('child_process').exec);

const args = process.argv.slice(2).filter(arg => !arg.startsWith('-'));
const directory = args.length > 0 ? args[0] : "dist";

(async function () {
    const {stdout, stderr} = await exec(
        `npm i && npm run build && git add -A && git commit --no-verify -am "woohoo" && git push --all && rm -rf ./node_modules && rm -rf ./${directory}`,
    );
    console.log(stdout);
    console.log(stderr);
})();
