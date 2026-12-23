import sys, os, math, json
S=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,S+'/ft')
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
L=100; c=math.sqrt(3)/2; K=.5523
faces={'top':((0,-L),(c,.5),(-c,.5)),'left':((-c*L,-L/2),(c,.5),(0,1)),'right':((0,0),(c,-.5),(0,1))}
def T(f,p):
    o,u,v=faces[f]; return (o[0]+u[0]*p[0]+v[0]*p[1]+c*L, o[1]+u[1]*p[0]+v[1]*p[1]+L)
F=lambda p:f'{p[0]:.2f} {p[1]:.2f}'
def poly(f,pts):
    n=len(pts); d=''
    for i,(x,y,r) in enumerate(pts):
        a=pts[i-1]; b=pts[(i+1)%n]
        def to(q):
            l=math.hypot(q[0]-x,q[1]-y); return ((q[0]-x)/l,(q[1]-y)/l)
        ua,ub=to(a),to(b)
        p1=(x+ua[0]*r,y+ua[1]*r); p2=(x+ub[0]*r,y+ub[1]*r)
        c1=(x+ua[0]*r*(1-K),y+ua[1]*r*(1-K)); c2=(x+ub[0]*r*(1-K),y+ub[1]*r*(1-K))
        d+=('M' if i==0 else 'L')+F(T(f,p1))+'C'+' '.join(F(T(f,q)) for q in (c1,c2,p2))
    return d+'Z'
def circ(f,x,y,r):
    k=r*K; P=lambda a,b:F(T(f,(x+a,y+b)))
    return f'M{P(r,0)}C{P(r,k)} {P(k,r)} {P(0,r)}C{P(-k,r)} {P(-r,k)} {P(-r,0)}C{P(-r,-k)} {P(-k,-r)} {P(0,-r)}C{P(k,-r)} {P(r,-k)} {P(r,0)}Z'
a,b=4,96; R=9; s=5.4; q=3.5   # Rand, Aussenradius, Schlitzende, Mündung
# S: Schlitz oben von rechts, unten von links
left=poly('left',[(a,a,R),(b,a,R),(b,29,q),(37,29,s),(37,40,s),(b,40,q),(b,b,R),(a,b,R),(a,71,q),(63,71,s),(63,60,s),(a,60,q)])
# R: Auge, Kerbe, Beine
right=poly('right',[(a,a,R),(b,a,R),(b,50,R*.8),(82,50,4.4),(82,59,4.4),(b,59,q),(b,b,q),(62,b,q),(62,71,s),(50,71,s),(50,b,q),(a,b,R)])+poly('right',[(37,29,s),(66,29,s),(66,40,s),(37,40,s)])
# Kamera von oben: Objektivring mit Linse und Blitzpunkt
top=poly('top',[(a,a,R),(b,a,R),(b,b,R),(a,b,R)])+circ('top',47,53,30)+circ('top',47,53,19)+circ('top',84,16,5.5)
cube=top+left+right; CW,CH=2*c*L,2*L
src='node_modules/@fontsource-variable/montserrat/files/montserrat-latin-wght-normal.woff2'
def text(t,w,cap=None,width=None,x=0,base=0,track=0):
    f=instantiateVariableFont(TTFont(src),{'wght':w}); gs=f.getGlyphSet(); cm=f.getBestCmap(); h=f['OS/2'].sCapHeight
    adv=[gs[cm[ord(ch)]].width for ch in t]
    def draw(k,x0):
        pen=SVGPathPen(gs,ntos=lambda v:f'{v:.2f}'.rstrip('0').rstrip('.')); bp=BoundsPen(gs); X=0
        for ch,ad in zip(t,adv):
            g=gs[cm[ord(ch)]]; m=(k,0,0,-k,x0+X*k,base); g.draw(TransformPen(pen,m)); g.draw(TransformPen(bp,m)); X+=ad+track
        return pen.getCommands(),bp.bounds
    _,b1=draw(1,0); k=cap/h if cap else width/(b1[2]-b1[0])
    return draw(k,x-b1[0]*k)+(h*k,)
# gestapelt: zwei gleich breite Zeilen
W=430; x0=CW+34
_,_,h1=text('SVENROHR',800,width=W); _,_,h2=text('FOTOGRAFIE',300,width=W)
g=26; y=(CH-(h1+g+h2))/2
t1=text('SVENROHR',800,width=W,x=x0,base=y+h1)[0]; t2=text('FOTOGRAFIE',300,width=W,x=x0,base=y+h1+g+h2)[0]
tw=x0+W
# eine Zeile
o1,b1,_=text('SVENROHR',800,cap=84,x=x0,base=142); o2,b2,_=text('FOTOGRAFIE',300,cap=84,x=b1[2]+34,base=142)
json.dump(dict(cube=cube,t1=t1,t2=t2,w=round(tw,1),cw=round(CW,1),h=CH),open(S+'/logo.json','w'))
os.makedirs('logo',exist_ok=True)
def out(n,w,body,p=0): open(f'logo/{n}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{-p} {-p} {w+2*p:.1f} {CH+2*p}">{body}</svg>\n')
P=lambda d,col:f'<path fill="{col}" fill-rule="evenodd" d="{d}"/>'
N=lambda d,col:f'<path fill="{col}" d="{d}"/>'
for n,cc,tc in(('farbig','#bd7038','#111111'),('farbig-fuer-dunkel','#cf864f','#efeeea'),('schwarz','#111111','#111111'),('weiss','#efeeea','#efeeea')):
    out(f'logo-{n}',tw,P(cube,cc)+N(t1+t2,tc)); out(f'logo-einzeilig-{n}',b2[2],P(cube,cc)+N(o1+o2,tc)); out(f'wuerfel-{n}',CW,P(cube,cc))
