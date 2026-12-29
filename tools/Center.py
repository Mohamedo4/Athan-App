#!/usr/bin/env python3
"""Islamic Center of Lumberton | Codespaces release manager. Python 3.10+ and Git."""
import datetime as dt
import json, os, re, shlex, shutil, subprocess as sp, sys, tempfile, urllib.request
from pathlib import Path
from contextlib import contextmanager

def stop(msg):
    raise SystemExit(msg)
def git(*args, cwd=None, show=False):
    r=sp.run(['git','--no-pager',*args],cwd=cwd,stdout=None if show else sp.PIPE)
    if r.returncode:
        stop('Git stopped at '+args[0]+'. Check the message above. No force push was attempted.')
    return '' if show else r.stdout.decode().strip()

ROOT=Path(git('rev-parse','--show-toplevel'))
os.chdir(ROOT)
if not re.fullmatch(r'(?:https://(?:[^/@]+@)?github\.com/|git@github\.com:|ssh://git@github\.com/)Mohamedo4/Athan-App(?:\.git)?/?',git('remote','get-url','origin'),re.I):
    stop('Run in the Mohamedo4/Athan-App Codespace.')
GIT=Path(git('rev-parse','--absolute-git-dir'))
SELF=Path(__file__).resolve()
LOCAL=GIT/'icl-manager'/'Center.py'
UP=ROOT/'Updates'
INBOX=UP/'Inbox'
LOG='tools/CHANGELOG.md'
STATE='tools/release.json'
WORK='Lumberton.code-workspace'
URL='https://mohamedo4.github.io/Athan-App/'
ACTIONS='https://github.com/Mohamedo4/Athan-App/actions'
def fetch():
    git('fetch','--quiet','origin','refs/heads/main')
    return git('rev-parse','FETCH_HEAD')
def read(ref,path):
    if not git('ls-tree','--name-only',ref,'--',path):return ''
    return git('show',ref+':'+path)
def version(html):
    m=re.search(r'hub/v8/app\.js\?v=(\d+)',html)
    return m.group(1) if m else 'unknown'
def marker(html):
    m=re.search(r'<meta name="icl-release" content="([\w-]+)">',html)
    return m.group(1) if m else None
def clean():
    return git('branch','--show-current')=='main' and not git('status','--porcelain','-uno')
def sync(commit):
    if clean() and not sp.run(['git','merge-base','--is-ancestor','HEAD',commit]).returncode:
        r=sp.run(['git','-c','merge.autoStash=false','merge','--ff-only','--quiet',commit])
        if not r.returncode:return True
    print('Your checkout was left in place. Local edits, files or branch history may differ from GitHub.')
    return False

def organize():
    for d in (UP,INBOX,UP/'Archive',ROOT/'Athanapp'):
        if d.is_symlink():stop('Unexpected link at '+str(d))
    INBOX.mkdir(parents=True,exist_ok=True)
    exclude=GIT/'info/exclude'
    exclude.parent.mkdir(exist_ok=True)
    rule='/Updates/'
    if not exclude.exists() or rule not in exclude.read_text().splitlines():
        with exclude.open('a') as f:f.write('\n# Local installer archive and inbox\n'+rule+'\n')
    tracked=set(git('ls-files','-z').split('\0'))
    count=0
    for base in (ROOT,ROOT/'Athanapp',UP/'Python',UP/'ZIP',UP/'Scripts'):
        if not base.is_dir() or base.is_symlink():continue
        for p in sorted(base.iterdir()):
            if not p.is_file() or p.is_symlink() or p.resolve()==SELF:continue
            if not re.fullmatch(r'(?:Lumberton\d+(?:Fix)?|Lumberton-Code-\d+|lumberton-quran-reader-v\d+|Lumberton-Times)(?: \(\d+\))?\.(?:py|zip|sh)',p.name,re.I):continue
            rel=str(p.relative_to(ROOT))
            if rel in tracked:
                print('Kept tracked file:',rel);continue
            dest=UP/'Archive'/{'.py':'Python','.zip':'ZIP','.sh':'Scripts'}[p.suffix.lower()]
            if dest.is_symlink():stop('Unexpected link at '+str(dest))
            dest.mkdir(parents=True,exist_ok=True)
            to=dest/p.name
            i=1
            while os.path.lexists(to):
                to=dest/(p.stem+'-'+str(i)+p.suffix);i+=1
            # Create without overwriting any existing file.
            os.link(p,to);p.unlink()
            print(rel,'→',to.relative_to(ROOT));count+=1
    print(count,'installers archived locally. Updates/Inbox is ready.')

