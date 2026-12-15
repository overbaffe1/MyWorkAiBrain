"""Procedural, skinned MLOps exhibit models for PowerPoint. Blender/bpy source; no external meshes."""
import os, sys, math
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "schumpeter", "models"))
sys.path.append(os.path.join(HERE, "..", "..", "cantillon", "models"))
import make_models as mm
from make_models import bpy, Vector, M, box, cyl, sphere, torus, tube
from rig import Rig, export_rigged, wave
mm.OUT = os.path.join(HERE, "glb")
os.makedirs(mm.OUT, exist_ok=True)
TAU = math.tau


def base():
    mm.reset()
    mm._mats.clear()
    return Rig()


def bar(name, x, y, z, sx, sy, sz, mat="cyan", bevel=.025):
    return box(name, (sx, sy, sz), (x, y, z), mat, bevel)


def lit(rig, name, loc, r=.055, mat="glow", parent="root"):
    mark = rig.mark()
    sphere(name, r, loc, mat, 20, 12)
    rig.take(mark, name, head=loc, parent=parent)


def loop_engine():
    r = base()
    cyl("plinth", 1.05, .12, (0,0,-.55), "navy", bevel=.025)
    torus("outer_track", .88, .025, (0,0,-.28), "steel", seg=80, mseg=10)
    torus("inner_track", .58, .018, (0,0,.15), "teal", seg=72, mseg=8)
    sphere("core", .31, (0,0,.05), "silicon", 40, 24)
    torus("core_halo", .37, .025, (0,0,.08), "glow", seg=64, mseg=10)
    names = ["DATA", "TRAIN", "TEST", "SHIP", "WATCH"]
    colors = ["cyan", "brass", "green", "ember", "glow"]
    for i, (label, mat) in enumerate(zip(names, colors)):
        a = TAU*i/5
        p = (math.cos(a)*.88, math.sin(a)*.88, -.18)
        bar("station_"+str(i), *p, .24, .24, .18, mat, .03)
        lit(r, "beacon_"+str(i), (p[0],p[1],.02), .045, mat)
    mark = r.mark()
    sphere("satellite", .105, (.88,0,-.18), "glow", 24, 16)
    r.take(mark, "orbit", head=(0,0,-.18))
    def anim(t):
        return {"orbit":{"rot":[((0,0,1),360*t)]}, "root":{"rot":[((0,0,1), 2*math.sin(TAU*t))]}}
    export_rigged("lifecycle", r, anim, 5.0)


def lake():
    """Stratified data reservoir with intake pipes and orbiting event shards."""
    r=base()
    box("foundation",(1.86,1.38,.15),(0,0,-.54),"navy",.045)
    cyl("reservoir",.49,.92,(0,0,-.05),"drum",seg=16,bevel=.035)
    for z,rr,mat in [(-.48,.54,"teal"),(-.10,.53,"steel"),(.39,.54,"cyan")]: torus("seam",rr,.032,(0,0,z),mat,seg=64,mseg=10)
    cyl("crown",.36,.14,(0,0,.49),"silicon",seg=12,bevel=.025)
    torus("signal",.37,.022,(0,0,.57),"glow",seg=56,mseg=8)
    for i,x in enumerate([-.32,-.10,.12,.34]): bar("partition"+str(i),x,-.505,-.08,.035,.018,.58,["cyan","teal","brass","green"][i],.008)
    for x in (-.68,.68):
        cyl("intake",.06,.82,(x,0,-.03),"steel",seg=12,bevel=.01)
        torus("collar",.067,.016,(x,0,.37),"cyan",seg=24,mseg=6)
    for i in range(6):
        a=TAU*i/6; x,y=.77*math.cos(a),.77*math.sin(a); mark=r.mark()
        box("event_shard"+str(i),(.15,.15,.21),(x,y,-.06),["cyan","teal","brass"][i%3],.02)
        sphere("event_led"+str(i),.03,(x,y-.082,.02),"glow",12,8)
        r.take(mark,"sample_bob"+str(i),head=(x,y,-.06))
    def anim(t):
        return {"sample_bob"+str(i):{"loc":(0,0,.05*math.sin(TAU*(t+i/6)))} for i in range(6)}
    export_rigged("datalake",r,anim,4.5)


