// Run only in development / staging. No script hooks, no dependency at runtime from a CDN.
const fs=require('node:fs'), path=require('node:path'), os=require('node:os'),{execFileSync}=require('node:child_process');
const version='6.5.438',temp=fs.mkdtempSync(path.join(os.tmpdir(),'sv-pdfjs-'));
const target=path.join(__dirname,'vendor','pdfjs');
try {
 execFileSync(process.platform==='win32'?'npm.cmd':'npm',['install','--ignore-scripts','--no-save','--package-lock=false','--prefix',temp,`pdfjs-dist@${version}`],{stdio:'inherit',shell:process.platform==='win32'});
 const pkg=path.join(temp,'node_modules','pdfjs-dist'),meta=JSON.parse(fs.readFileSync(path.join(pkg,'package.json')));
 if(meta.name!=='pdfjs-dist'||meta.version!==version)throw Error('Neočekivana verzija PDF.js.');
 const build=path.join(pkg,'legacy','build');
 for(const f of ['pdf.mjs','pdf.worker.mjs'])if(!fs.existsSync(path.join(build,f)))throw Error('Nedostaje '+f);
 if(!fs.existsSync(path.join(pkg,'LICENSE')))throw Error('Nedostaje licenca.');
 const staged=path.join(temp,'vendor');fs.mkdirSync(staged);fs.cpSync(build,path.join(staged,'build'),{recursive:true});fs.mkdirSync(path.join(staged,'web'));
 for(const f of ['cmaps','standard_fonts','wasm','iccs'])if(fs.existsSync(path.join(pkg,f)))fs.cpSync(path.join(pkg,f),path.join(staged,'web',f),{recursive:true});
 fs.copyFileSync(path.join(pkg,'LICENSE'),path.join(staged,'LICENSE'));fs.writeFileSync(path.join(staged,'VERSION'),version+'\n');
 if(fs.existsSync(target))throw Error('vendor/pdfjs već postoji; prvo sačuvaj i ručno ukloni staru kopiju.');
 fs.mkdirSync(path.dirname(target),{recursive:true});fs.cpSync(staged,target,{recursive:true});console.log('PDF.js '+version+' instaliran. Obavezno testirati stvarni PDF prije objave.');
}finally{fs.rmSync(temp,{recursive:true,force:true})}
