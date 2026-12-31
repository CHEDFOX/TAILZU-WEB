"""where each close-up lies in the wide pictures, as fractions of them (the camera's numbers are the ones in town.py)"""
import math,json
from mathutils import Vector,Matrix
def cam(lk,side,across,fov,asp,sy,crop):
    dist=across/(2*math.tan(math.radians(fov)/2)*asp); s=Vector(side).normalized(); C=Vector(lk)+s*dist; R=(-s).to_track_quat('-Z','Y').to_matrix(); h=math.tan(math.radians(fov)/2)
    def p(q): v=R.transposed()@(Vector(q)-C); x=v.x/-v.z/(2*h*asp)+.5; y=v.y/-v.z/(2*h)+.5-sy; y=1-y; return round(x,4),round(y/(1-crop),4)
    return p
W=cam((74,6,0),(-.09,-1,.38),208,18,1.8,.05,.27); A=cam((66,2,0),(-1,-.36,.62),86,30,.64,0,0)
wall=lambda x0,x1,y,z0,z1:[(x0,y,z1),(x1,y,z1),(x1,y,z0),(x0,y,z0)]; floor=lambda x0,x1,y0,y1,z=0:[(x0,y1,z),(x1,y1,z),(x1,y0,z),(x0,y0,z)]
Q={'cake-1':wall(-11,4,0,0,11),'cake-2':wall(-10,-1,0,.2,3.6),'table-1':wall(51,71,2,0,9),'table-2':wall(157,168.4,4,-.6,4),'time-1':wall(81,107,0,15.3,19.3),'time-2':wall(-3,10,-5,0,5),'leave-1':wall(112,124,-3,0,5.6),'leave-2':wall(104.5,114.5,-5,0,3.6),'say-1':wall(160.6,166,5,.2,2.9),'say-2':wall(156,169,4,-.6,5)}
print(json.dumps({k:[[W(q) for q in v],[A(q) for q in v]] for k,v in Q.items()}))
print('lake',W((190,60,0)),A((190,60,0)))