def pipeline():
    r=base()
    # conveyor and four distinct processing stations
    bar("conveyor",0,0,-.39,2.05,.47,.12,"navy",.04)
    for x in [-.72,-.24,.24,.72]:
        cyl("roller",.075,.50,(x,0,-.28),"steel",rot=(math.pi/2,0,0),seg=24,bevel=.01)
    mats=["cyan","teal","brass","green"]
    for i,x in enumerate([-.72,-.24,.24,.72]):
        bar("stage"+str(i),x,0,-.04,.35,.34,.43,mats[i],.035)
        bar("stage_top"+str(i),x,0,.19,.20,.16,.06,"ivory",.012)
        lit(r,"led"+str(i),(x,-.18,.12),.035,"glow")
    # traveling data packets
    for i in range(4):
        x=-.72 + i*.48
        mark=r.mark(); box("packet"+str(i),(.13,.13,.13),(x,-.08,.42),"glow",.018)
        r.take(mark,"packet"+str(i),head=(x,-.08,.42))
    def anim(t):
        d={}
        for i in range(4):
            u=t+i/4
            d["packet"+str(i)]={"loc":(.36*math.sin(TAU*u),0,.07*(1-math.cos(TAU*u)))}
        return d
    export_rigged("pipeline",r,anim,5.0)


def gpu():
    r=base()
    bar("board",0,0,-.46,1.65,1.22,.10,"green",.04)
    bar("gpu_body",0,0,-.12,1.18,.88,.50,"silicon",.05)
    bar("chip",0,0,.18,.62,.62,.18,"navy",.025)
    bar("die",0,0,.285,.40,.40,.04,"cyan",.018)
    for i in range(8):
        for side in [-1,1]:
            x=side*.39
            bar("pin",x,(i-3.5)*.075,.21,.11,.035,.035,"brass",.009)
    for i in range(4):
        x=-.52+i*.35
        bar("memory"+str(i),x,.52,-.10,.22,.18,.34,"teal",.02)
        mark=r.mark(); sphere("compute"+str(i),.075,(x,-.55,-.04),"glow",18,10)
        r.take(mark,"compute"+str(i),head=(x,-.55,-.04))
    def anim(t):
        return {"compute"+str(i):{"scale": .75+.3*(.5+.5*math.sin(TAU*(t+i/4)))} for i in range(4)}
    export_rigged("gpu",r,anim,4.0)


def registry():
    """Version archive cabinet with lineage labels and one approved champion artifact."""
    r=base()
    box("cabinet_base",(1.68,.86,.14),(0,0,-.55),"navy",.04)
    box("archive_back",(1.48,.12,1.18),(0,.30,.02),"silicon",.03)
    for i,z in enumerate([-.36,.02,.40]):
        box("shelf"+str(i),(1.42,.65,.07),(0,-.005,z-.06),"steel",.016)
        box("drawer"+str(i),(1.30,.08,.26),(0,-.095,z+.105),["navy","teal","green"][i],.018)
        for j in range(4): bar("label"+str(i)+"_"+str(j),-.48+j*.10,-.145,z+.10,.05,.012,.03,"ivory",.003)
        if i==0: cyl("version_39",.11,.12,(-.40,.08,z+.20),"steel",seg=8,bevel=.01)
        elif i==1: sphere("version_40",.11,(-.40,.08,z+.20),"brass",20,12)
        else:
            mark=r.mark()
            cyl("version_41",.12,.15,(-.40,.08,z+.22),"glow",seg=6,bevel=.012)
            torus("champion_halo",.17,.016,(-.40,.08,z+.22),"cyan",seg=40,mseg=8)
            r.take(mark,"champion_motion",head=(-.40,.08,z+.22))
        for j in range(i+1): sphere("lineage_pin"+str(i)+"_"+str(j),.023,(-.65+j*.075,.12,z+.18),"cyan",12,8)
    bar("index_spine",.61,.19,.01,.09,.07,1.04,"brass",.014)
    sphere("approval_beacon",.06,(.61,-.05,.60),"glow",18,10)
    for z in [-.30,.08,.46]: bar("version_tab",.75,-.06,z,.12,.10,.12,"teal",.01)
    def anim(t): return {"champion_motion":{"rot":[((0,0,1),8*math.sin(TAU*t))],"scale":1+.045*math.sin(TAU*t)},"approval_beacon":{"scale":1+.2*(.5+.5*math.sin(TAU*t))}}
    export_rigged("registry",r,anim,5)


