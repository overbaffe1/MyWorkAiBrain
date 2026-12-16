#!/usr/bin/env python3
"""Generate the procedural, high-detail ASCII STL embedded in the repository README.

The sculpture is an Atlas-inspired open-source guardian holding a GitHub-like
repository world. No external meshes, images, or runtime dependencies are used.
"""
from __future__ import annotations
import math
import struct
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
INLINE = "--inline" in sys.argv
COMPACT = "--compact" in sys.argv
QUALITY = 0.18 if INLINE else (0.30 if COMPACT else 1.0)
OUT = Path("/tmp/inline-atlas.stl") if INLINE else (ROOT / ".github/assets/exhibits/open-source-atlas-lite.stl" if COMPACT else ROOT / ".github/assets/exhibits/open-source-atlas.stl")
TRIS: list[tuple[tuple[float, float, float], tuple[float, float, float], tuple[float, float, float]]] = []

def V(x, y, z): return (float(x), float(y), float(z))
def add(a, b): return tuple(a[i] + b[i] for i in range(3))
def sub(a, b): return tuple(a[i] - b[i] for i in range(3))
def mul(a, s): return tuple(x * s for x in a)
def dot(a, b): return sum(a[i] * b[i] for i in range(3))
def cross(a, b): return (a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0])
def length(a): return math.sqrt(dot(a, a))
def unit(a):
    n = length(a)
    return mul(a, 1.0 / n) if n > 1e-12 else (0.0, 0.0, 1.0)
def tri(a, b, c, outward=None):
    if outward is not None and dot(cross(sub(b, a), sub(c, a)), outward) < 0:
        b, c = c, b
    TRIS.append((a, b, c))
def quad(a, b, c, d, outward=None):
    tri(a, b, c, outward); tri(a, c, d, outward)

def ellipsoid(center, radii, seg=14, rings=9, fixed=False):
    if not fixed: seg=max(6,round(seg*QUALITY)); rings=max(4,round(rings*QUALITY))
    cx, cy, cz = center; rx, ry, rz = radii
    rows = []
    for i in range(rings + 1):
        phi = math.pi * i / rings
        row = []
        for j in range(seg):
            th = 2 * math.pi * j / seg
            row.append(V(cx + rx*math.sin(phi)*math.cos(th), cy + ry*math.sin(phi)*math.sin(th), cz + rz*math.cos(phi)))
        rows.append(row)
    for i in range(rings):
        for j in range(seg):
            k = (j + 1) % seg
            # Pole triangles and regular UV quads, with outward orientation.
            if i == 0: tri(rows[i][j], rows[i+1][j], rows[i+1][k])
            elif i == rings - 1: tri(rows[i][j], rows[i+1][j], rows[i][k])
            else:
                quad(rows[i][j], rows[i+1][j], rows[i+1][k], rows[i][k])

def basis(axis):
    w = unit(axis)
    ref = (0.0, 0.0, 1.0) if abs(w[2]) < 0.88 else (0.0, 1.0, 0.0)
    u = unit(cross(ref, w)); v = unit(cross(w, u))
    return u, v, w

def tapered_link(p0, p1, r0, r1=None, sides=10):
    sides=max(5,round(sides*QUALITY))
    if r1 is None: r1 = r0
    axis = sub(p1, p0); u, v, w = basis(axis)
    low, high = [], []
    for j in range(sides):
        a = 2*math.pi*j/sides
        radial = add(mul(u, math.cos(a)), mul(v, math.sin(a)))
        low.append(add(p0, mul(radial, r0))); high.append(add(p1, mul(radial, r1)))
    for j in range(sides):
        k = (j+1) % sides
        radial = unit(add(mul(u, math.cos(2*math.pi*(j+.5)/sides)), mul(v, math.sin(2*math.pi*(j+.5)/sides))))
        quad(low[j], low[k], high[k], high[j], radial)
        tri(p0, low[k], low[j], mul(w, -1))
        tri(p1, high[j], high[k], w)