def setup():
    LOCAL.parent.mkdir(exist_ok=True)
    if SELF!=LOCAL:shutil.copyfile(SELF,LOCAL)
    alias='!python3 '+shlex.quote(str(LOCAL))
    old=sp.run(['git','config','--get','alias.center'],capture_output=True,text=True).stdout.strip()
    if old and old!=alias:stop('An existing git center alias was found. No alias overwritten.')
    git('config','--local','alias.center',alias)
    organize()
    if SELF.parent in (ROOT,ROOT/'Athanapp') and SELF.name=='Center.py' and not git('ls-files','--',str(SELF.relative_to(ROOT))):
        if SELF.read_bytes()==LOCAL.read_bytes():
            saved=UP/'Archive'/'Center-setup.py'
            saved.parent.mkdir(exist_ok=True)
            if not os.path.lexists(saved):os.link(SELF,saved);SELF.unlink()
    print('Installed locally. Run git center for help.')

def workspace():
    folders=[('Athan-App','.'),('Quran reader','hub/reader16'),('Tafsir','hub/tafsir'),
             ('Memorization','hub/hifz'),('Website and owner dashboard','hub/v8'),
             ('Prayer times and notifications','prayer'),('Masjid TV','hub/display'),
             ('Deployments','.github/workflows'),('Release tools','tools')]
    return {'folders':[dict(name=n,path=p) for n,p in folders],
      'settings':{'explorer.fileNesting.enabled':True,'explorer.fileNesting.expand':False,
      'explorer.fileNesting.patterns':{
       'owner.html':'owner*.js, owner*.css, admin*.js, admin*.css, times*.js, ops*.js',
       'app.js':'main*.js, main*.css, public*.css, public*.js, site.css, polish*.css, fade*.js, cursor.js',
       'reader.js':'reader.css, board.js, layout.json, quran.txt',
       'schedule_prayers.py':'calendar_build.py, prayer-engine.js',
       'sw.js':'firebase-messaging-sw.js, manifest.json',
       'README.md':'SETUP-*.md, *.sql'},
      'files.exclude':{'**/__pycache__':True}}}

@contextmanager
def isolated(base):
    with tempfile.TemporaryDirectory() as tmp:
        root=Path(tmp)/'website'
        git('worktree','add','--quiet','--detach',str(root),base)
        try:yield root
        finally:git('worktree','remove','--force',str(root))

def check(root):
    home=(root/'index.html').read_text()
    files=['hub/v8/owner.html','hub/v8/app.js','hub/reader16/reader.js','prayer/client.js',
           'sw.js','center-template.html','calendar_build.py','schedule_prayers.py','.github/workflows/lumberton-pages.yml']
    files+=re.findall(r'(?:src|href)="((?:hub|prayer)/[^"?]+)(?:\?[^"]*)?"',home)
    for name in files:
        if name=='hub/v8/days.js' and 'days.js' in (root/'calendar_build.py').read_text():continue
        if not (root/name).is_file():stop('Missing site dependency: '+name)
    pending=git('diff','--cached','--name-only','-z',cwd=root).split('\0')
    for name in sorted(set(files+pending)):
        if not name:continue
        path=root/name
        if not path.is_file():continue
        if path.suffix in ('.js','.mjs'):
            if sp.run(['node','--check',str(path)]).returncode:stop('JavaScript check failed: '+name)
        if path.suffix=='.json':json.loads(path.read_text())
        if path.suffix=='.py':compile(path.read_bytes(),name,'exec')
    print('Local dependency and syntax checks passed.')

def info(base):
    h=read(base,'index.html')
    print('GitHub main:',base[:10],'· website version',version(h),'· release',marker(h) or 'unmarked')
    print('Codespace:',git('rev-parse','--short=10','HEAD'))
    try:
        req=urllib.request.Request(URL+'index.html?check='+str(int(dt.datetime.now().timestamp())),headers={'Cache-Control':'no-cache'})
        with urllib.request.urlopen(req,timeout=10) as response:live=response.read(2000000).decode()
        print('Public website version',version(live),'· release',marker(live) or 'unmarked')
        print('Public release matches.' if marker(h) and marker(h)==marker(live) else 'Release match not confirmed. Check '+ACTIONS)
    except (OSError,ValueError):print('Live check unavailable. Check '+ACTIONS)
    if marker(h) and git('log','-1','--format=%H',base,'--',STATE)!=base:
        print('Main contains additional commits outside this release. The marker does not verify those commits.')

def apply(root):
    patches=[p for p in INBOX.glob('*.patch') if p.is_file() and not p.is_symlink()]
    if len(patches)!=1:stop('Place exactly one trusted .patch file in Updates/Inbox. Found '+str(len(patches))+'. No changes published.')
    p=patches[0]
    print('Applying in a temporary copy:',p.name)
    git('apply','--index','--whitespace=nowarn',str(p),cwd=root)
    names=git('diff','--cached','--name-only','-z',cwd=root).split('\0')
    for n in filter(None,names):
        if n.startswith(('.github/','tools/','Updates/','.git')) or n==WORK or (root/n).is_symlink():
            stop('Reserved or linked path in patch: '+n)
    git('diff','--cached','--stat',cwd=root,show=True)
    return p

