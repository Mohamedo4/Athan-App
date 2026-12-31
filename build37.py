"""Ship optimized files only if they match this exact source revision.
Refresh with python3 build37.py /path/to/esbuild (0.28.2) after editing.
The Pages job needs no downloads or additional dependencies.
"""
from pathlib import Path
import hashlib, gzip, subprocess, json, sys
root=Path('optimized37')
manifest=root/'sources.json'
def digest(data):
    return hashlib.sha256(data).hexdigest()
def prepare(binary):
    root.mkdir(exist_ok=True)
    sources={}
    for path in ['hub/v8/app.js','hub/v8/site.css','hub/v8/layout37.css','hub/reader16/reader36.js','hub/tafsir/panel.js','hub/v8/main30.js','hub/v8/fade29.js']:
        data=Path(path).read_bytes()
        kind=path.rsplit('.',1)[-1]
        output=subprocess.run([binary,'--loader='+kind,'--minify','--target=es2020' if kind=='js' else '--target=safari16,chrome110','--legal-comments=inline'],input=data,stdout=subprocess.PIPE,check=True).stdout
        if kind=='js':subprocess.run(['node','--check'],input=output,check=True)
        (root/(Path(path).name+'.gz')).write_bytes(gzip.compress(output,mtime=0))
        sources[path]=[digest(data),digest(output)]
        print(path,len(gzip.compress(data)),len(gzip.compress(output)))
    manifest.write_text(json.dumps(sources,indent=2)+'\n')
def optimize(site):
    for path,(source,expected) in json.loads(manifest.read_text()).items():
        target=Path(site)/path
        if digest(target.read_bytes())!=source:
            print('Source changed. Serving original '+path)
            continue
        data=gzip.decompress((root/(target.name+'.gz')).read_bytes())
        if digest(data)!=expected:raise ValueError('Refresh optimized copy of '+path)
        target.write_bytes(data)
if __name__=='__main__':prepare(sys.argv[1])
