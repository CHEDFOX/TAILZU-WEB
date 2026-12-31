#!/usr/bin/env bash
# every picture of the town, into out/ (hours of work for a small computer); then `python export.py` writes media/town/
# needs Python with bpy, numpy, scipy, pillow, OpenEXR, fonttools and brotli
cd "$(dirname "$0")"; PY=${PY:-python3}; mkdir -p out
[ -s geist.ttf ] || $PY -c "from fontTools.ttLib import TTFont as T; f=T('../../media/fonts/geist.woff2'); f.flavor=None; f.save('geist.ttf')"
r(){ n=$1; shift; [ -s out/$n.exr ] || $PY -W ignore town.py out/$n.exr "$@" 2>&1 | grep -E "Error|faces|RENDER" | sed "s/^/$n /"; }
r cake-1 bake morning 1360 56; r cake-2 mia morning 1360 56; r table-1 hotel noon 1360 48; r table-2 table noon 1360 48; r time-1 office golden 1360 56; r time-2 bake2 golden 1360 56; r leave-1 stop dusk 1360 64; r leave-2 cab dusk 1360 64; r say-1 cake night 1360 64; r say-2 two night 1360 72; r say-3 two night 1360 48 flash=1 fe=4
for t in morning noon golden dusk night; do r wide-$t wide $t 2400 36 box=0,1,.27,1; done; r wide-flash wide night 2400 28 box=0,1,.27,1 flash=1
for t in morning noon golden dusk night; do r along-$t along $t 1080 36; done; r along-flash along night 1080 28 flash=1
echo done
