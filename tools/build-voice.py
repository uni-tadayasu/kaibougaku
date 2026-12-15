"""Optional rebuild after changing the article vocabulary. No downloads at runtime
except the site's own assets. Use Python 3.12 and Node 22 or later.

Create a separate build directory outside the website. In that directory run
    npm pack --ignore-scripts wasm_open_jtalk@0.0.1
    tar xf wasm_open_jtalk-0.0.1.tgz
    python3 -m pip install --target tmp --only-binary=:all: --no-deps pyopenjtalk-plus==0.4.1.post10
    python3 /path/to/kaibougaku/tools/build-voice.py .
Then run node tools/test-builtin.cjs from the website root.
"""
import struct, json, subprocess, gzip, sys
from pathlib import Path
here=Path(sys.argv[1]).resolve()
data=here/'tmp/pyopenjtalk/dictionary'
out=here/'tiny'
out.mkdir(exist_ok=True)
source=(data/'sys.dic').read_bytes()
hdr=struct.unpack_from('<10I32s',source)
t0=72+hdr[6];f0=t0+hdr[7]
def lookup(b):
 v=1
 for j,c in enumerate(b):
  n,ck=struct.unpack_from('<iI',source,72+8*(v+c+1))
  if ck!=v:return
  v=n
  a,k=struct.unpack_from('<iI',source,72+8*v)
  if k==v and a<0:
   yield b[:j+1],-a-1
def wide(s):
 return ''.join(chr(ord(c)+0xfee0) if '!'<=c<='~' else '　' if c==' ' else c for c in s)
entries={}
texts=json.loads(subprocess.check_output(['node',str(Path(__file__).with_name('voice-text.cjs'))]))
texts.extend(['アイウエオァィゥェォカキクケコガギグゲゴサシスセソザジズゼゾタチツテトッダヂヅデドナニヌネノハヒフヘホバビブベボパピプペポマミムメモヤユヨャュョラリルレロワヲンー。！？、・0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'])
for s in set(texts+list(map(wide,texts))):
 for i in range(len(s)):entries.update(lookup(s[i:i+36].encode()))
print('surface forms',len(entries))
base={}; tokens=bytearray(); features=bytearray();locations={}
for b,v in sorted(entries.items()):
 count=v&255
 t=t0+(v>>8)*16
 branch=base
 for c in b:branch=branch.setdefault(c+1,{})
 branch[0]=-((len(tokens)//16<<8)+count)-1
 for i in range(count):
  off=struct.unpack_from('<I',source,t+8)[0]+f0
  end=source.index(0,off)+1
  part=source[off:end]
  if part not in locations:
   locations[part]=len(features)
   features.extend(part)
  tokens.extend(source[t:t+8]+struct.pack('<I',locations[part])+source[t+12:t+16])
  t+=16
# Build a double-array trie compatible with the MeCab system dictionary format.
arr={};used=set();cursor=2
def place(node,ix=0,check=0):
 global cursor
 if isinstance(node,int):
  arr[ix]=(node,check);return
 keys=list(node.keys())
 if ix==0: begin=1
 else:
  begin=max(2,cursor-min(keys))
  while begin in used or any(k+begin in arr for k in keys):begin+=1
  cursor=max(cursor,begin+min(keys)-8)
 used.add(begin)
 arr[ix]=(begin,check)
 for k in keys:arr[begin+k]=None
 for k,v in node.items():place(v,begin+k,begin)
place(base)
trie=bytearray(8*(max(arr)+258))
for i,v in arr.items():struct.pack_into('<iI',trie,i*8,*v)
size=72+len(trie)+len(tokens)+len(features)
header=struct.pack('<10I32s',size^0xef718f77,102,0,len(tokens)//16,hdr[4],hdr[5],len(trie),len(tokens),len(features),0,hdr[-1])
(out/'sys.dic').write_bytes(header+trie+tokens+features)
for f in ['char.bin','unk.dic','matrix.bin']:(out/f).write_bytes((data/f).read_bytes())
# Keep only reachable context IDs, including BOS/EOS and all unknown-word tokens.
ctx={0}
for f in ['sys.dic','unk.dic']:
 raw=(out/f).read_bytes()
 h=struct.unpack_from('<10I',raw)
 for i in range(h[3]):ctx.update(struct.unpack_from('<HH',raw,72+h[6]+i*16))
keep=sorted(ctx)
index={x:i for i,x in enumerate(keep)}
n=len(keep)
for f in ['sys.dic','unk.dic']:
 raw=bytearray((out/f).read_bytes())
 h=struct.unpack_from('<10I',raw)
 struct.pack_into('<II',raw,16,n,n)
 for i in range(h[3]):
  pos=72+h[6]+i*16
  l,r=struct.unpack_from('<HH',raw,pos)
  struct.pack_into('<HH',raw,pos,index[l],index[r])
 (out/f).write_bytes(raw)
mat=(data/'matrix.bin').read_bytes()
width=struct.unpack_from('<H',mat)[0]
(out/'matrix.bin').write_bytes(struct.pack('<HH',n,n)+b''.join(mat[4+2*(y*width+x):6+2*(y*width+x)] for y in keep for x in keep))

out=Path(__file__).resolve().parents[1]/'voice'
out.mkdir(exist_ok=True)
src=here/'tmp/pyopenjtalk'
package=here/'package'

def compressed(filename,data):
 (out/(filename+'.bin')).write_bytes(gzip.compress(data,compresslevel=9,mtime=0))
compressed('wasm',(package/'js/open_jtalk.wasm').read_bytes())
compressed('mei',(src/'htsvoice/mei_normal.htsvoice').read_bytes())
compressed('matrix',(here/'tiny/matrix.bin').read_bytes())
raw=b''
for file in ['char.bin','unk.dic','sys.dic']:
 b=(here/'tiny'/file).read_bytes()
 raw+=len(b).to_bytes(4,'little')+b
compressed('dictionary',raw)
glue=(package/'js/open_jtalk.js').read_text().split('\n',1)[1]
# Adapt the CLI to Emscripten's in-memory worker filesystem.
glue=glue[:glue.index('if(ENVIRONMENT_IS_NODE){var _wrapNodeError')]+glue[glue.index('var ASSERTIONS=false;'):]
(out/'engine.js').write_text(glue)
licenses=[package/'LICENSE',next((here/'tmp').glob('pyopenjtalk_plus-*/licenses/LICENSE.md')),src/'dictionary/COPYING',src/'htsvoice/LICENSE_mei_normal.htsvoice']
(out/'credits.txt').write_text("""解剖学全書 内蔵音声のクレジット

HTS Voice "Mei" (normal) released by MMDAgent Project Team
Copyright (c) 2009–2013 Nagoya Institute of Technology, Department of Computer Science
https://www.mmdagent.jp/
https://creativecommons.org/licenses/by/3.0/
The voice model is unchanged. Audio is synthesized locally at the selected speed.
The dictionary has been reduced to the vocabulary of this site. Files are
losslessly compressed. The JS loader was adapted to use the Emscripten in-memory
filesystem in a Web Worker instead of the Node command-line filesystem.

wasm_open_jtalk 0.0.1 https://github.com/hrhr49/wasm_open_jtalk
Open JTalk https://open-jtalk.sourceforge.net/
hts_engine API https://hts-engine.sourceforge.net/
pyopenjtalk-plus 0.4.1.post10 https://github.com/tsukumijima/pyopenjtalk-plus

"""+'\n\n'.join(p.read_text() for p in licenses))