def tube(points, radius, sides=6):
    sides=max(3,round(sides*QUALITY))
    pts = [tuple(p) for p in points]
    if COMPACT and len(pts)>9:
        step=max(2,round(1/QUALITY)); pts=pts[::step]+([pts[-1]] if pts[-1]!=pts[::step][-1] else [])
    if len(pts) < 2: return
    rings = []
    prev_u = None
    for i, p in enumerate(pts):
        tangent = unit(sub(pts[min(i+1, len(pts)-1)], pts[max(0, i-1)]))
        if prev_u is None:
            u, v, _ = basis(tangent)
        else:
            u = unit(sub(prev_u, mul(tangent, dot(prev_u, tangent))))
            if length(u) < 1e-8: u, v, _ = basis(tangent)
            else: v = unit(cross(tangent, u))
        prev_u = u
        rings.append([add(p, mul(add(mul(u, math.cos(2*math.pi*j/sides)), mul(v, math.sin(2*math.pi*j/sides))), radius)) for j in range(sides)])
    for i in range(len(rings)-1):
        for j in range(sides):
            k = (j+1) % sides
            mid = unit(add(sub(rings[i][j], pts[i]), sub(rings[i][k], pts[i])))
            quad(rings[i][j], rings[i][k], rings[i+1][k], rings[i+1][j], mid)
    for j in range(sides):
        k=(j+1)%sides
        tri(pts[0], rings[0][k], rings[0][j], unit(sub(pts[0], pts[1])))
        tri(pts[-1], rings[-1][j], rings[-1][k], unit(sub(pts[-1], pts[-2])))

def torus(center, major, minor, axis=(0,0,1), around=36, tube_n=6):
    around=max(12,round(around*QUALITY)); tube_n=max(3,round(tube_n*QUALITY))
    u, v, w = basis(axis); c = center; rows=[]
    for i in range(around):
        a=2*math.pi*i/around; row=[]
        radial=add(mul(u, math.cos(a)), mul(v, math.sin(a)))
        for j in range(tube_n):
            b=2*math.pi*j/tube_n
            p=add(c, add(mul(radial, major+minor*math.cos(b)), mul(w, minor*math.sin(b))))
            row.append(p)
        rows.append(row)
    for i in range(around):
        for j in range(tube_n):
            i2=(i+1)%around; j2=(j+1)%tube_n
            a=2*math.pi*(i+.5)/around; b=2*math.pi*(j+.5)/tube_n
            radial=add(mul(u,math.cos(a)),mul(v,math.sin(a)))
            outward=add(mul(radial,math.cos(b)),mul(w,math.sin(b)))
            quad(rows[i][j],rows[i2][j],rows[i2][j2],rows[i][j2],outward)

def lathe(profile, segments=36):
    segments=max(12,round(segments*QUALITY))
    rings=[]
    for r,z in profile:
        rings.append([V(r*math.cos(2*math.pi*j/segments),r*math.sin(2*math.pi*j/segments),z) for j in range(segments)])
    for i in range(len(profile)-1):
        for j in range(segments):
            k=(j+1)%segments
            rmid=(profile[i][0]+profile[i+1][0])*.5
            radial=(math.cos(2*math.pi*(j+.5)/segments),math.sin(2*math.pi*(j+.5)/segments),0)
            quad(rings[i][j],rings[i][k],rings[i+1][k],rings[i+1][j],radial)
    for ring, z, sign in ((rings[0],profile[0][1],-1),(rings[-1],profile[-1][1],1)):
        c=V(0,0,z)
        for j in range(segments):
            k=(j+1)%segments
            tri(c,ring[j],ring[k],V(0,0,sign))

def cone(base_center, tip, radius, sides=10):
    sides=max(5,round(sides*QUALITY))
    p0=base_center; axis=sub(tip,p0); u,v,w=basis(axis)
    ring=[add(p0,mul(add(mul(u,math.cos(2*math.pi*j/sides)),mul(v,math.sin(2*math.pi*j/sides))),radius)) for j in range(sides)]
    for j in range(sides):
        k=(j+1)%sides
        mid=unit(add(sub(ring[j],p0),sub(ring[k],p0)))
        tri(ring[j],ring[k],tip,unit(add(mid,mul(w,radius/max(length(axis),1e-9)))))
        tri(p0,ring[k],ring[j],mul(w,-1))

def globe_point(lat_deg, lon_deg, radius, center):
    lat, lon=math.radians(lat_deg),math.radians(lon_deg)
    return V(center[0]+radius*math.cos(lat)*math.sin(lon), center[1]-radius*math.cos(lat)*math.cos(lon), center[2]+radius*math.sin(lat))

def sphere_patch(outline, center, radius, lift=.025):
    # A raised, triangulated continent silhouette on the globe's curved shell.
    lat0=sum(p[0] for p in outline)/len(outline); lon0=sum(p[1] for p in outline)/len(outline)
    center_p=globe_point(lat0,lon0,radius+lift,center)
    pts=[globe_point(a,b,radius+lift,center) for a,b in outline]
    for i in range(len(pts)):
        tri(center_p,pts[i],pts[(i+1)%len(pts)],sub(center_p,center))