def release(action):
    base=fetch()
    if action=='review':
        with isolated(base) as r:
            apply(r)
            git('diff','--cached','--no-ext-diff','--no-textconv',cwd=r,show=True)
            check(r)
        return
    if not clean() or git('rev-parse','HEAD')!=base:
        print('Preparing from origin/main in a separate folder. Local-only edits are excluded.')
    now=dt.datetime.now(dt.timezone.utc)
    ident=now.strftime('%Y%m%d-%H%M%S')+'-'+base[:8]
    tag='icl-backup-'+ident
    prev=read(base,STATE)
    if not prev and action!='init':stop('First run git center init.')
    if prev and action=='init':
        print('Release manager is already installed.');sync(base);return
    patch=None
    with isolated(base) as r:
        if action=='init':
            for path in [WORK,'tools/Center.py',LOG,STATE]:
                if (r/path).exists():stop('Existing file, kept unchanged: '+path)
            (r/'tools').mkdir(exist_ok=True)
            shutil.copyfile(LOCAL,r/'tools/Center.py')
            (r/WORK).write_text(json.dumps(workspace(),indent=2)+'\n')
            title='Set up release tracking and organized workspace'
        elif action=='rollback':
            old=json.loads(prev)
            if marker(read(base,'index.html'))!=old['id']:stop('Release marker mismatch. Nothing changed.')
            target=git('log','-1','--format=%H',base,'--',STATE)
            if target!=base:stop('Newer commits exist. Automatic rollback stopped to preserve them.')
            if old['action']=='init':stop('No managed website update yet. Initial setup preserved.')
            if git('rev-parse',base+'^')!=old['before']:stop('Backup reference mismatch.')
            git('revert','--no-commit',base,cwd=r)
            title='Undo '+old['id']+' and restore site from '+old['before'][:10]
        else:
            patch=apply(r)
            title=input('Brief description for the public changelog: ').strip()
            if not title or len(title)>120:stop('Use 1–120 characters. Nothing published.')
        h=r/'index.html'
        html=re.sub(r'<meta name="icl-release" content="[\w-]+">\n?','',h.read_text())
        if html.count('</head>')!=1:stop('Unrecognized website header.')
        h.write_text(html.replace('</head>','<meta name="icl-release" content="'+ident+'">\n</head>'))
        rec=dict(id=ident,before=base,action=action,website=version(html),description=title,backup=tag)
        (r/STATE).write_text(json.dumps(rec,indent=2)+'\n')
        log=read(base,LOG) or '# Lumberton release history'
        (r/LOG).write_text(log+'\n\n## '+ident+' · Website '+version(html)+'\n\n'+title+'\n\nBackup `'+tag+'`\n')
        git('add','index.html',WORK,STATE,LOG,'tools/Center.py',cwd=r)
        check(r)
        git('diff','--cached','--stat',cwd=r,show=True)
        print('Release',ident,'·',title,'\nBackup of GitHub main:',tag)
        word='ROLLBACK' if action=='rollback' else 'PUBLISH'
        if input('Type '+word+' to push to main and trigger deployment, or Enter to cancel: ').strip()!=word:
            print('No push.');return
        git('commit','-qm','Lumberton '+ident+' - '+title,cwd=r)
        new=git('rev-parse','HEAD',cwd=r)
        if fetch()!=base:stop('Main changed during review. Run again.')
        git('push','--atomic','origin',base+':refs/tags/'+tag,new+':refs/heads/main',cwd=r,show=True)
        print('Pushed with backup. Deployment is separate. Check '+ACTIONS)
    if patch and patch.exists():
        archive=UP/'Archive'/'Patches'
        if not archive.is_symlink():
            archive.mkdir(parents=True,exist_ok=True)
            dest=archive/(ident+'.patch')
            if not dest.exists():os.link(patch,dest);patch.unlink()
    sync(new)

def run():
    cmd=sys.argv[1] if len(sys.argv)>1 else 'help'
    if cmd=='install':
        setup();release('init')
    elif cmd=='organize':organize()
    elif cmd=='status':info(fetch())
    elif cmd=='sync':sync(fetch())
    elif cmd=='history':print(read(fetch(),LOG) or 'No managed releases.')
    elif cmd=='check':
        with isolated(fetch()) as r:check(r)
    elif cmd in ('review','update','rollback','init'):release(cmd)
    else:print('git center status | history | check | sync | review | update | rollback | organize | init\nRun python3 tools/Center.py install once in a new Codespace.')
if __name__=='__main__':
    try:run()
    except (ValueError,OSError,EOFError,SyntaxError) as exc:stop('Stopped: '+str(exc))