def serving():
    r=base()
    bar("rack_base",0,0,-.48,1.8,1.0,.12,"navy",.04)
    for j,x in enumerate([-.55,0,.55]):
        bar("pod"+str(j),x,0,-.02,.42,.68,.78,"silicon",.04)
        for k in range(3):
            bar("slot"+str(j)+"_"+str(k),x,-.35,-.25+k*.22,.26,.035,.075,"teal",.008)
            lit(r,"podled"+str(j)+"_"+str(k),(x+.14,-.38,-.25+k*.22),.022,"glow" if (j+k)%2==0 else "cyan")
        torus("podhalo"+str(j),.28,.018,(x,0,.46),"cyan" if j<2 else "green",seg=48,mseg=8)
    # moving request lights across the three tiers
    for i in range(3):
        x=-.55+i*.55
        mark=r.mark(); sphere("request"+str(i),.07,(x,-.47,.61),"glow",20,12)
        r.take(mark,"request"+str(i),head=(x,-.47,.61))
    def anim(t):
        return {"request"+str(i):{"loc":(.0,.12*math.sin(TAU*(t+i/3)),.055*math.cos(TAU*(t+i/3)))} for i in range(3)}
    export_rigged("serving",r,anim,4.5)


def canary():
    r=base()
    # two live lanes and a narrow test release lane
    for j,x in enumerate([-.60,0,.60]):
        mat=["cyan","green","ember"][j]
        bar("lane"+str(j),x,0,-.42,.45,.92,.12,"navy",.03)
        for k in range(3):
            bar("replica"+str(j)+"_"+str(k),x,-.22+k*.22,-.04,.31,.15,.50,mat,.025)
            lit(r,"replica_led"+str(j)+"_"+str(k),(x,-.31+k*.22,.23),.023,"glow")
        bar("weight"+str(j),x,0,.36,.36,.06,.05,mat,.01)
    # canary request traverses from candidate to stable model
    mark=r.mark(); sphere("traffic",.085,(-.60,-.43,.54),"glow",24,14)
    r.take(mark,"traffic",head=(-.60,-.43,.54))
    def anim(t):
        u=t
        return {"traffic":{"loc":(.60*(1-math.cos(TAU*u)),0,.08*math.sin(TAU*u))},"lane2":{"scale":(1,1,1+0.05*math.sin(TAU*t))}}
    export_rigged("canary",r,anim,5)


def monitor():
    r=base()
    bar("dashboard",0,0,-.18,1.75,.16,1.15,"navy",.045)
    # plot frame and grid
    for i in range(4): bar("grid"+str(i),0,-.095,-.57+i*.27,1.40,.025,.012,"steel",.003)
    vals=[.24,.46,.36,.62,.52,.78,.66]
    for i,h in enumerate(vals):
        x=-.57+i*.19
        bar("metric"+str(i),x,-.12,-.62+h/2,.11,.045,h,"cyan" if i<5 else "ember",.014)
    torus("outer_gauge",.24,.028,(.57,-.12,.18),"steel",seg=48,mseg=10,rot=(math.pi/2,0,0))
    mark=r.mark(); box("needle",(.035,.025,.25),(.57,-.17,.18),"glow",.01)
    r.take(mark,"needle",head=(.57,-.17,.18))
    sphere("gauge_center",.055,(.57,-.19,.18),"ivory",16,10)
    for i in range(3): lit(r,"alert"+str(i),(-.56+i*.20,-.12,.53),.04,["green","green","ember"][i])
    def anim(t):
        return {"needle":{"rot":[((0,1,0),28*math.sin(TAU*t))]},"alert0":{"scale":1+.35*(.5+.5*math.sin(TAU*t))},"alert2":{"scale":1+.55*(.5+.5*math.sin(TAU*t))}}
    export_rigged("monitor",r,anim,4)