def latlon_path(lat, lon0, lon1, center, radius, count=28):
    count=max(8,round(count*QUALITY))
    return [globe_point(lat,lon0+(lon1-lon0)*i/count,radius,center) for i in range(count+1)]
def meridian_path(lon, lat0, lat1, center, radius, count=30):
    count=max(8,round(count*QUALITY))
    return [globe_point(lat0+(lat1-lat0)*i/count,lon,radius,center) for i in range(count+1)]

def build_inline_atlas():
    """Small ASCII STL designed specifically for GitHub's inline README turntable."""
    # Compact turntable mesh: preserve the recognizable silhouette and key globe details.
    lathe([(1.00,0),(1.12,.12),(.74,.34)],12)
    torus((0,0,.24),.92,.055,around=12,tube_n=3)
    for x in (-.48,.48):
        ellipsoid((x,-.12,.52),(.28,.39,.16),6,4,fixed=True)
        tapered_link(V(x,0,.60),V(x*.72,0,2.72),.24,.30,5)
    ellipsoid((0,0,2.90),(.43,.31,.34),6,4,fixed=True)
    ellipsoid((0,0,3.48),(.60,.36,.58),8,5,fixed=True)
    for x in (-.30,.30): ellipsoid((x,-.29,3.55),(.30,.12,.24),6,4,fixed=True)
    # Raised arms support the globe from both sides.
    for sign in (-1,1):
        shoulder=V(sign*.58,0,3.86); elbow=V(sign*.84,-.04,4.55); wrist=V(sign*.67,-.28,5.37)
        tapered_link(shoulder,elbow,.16,.14,5)
        tapered_link(elbow,wrist,.14,.11,5)
        ellipsoid((sign*.66,-.40,5.40),(.14,.12,.15),6,4,fixed=True)
    # Simple head, swept hair and beard.
    tapered_link(V(0,0,3.98),V(0,0,4.25),.13,.12,5)
    ellipsoid((0,0,4.50),(.27,.24,.32),8,5,fixed=True)
    ellipsoid((0,.05,4.69),(.28,.23,.16),6,4,fixed=True)
    ellipsoid((0,-.20,4.27),(.17,.09,.16),6,4,fixed=True)
    # Compact celestial globe with a simple armillary grid.
    C=V(0,0,6.35); R=1.26
    ellipsoid(C,(R,R,R),10,6,fixed=True)
    for lat in (0,): tube(latlon_path(lat,-180,180,C,R*1.015,8),.018,3)
    for lon in (-90,90):
        tube([globe_point(-72+144*i/6,lon,R*1.016,C) for i in range(7)],.016,3)
    torus(C,R+.10,.025,axis=(1,.12,.24),around=12,tube_n=3)
    sphere_patch([(-8,-72),(12,-68),(22,-51),(8,-38),(-8,-48)],C,R,.045)
    # Raised Octocat-like GitHub seal on the front hemisphere.
    torus((0,-1.33,6.35),.42,.025,axis=(0,1,0),around=12,tube_n=3)
    ellipsoid((0,-1.40,6.42),(.20,.055,.18),6,4,fixed=True)
    cone((-.13,-1.39,6.56),(-.19,-1.38,6.75),.07,5)
    cone((.13,-1.39,6.56),(.19,-1.38,6.75),.07,5)
    ellipsoid((0,-1.40,6.12),(.14,.05,.18),6,4,fixed=True)
    tube([V(.13,-1.40,6.00),V(.27,-1.39,6.03),V(.30,-1.38,6.15)],.022,3)
    # The inline block is valid ASCII STL; the full binary models remain linked below it.
    lines=["solid myworkaibrain_atlas_inline"]
    for a,b,c in TRIS:
        n=cross(sub(b,a),sub(c,a)); nl=length(n)
        if nl<1e-10: continue
        n=mul(n,1/nl)
        lines.append(f"facet normal {n[0]:.2f} {n[1]:.2f} {n[2]:.2f} outer loop vertex {a[0]:.2f} {a[1]:.2f} {a[2]:.2f} vertex {b[0]:.2f} {b[1]:.2f} {b[2]:.2f} vertex {c[0]:.2f} {c[1]:.2f} {c[2]:.2f} endloop endfacet")
    lines.append("endsolid myworkaibrain_atlas_inline")
    OUT.write_text("\n".join(lines)+"\n",encoding="ascii")
    print(f"Wrote {OUT}: {len(TRIS):,} triangles, {OUT.stat().st_size/1024:.1f} KiB ASCII")

