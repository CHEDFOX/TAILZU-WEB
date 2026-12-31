#!/usr/bin/env bash
# the close-ups that move: only the moving part of each frame is drawn, `comp.py` lays it on the still ground
cd "$(dirname "$0")"; PY=${PY:-python3}; mkdir -p clip
c(){ $PY -W ignore town.py clip/$1 $2 $3 960 $4 clip=1 && $PY comp.py clip/$1 $1 ../../media/town/$1.mp4; }
c leave-2 cab dusk 20; c time-2 bake2 golden 18; c leave-1 stop dusk 20; c say-1 cake night 24; c time-1 office golden 18; c cake-1 bake morning 18; c table-1 hotel noon 18; c say-2 two night 18; c table-2 table noon 14;