def retrain():
    """Linear retraining line: data trigger, training station, evaluation gate, fresh model."""
    r=base()
    box("line_base",(1.95,.85,.12),(0,0,-.49),"navy",.035)
    for x,name,mat in [(-.63,"trigger","teal"),(0,"training","silicon"),(.63,"quality_gate","green")]:
        box(name,(.43,.53,.50),(x,0,-.11),mat,.03)
        bar(name+"_status",x,-.28,.02,.22,.025,.12,"glow" if name!="quality_gate" else "cyan",.01)
        for k in range(3): bar(name+"_vent"+str(k),x-.12+k*.12,.27,-.12,.04,.016,.22,"steel",.004)
    for x in [-.79,-.52,-.26,0,.26,.52,.79]: cyl("conveyor_roller",.05,.72,(x,0,-.36),"steel",rot=(math.pi/2,0,0),seg=16,bevel=.008)
    for x in [-.40,.40]: sphere("handoff",.05,(x,-.04,.24),"cyan",14,8)
    mark=r.mark(); box("candidate",(.16,.16,.16),(-.63,-.12,.37),"glow",.018); r.take(mark,"candidate",head=(-.63,-.12,.37))
    def anim(t):
        u=.5-.5*math.cos(TAU*t)
        return {"candidate":{"loc":(1.26*u-.63,0,.07*math.sin(TAU*t))},"training":{"scale":1+.025*math.sin(TAU*t)}}
    export_rigged("retrain",r,anim,5)


def architecture():
    """A readable three-tier platform tower: data, compute/orchestration, serving."""
    r=base()
    box("foot",(1.72,1.10,.14),(0,0,-.50),"navy",.035)
    for z,w,d,mat in [(-.28,1.52,.88,"teal"),(.12,1.32,.76,"silicon"),(.52,1.12,.64,"navy")]:
        box("platform_layer",(w,d,.12),(0,0,z),mat,.023)
        for x in [-w*.42,w*.42]: bar("support",x,0,z-.08,.04,.04,.12,"brass",.007)
    for i,x in enumerate([-.48,-.16,.16,.48]):
        box("data_partition"+str(i),(.20,.48,.24),(x,0,-.055),["cyan","teal","brass","green"][i],.018)
        bar("data_led"+str(i),x,-.247,-.04,.08,.016,.04,"glow",.006)
    for x in [-.38,.38]:
        box("compute_pod",(.27,.42,.27),(x,0,.32),"silicon",.02)
        for k in range(4): bar("compute_fin",x-.09+k*.06,-.22,.32,.024,.024,.18,"cyan",.003)
    cyl("orchestrator",.13,.22,(0,0,.31),"brass",seg=8,bevel=.018)
    torus("orchestrator_ring",.17,.016,(0,0,.34),"glow",seg=40,mseg=8)
    for i,x in enumerate([-.34,0,.34]):
        box("serving_replica"+str(i),(.22,.42,.32),(x,0,.78),"green" if i==1 else "teal",.018)
        for k in range(3): bar("replica_slot",x,-.218,.68+k*.09,.12,.016,.022,"ivory",.003)
    for x in [-.55,0,.55]: tube("control_conduit",[(x,.37,-.16),(x,.37,.30),(x,.37,.72)],.012,"ivory",res=2,smooth_curve=False)
    mark=r.mark(); sphere("telemetry_pulse",.05,(-.55,.37,-.16),"glow",14,8); r.take(mark,"telemetry_pulse",head=(-.55,.37,-.16))
    def anim(t): return {"telemetry_pulse":{"loc":(0,0,.88*(.5-.5*math.cos(TAU*t)))},"orchestrator":{"rot":[((0,0,1),360*t)]}}
    export_rigged("architecture",r,anim,5)