if INLINE:
    build_inline_atlas()
    sys.exit(0)

# --- A stepped, engraved, collector-grade plinth ---
lathe([(1.18,0),(1.34,.10),(1.36,.20),(1.28,.27),(1.28,.37),(1.18,.45),(1.05,.50),(.98,.58),(.86,.62)], 36)
lathe([(.85,.62),(.88,.68),(.83,.73),(.75,.77),(.67,.82)], 36)
for z,r in ((.13,1.37),(.31,1.29),(.52,1.00),(.70,.86)):
    torus((0,0,z),r,.035,around=40,tube_n=6)
# Fine vertical fluting and radial rivets around the base.
for j in range(12 if COMPACT else 24):
    a=2*math.pi*j/(12 if COMPACT else 24)
    x,y=1.29*math.cos(a),1.29*math.sin(a)
    tapered_link(V(x,y,.18),V(x,y,.29),.018,.018,6)
    ellipsoid(V(1.365*math.cos(a),1.365*math.sin(a),.16),(.045,.045,.035),10,6)
for j in range(6 if COMPACT else 12):
    a=2*math.pi*j/(6 if COMPACT else 12)
    ellipsoid(V(.99*math.cos(a),.99*math.sin(a),.54),(.075,.075,.07),10,6)

print("base facets", len(TRIS))
# --- Atlas: planted boots, articulated legs, heroic torso and carved details ---
# Feet and greaves.
ellipsoid((-.57,-.13,.72),(.40,.56,.25),16,9)
ellipsoid((.62,-.10,.72),(.40,.54,.25),16,9)
tapered_link(V(-.57,0,.60),V(-.56,0,1.55),.24,.31,12)
tapered_link(V(.62,0,.60),V(.70,.03,1.55),.24,.30,12)
ellipsoid((-.56,-.07,1.61),(.34,.33,.31),14,8)
ellipsoid((.71,-.07,1.61),(.34,.33,.31),14,8)
# Sculpted thighs and calves, slightly different stance for a living pose.
tapered_link(V(-.56,0,1.60),V(-.35,0,2.74),.32,.39,14)
tapered_link(V(.71,0,1.60),V(.34,.03,2.74),.31,.39,14)
ellipsoid((-.48,-.18,2.18),(.28,.20,.55),14,9)
ellipsoid((.55,-.18,2.18),(.28,.20,.54),14,9)
ellipsoid((-.56,-.19,1.63),(.23,.16,.20),12,8)
ellipsoid((.71,-.19,1.63),(.23,.16,.20),12,8)
# Articulated greave ridges, knee medallions and ankle bands.
for x,z in ((-.56,1.62),(.71,1.62)):
    ellipsoid((x,-.345,z),(.19,.08,.19),12,8)
    torus((x,-.26,.91),.245,.035,axis=(0,1,0),around=24,tube_n=6)
print("legs facets", len(TRIS))
# Pelvis, waist, ribcage and pectorals.
ellipsoid((0,0,2.82),(.56,.39,.45),16,10)
ellipsoid((0,0,3.34),(.39,.34,.46),16,9)
ellipsoid((0,0,3.82),(.72,.42,.69),18,11)
ellipsoid((-.36,-.32,3.84),(.39,.15,.31),14,9)
ellipsoid((.36,-.32,3.84),(.39,.15,.31),14,9)
# Six individually modeled abdominal plates and sternum ridge.
for row,z in enumerate((3.36,3.10,2.86)):
    for x in (-.16,.16): ellipsoid((x,-.365,z),(.145,.095,.115),12,8)
tapered_link(V(0,-.45,3.55),V(0,-.47,4.05),.035,.025,8)
# Waist sash and ornamental belt.
torus((0,0,3.04),.43,.075,around=32,tube_n=8)
ellipsoid((0,-.45,3.04),(.19,.08,.14),14,9)
for x in (-.38,.38): ellipsoid((x,-.21,3.06),(.07,.05,.09),10,6)
print("torso facets", len(TRIS))
# Shoulder armor and raised arms that meet beneath the globe.
for sign in (-1,1):
    shoulder=V(sign*.69,0,4.15); elbow=V(sign*1.02,-.03,4.92); wrist=V(sign*.82,-.30,5.73)
    ellipsoid((sign*.72,-.04,4.17),(.38,.39,.36),16,9)
    tapered_link(shoulder,elbow,.235,.205,12)
    ellipsoid((sign*1.02,-.10,4.91),(.245,.245,.25),14,8)
    ellipsoid((sign*.89,-.23,4.56),(.19,.15,.39),14,9)
    tapered_link(elbow,wrist,.19,.135,12)
    ellipsoid((sign*.82,-.31,5.71),(.19,.17,.23),14,9)
    # Palm and five curled fingers, wrapping around the lower hemisphere.
    ellipsoid((sign*.70,-.50,5.90),(.22,.16,.20),14,9)
    for k in range(4):
        fx=sign*(.54+k*.105)
        p0=V(fx,-.60,5.91+.025*(k%2)); p1=V(sign*(.49+k*.13),-.66,6.12+.025*(k%2))
        tapered_link(p0,p1,.055,.043,8)
        ellipsoid(p1,(.052,.05,.055),10,6)
    # Thumb curves inward around the globe.
    tube([V(sign*.60,-.62,5.83),V(sign*.48,-.70,5.92),V(sign*.48,-.72,6.08)],.055,7)
    # Small bracers and etched cuff rings.
    tapered_link(V(sign*.90,-.24,5.50),V(sign*.84,-.29,5.65),.17,.15,12)
    torus((sign*.90,-.24,5.50),.16,.035,axis=(0,1,0),around=20,tube_n=6)
    # Shoulder engraved sunburst studs.
    for k in range(5):
        a=math.pi*(k+1)/6
        ellipsoid((sign*(.72+.22*math.cos(a)),-.36,4.17+.22*math.sin(a)),(.035,.035,.035),8,5)
print("arms facets", len(TRIS))
# Neck, expressive head, hair, beard, ears and face.
tapered_link(V(0,0,4.15),V(0,0,4.48),.20,.18,12)
ellipsoid((0,-.015,4.72),(.34,.31,.42),18,12)
ellipsoid((0,.015,4.98),(.37,.32,.25),16,10) # swept-back hair
# Carved locks along the crown and temple.
for sign in (-1,1):
    for k in range(4):
        ellipsoid((sign*(.15+.055*k),-.05,5.08-.045*k),(.13,.15,.12),10,7)
    ellipsoid((sign*.33,-.02,4.72),(.09,.10,.17),10,7)
# Strong brow, nose, eyes and beard-like silhouette.
ellipsoid((0,-.29,4.66),(.10,.11,.18),12,8)
for sign in (-1,1):
    ellipsoid((sign*.13,-.285,4.79),(.055,.04,.045),10,6)
    tapered_link(V(sign*.08,-.30,4.83),V(sign*.21,-.29,4.82),.035,.035,8)
ellipsoid((0,-.24,4.43),(.24,.14,.20),14,9)
tube([V(-.20,-.33,4.55),V(-.12,-.38,4.42),V(0,-.39,4.39),V(.12,-.38,4.42),V(.20,-.33,4.55)],.045,7)
# Laurel band across the hairline, with a central star.
tube([V(-.30,-.20,4.93),V(-.15,-.29,5.00),V(0,-.31,5.03),V(.15,-.29,5.00),V(.30,-.20,4.93)],.035,7)
ellipsoid((0,-.335,5.01),(.075,.045,.075),10,6)

print("head facets", len(TRIS))
# --- The repository firmament: a detailed globe, continents, GitHub medallion and network ---
C=V(0,0,6.93); R=1.48
ellipsoid(C,(R,R,R),20 if COMPACT else 30,14 if COMPACT else 20,fixed=COMPACT)
# Raised continent silhouettes, arranged across the visible hemisphere.
continents=[
    [(-8,-70),(5,-78),(22,-66),(33,-52),(28,-40),(16,-35),(10,-24),(-2,-30),(-10,-48),(-18,-58)],
    [(68,-12),(72,20),(63,42),(48,55),(38,43),(40,26),(34,12),(43,0),(52,-10)],
    [(45,58),(58,82),(50,112),(40,135),(26,154),(16,142),(20,120),(8,104),(15,84),(25,72)],
    [(15,12),(25,28),(18,40),(8,45),(-4,38),(-12,29),(-8,18),(2,10)],
    [(-15,-74),(-6,-67),(-10,-55),(-22,-48),(-35,-52),(-48,-62),(-42,-72)],
    [(-38,116),(-28,132),(-30,150),(-40,153),(-46,139)],
]
for poly in continents: sphere_patch(poly,C,R,.065)
# Equator / tropics / polar circles and meridians: a celestial armillary mesh.
for lat in ((-60,0,60) if COMPACT else (-60,-35,0,35,60)):
    tube(latlon_path(lat,-180,180,C,R*1.012,24 if COMPACT else 36),.014 if lat else .023,5)