def agent_swarm():
    r=base()
    cyl("control_base",.98,.15,(0,0,-.53),"navy",bevel=.03)
    torus("outer_policy_ring",.80,.035,(0,0,-.22),"cyan",seg=80,mseg=10)
    torus("inner_review_ring",.43,.028,(0,0,.19),"brass",seg=72,mseg=10)
    # Central supervisor / evaluator, visibly separated from tool-using agents.
    bar("supervisor",0,0,.04,.48,.40,.48,"silicon",.045)
    bar("supervisor_face",0,-.215,.05,.24,.035,.20,"glow",.012)
    for i in range(8):
        a=TAU*i/8
        x,y=.76*math.cos(a),.76*math.sin(a)
        # Fixed spokes make the tool/agent boundary legible in the poster frame.
        tube("policy_spoke",[(.23*math.cos(a),.23*math.sin(a),-.03),(x,y,-.03)],.012,"steel",res=2,smooth_curve=False)
        mark=r.mark()
        box("agent_node"+str(i),(.20,.18,.20),(x,y,-.03),["cyan","teal","brass","green"][i%4],.025)
        sphere("agent_light"+str(i),.047,(x,-.095,y*.12+.045),"glow" if i%3==0 else "ivory",16,10)
        r.take(mark,"agent_orbit"+str(i),head=(0,0,-.03))
    # Gate in front of the control tower = human approval before consequential writes.
    for x in (-.19,.19): bar("gate_post",x,-.66,-.03,.045,.05,.42,"green",.01)
    bar("gate_bar",0,-.66,.18,.42,.05,.05,"green",.01)
    for i in range(3): lit(r,"audit_led"+str(i),(-.20+i*.20,-.72,-.29),.026,"green")
    def anim(t):
        d={"supervisor":{"scale":1+.035*math.sin(TAU*t)}}
        for i in range(8): d["agent_orbit"+str(i)]={"rot":[((0,0,1), (1 if i%2==0 else -1)*360*t)]}
        return d
    export_rigged("agents",r,anim,5)


def finale():
    r=base()
    cyl("pedestal",.88,.16,(0,0,-.53),"navy",bevel=.03)
    torus("great_loop",.72,.05,(0,0,-.10),"cyan",seg=80,mseg=12)
    torus("signal_loop",.48,.035,(0,0,.14),"glow",seg=72,mseg=10)
    sphere("nucleus",.28,(0,0,.0),"silicon",32,20)
    for i,mat in enumerate(["cyan","brass","green","ember","glow"]):
        a=TAU*i/5
        p=(.72*math.cos(a),.72*math.sin(a),-.10)
        sphere("orbit_node"+str(i),.10,p,mat,20,12)
    mark=r.mark(); sphere("spark",.075,(.72,0,-.10),"ivory",20,12)
    r.take(mark,"spark_orbit",head=(0,0,-.10))
    def anim(t): return {"spark_orbit":{"rot":[((0,0,1),360*t)]},"nucleus":{"scale":1+.08*math.sin(TAU*t)}}
    export_rigged("finale",r,anim,5)

MODELS={"lifecycle":loop_engine,"datalake":lake,"pipeline":pipeline,"gpu":gpu,"registry":registry,"serving":serving,"canary":canary,"monitor":monitor,"retrain":retrain,"architecture":architecture,"agents":agent_swarm,"finale":finale}
if __name__ == "__main__":
    wanted=sys.argv[1:] or list(MODELS)
    for key in wanted:
        if key not in MODELS: raise SystemExit("unknown model: "+key)
        MODELS[key]()