for lon in range(-150,181,60 if COMPACT else 30):
    tube([globe_point(-82+164*i/(20 if COMPACT else 32),lon,R*1.014,C) for i in range((20 if COMPACT else 32)+1)],.014,5)
# Orbit rings crossing the globe in differently inclined planes.
torus(C,R+.11,.028,axis=(1,.15,.28),around=48,tube_n=6)
torus(C,R+.20,.018,axis=(.15,1,.22),around=48,tube_n=6)
torus(C,R+.29,.014,axis=(.32,.18,1),around=48,tube_n=6)
# Repository network nodes and curved routes around the front of the sphere.
node_locs=[(12,-48),(44,-15),(28,12),(5,60),(-25,92),(-12,-118)] if COMPACT else [(12,-48),(44,-15),(28,12),(5,60),(-25,92),(-12,-118),(50,105),(-36,140),(65,-35)]
for lat,lon in node_locs:
    p=globe_point(lat,lon,R*1.055,C)
    ellipsoid(p,(.075,.075,.075),10,6)
for a,b in (((12,-48),(44,-15)),((44,-15),(28,12)),((28,12),(5,60)),((5,60),(-25,92)),((-12,-118),(12,-48))):
    p0=globe_point(*a,R*1.035,C); p1=globe_point(*b,R*1.035,C)
    tube([tuple(p0[i]+(p1[i]-p0[i])*j/12 for i in range(3)) for j in range(13)],.012,5)
# Front medallion: raised GitHub-like mark on a circular open-source seal.
ellipsoid((0,-1.49,6.94),(.73,.12,.73),20,12)
torus((0,-1.57,6.94),.70,.045,axis=(0,1,0),around=40,tube_n=7)
torus((0,-1.58,6.94),.59,.018,axis=(0,1,0),around=36,tube_n=6)
# Octocat-inspired head and body relief, deliberately recognizable at README scale.
ellipsoid((0,-1.665,7.02),(.36,.075,.31),18,11)
cone((-.235,-1.66,7.20),(-.34,-1.65,7.49),.13,12)
cone((.235,-1.66,7.20),(.34,-1.65,7.49),.13,12)
ellipsoid((0,-1.66,6.63),(.24,.075,.34),16,10)
ellipsoid((-.235,-1.66,6.43),(.16,.07,.105),12,8)
ellipsoid((.235,-1.66,6.43),(.16,.07,.105),12,8)
# Eyes, muzzle and a curled tail as the final Octocat cue.
ellipsoid((-.13,-1.735,7.04),(.045,.025,.055),10,6)
ellipsoid((.13,-1.735,7.04),(.045,.025,.055),10,6)
ellipsoid((0,-1.738,6.96),(.055,.022,.035),10,6)
tube([V(.20,-1.63,6.57),V(.42,-1.60,6.55),V(.51,-1.58,6.70),V(.48,-1.56,6.82),V(.35,-1.56,6.84)],.045,7)
# Small stars and satellite beacons around the firmament.
for lat,lon in (((78,0),(30,-125),(-5,165)) if COMPACT else ((78,0),(30,-125),(-5,165),(70,135),(-58,25))):
    p=globe_point(lat,lon,R*1.09,C)
    ellipsoid(p,(.06,.06,.06),10,6)
    torus(p,.11,.012,axis=sub(p,C),around=18,tube_n=5)

# Recompute flat normals, omit degenerate facets, and write binary STL (50 bytes/triangle).
facets=[]
for a,b,c in TRIS:
    n=cross(sub(b,a),sub(c,a)); nl=length(n)
    if nl<1e-10: continue
    facets.append((mul(n,1/nl),a,b,c))
OUT.parent.mkdir(parents=True,exist_ok=True)
header=b"MyWorkAiBrain | Atlas of Open Source | procedural STL"
with OUT.open("wb") as f:
    f.write(header[:80].ljust(80,b" "))
    f.write(struct.pack("<I",len(facets)))
    for n,a,b,c in facets:
        f.write(struct.pack("<12fH",*(n+a+b+c),0))
print(f"Wrote {OUT.relative_to(ROOT)}: {len(facets):,} triangles, {OUT.stat().st_size/1024:.1f} KiB")
