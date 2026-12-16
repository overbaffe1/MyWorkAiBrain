"""Procedural, skinned MLOps exhibit models for PowerPoint. Blender/bpy source; no external meshes."""
import os, sys, math
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "schumpeter", "models"))
sys.path.append(os.path.join(HERE, "..", "..", "cantillon", "models"))
import make_models as mm
from make_models import bpy, Vector, M, box, cyl, sphere, torus, tube, finish
from rig import Rig, export_rigged, wave
mm.OUT = os.path.join(HERE, "glb")
os.makedirs(mm.OUT, exist_ok=True)
TAU = math.tau


def base():
    mm.reset()
    mm._mats.clear()
    return Rig()


def bar(name, x, y, z, sx, sy, sz, mat="cyan", bevel=.025, rot=(0,0,0)):
    return box(name, (sx, sy, sz), (x, y, z), mat, bevel, rot=rot)


def lit(rig, name, loc, r=.055, mat="glow", parent="root"):
    mark = rig.mark()
    sphere(name, r, loc, mat, 20, 12)
    rig.take(mark, name, head=loc, parent=parent)



def cone(name, r1, r2, depth, loc, mat, vertices=12):
    bpy.ops.mesh.primitive_cone_add(vertices=vertices, radius1=r1, radius2=r2, depth=depth, location=loc)
    o=bpy.context.active_object; o.name=name
    return finish(o,mat,25,.012)


def fan(name,x,y,z,r=.20,mat="cyan",blades=7):
    torus(name+"_shroud",r,.018,(x,y,z),"steel",seg=48,mseg=8)
    for k in range(blades):
        a=TAU*k/blades
        box(name+"_blade",(.055,r*.65,.018),(x+.04*math.cos(a),y+.04*math.sin(a),z),mat,.008,rot=(0,0,a+.28))
    sphere(name+"_hub",.052,(x,y,z+.018),"glow",16,10)

def loop_engine():
    """A tidy four-stage lifecycle exhibit with every station mounted on one shared base."""
    r=base()
    box("lifecycle_base",(1.90,1.16,.14),(0,0,-.54),"navy",.045)
    box("lifecycle_deck",(1.76,.92,.08),(0,0,-.42),"steel",.025)
    # Four sturdy stations sit on the same platform instead of hovering around a loop.
    xs=[-.63,-.21,.21,.63]
    mats=["cyan","teal","brass","green"]
    for i,x in enumerate(xs):
        box("station_pedestal",(.31,.46,.28),(x,0,-.24),"silicon",.025)
        bar("station_face",x,-.235,-.24,.24,.018,.19,mats[i],.012)
        if i==0:  # incoming sales data
            cyl("data_stack",.105,.22,(x,0,.01),"teal",seg=24,bevel=.012)
            for dz in [-.055,.015,.085]: torus("data_seam",.106,.009,(x,0,dz),"cyan",seg=32,mseg=6)
        elif i==1:  # training
            box("training_block",(.20,.20,.18),(x,0,-.01),"navy",.02)
            box("training_chip",(.13,.13,.035),(x,0,.098),"brass",.008)
        elif i==2:  # version registry
            box("registry_block",(.20,.20,.18),(x,0,-.01),"green",.02)
            cyl("version_seal",.075,.035,(x,0,.098),"ivory",seg=20,bevel=.006)
        else:  # live service and monitoring
            box("monitor_screen",(.23,.045,.17),(x,-.12,-.005),"navy",.012)
            tube("monitor_trace",[(x-.075,-.15,-.045),(x-.025,-.15,.015),(x+.025,-.15,-.025),(x+.075,-.15,.045)],.009,"glow",res=2,smooth_curve=False)
    # A single bright rail visibly joins the stations; the small signal travels on it.
    bar("lifecycle_rail",0,-.34,-.355,1.58,.055,.035,"cyan",.012)
    for x in xs:
        bar("rail_support",x,-.34,-.285,.035,.045,.11,"brass",.006)
    mark=r.mark(); sphere("flow_signal",.043,(xs[0],-.34,-.245),"glow",18,10)
    r.take(mark,"flow_signal",head=(xs[0],-.34,-.245))
    def anim(t):
        u=.5-.5*math.cos(TAU*t)
        return {"flow_signal":{"loc":(1.26*u,0,0)}}
    export_rigged("lifecycle",r,anim,5.0)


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
    """A high-detail accelerator board: twin turbines, fin stack, die and live compute lanes."""
    r=base()
    box("pcb",(1.72,1.20,.10),(0,0,-.49),"green",.035)
    # Gold edge connector and board traces.
    for i in range(12): bar("edge_contact",-.62+i*.112,-.61,-.405,.07,.035,.018,"brass",.004)
    for x in [-.67,.67]:
        for j in range(5): bar("pcb_trace",x,-.36+j*.16,-.425,.035,.36,.012,"teal",.004)
    # Central stacked package and luminous die.
    box("accelerator_package",(1.06,.82,.34),(0,0,-.16),"silicon",.05)
    box("interposer",(.76,.64,.10),(0,0,.06),"brass",.025)
    box("compute_die",(.60,.48,.16),(0,0,.17),"navy",.025)
    box("die_glass",(.48,.36,.025),(0,0,.263),"cyan",.015)
    # Laser-like routing around the die, in four color-coded banks.
    for i in range(4):
        x=-.18+i*.12
        bar("die_lane",x,0,.282,.018,.31,.012,"glow" if i==1 else "ivory",.004)
    for side in [-1,1]:
        for i in range(5):
            y=-.30+i*.15
            box("hbm_stack",(.19,.14,.28),(side*.64,y,-.15),"teal",.018)
            bar("hbm_cap",side*.64,y,-.002,.14,.10,.018,"cyan",.006)
    # Pair of dramatic cooling turbines and heatsink fins.
    for x in [-.42,.42]:
        fan("turbine",x,.02,.38,.22,"cyan",9)
        torus("turbine_glow",.245,.009,(x,.02,.395),"glow",seg=48,mseg=6)
    for i in range(13):
        x=-.56+i*.093
        bar("heatsink_fin",x,.49,.06,.035,.28,.36,"steel",.006)
        bar("fin_highlight",x,.49,.246,.012,.24,.012,"cyan",.003)
    # Pulsing edge compute cores.
    for i in range(4):
        x=-.45+i*.30; mark=r.mark()
        sphere("compute_core"+str(i),.055,(x,-.46,-.32),"glow",16,10)
        r.take(mark,"compute"+str(i),head=(x,-.46,-.32))
    def anim(t):
        return {"compute"+str(i):{"scale":.7+.5*(.5+.5*math.sin(TAU*(t+i/4)))} for i in range(4)}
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
    """Three inference servers in an open rack with fiber uplinks and animated requests."""
    r=base()
    box("rack_foot",(1.86,.94,.13),(0,0,-.51),"navy",.04)
    # Open-frame rails make the equipment read as a rack, not three isolated boxes.
    for x in [-.79,.79]:
        bar("rack_upright",x,0,.02,.055,.075,1.05,"steel",.012)
        for z in [-.40,-.20,0,.20,.40]: sphere("rack_bolt",.042,(x,-.052,z),"brass",12,8)
    for z in [-.45,.46]:
        bar("rack_crossbar",0,0,z,1.68,.07,.055,"steel",.012)
    for j,x in enumerate([-.52,0,.52]):
        mat=["teal","silicon","green"][j]
        box("server_chassis"+str(j),(.42,.64,.70),(x,0,-.02),mat,.035)
        bar("server_face",x,-.329,-.02,.35,.025,.58,"navy",.012)
        for k in range(6):
            z=-.24+k*.085
            bar("vent",x-.07,-.348,z,.11,.012,.018,"steel",.004)
            sphere("drive_led",.018,(x+.12,-.35,z),"glow" if (k+j)%3==0 else "cyan",10,6)
        for k in range(2):
            cyl("fan_frame",.09,.025,(x-.10+k*.20,-.37,.29),"steel",rot=(math.pi/2,0,0),seg=24,bevel=.005)
            torus("fan_led",.082,.008,(x-.10+k*.20,-.39,.29),"cyan",rot=(math.pi/2,0,0),seg=24,mseg=6)
        bar("server_ear",x-.24,0,-.02,.04,.72,.78,"brass",.008)
    # Curved fiber trunk fans out from the rack crown to each replica.
    tube("fiber_trunk",[(-.68,.25,.49),(-.50,.34,.62),(0,.34,.66),(.50,.34,.62),(.68,.25,.49)],.025,"cyan",res=4)
    for i,x in enumerate([-.52,0,.52]):
        tube("fiber_drop",[(x,.34,.63),(x,.25,.48),(x,.15,.38)],.014,"glow" if i==1 else "teal",res=3)
    # One status light is mounted on the center server; no loose request orbs.
    mark=r.mark(); sphere("active_request",.028,(0,-.36,.18),"glow",14,8)
    r.take(mark,"active_request",head=(0,-.36,.18))
    def anim(t): return {"active_request":{"scale":1+.18*(.5+.5*math.sin(TAU*t))}}
    export_rigged("serving",r,anim,4.5)


def canary():
    """Three grounded release lanes with one request light travelling along a front rail."""
    r=base()
    for j,x in enumerate([-.60,0,.60]):
        mat=["cyan","green","ember"][j]
        bar("lane"+str(j),x,0,-.42,.45,.92,.12,"navy",.03)
        for k in range(3):
            y=-.22+k*.22
            bar("replica"+str(j)+"_"+str(k),x,y,-.11,.31,.15,.50,mat,.025)
            lit(r,"replica_led"+str(j)+"_"+str(k),(x,y-.085,-.08),.023,"glow")
    # A visible rail sits on the common base; the signal stays attached to it.
    bar("traffic_rail",0,-.51,-.43,1.58,.05,.04,"steel",.012)
    mark=r.mark(); sphere("traffic",.050,(-.60,-.51,-.36),"glow",20,12)
    r.take(mark,"traffic",head=(-.60,-.51,-.36))
    def anim(t):
        u=.5-.5*math.cos(TAU*t)
        return {"traffic":{"loc":(1.20*u,0,0)}}
    export_rigged("canary",r,anim,5)


def monitor():
    """A floating telemetry console with a raised live trace and a physical alert gauge."""
    r=base()
    box("console_shell",(1.78,.17,1.15),(0,0,-.12),"silicon",.055)
    box("screen_bezel",(1.57,.05,.91),(0,-.112,-.11),"steel",.03)
    box("screen",(1.48,.025,.82),(0,-.148,-.11),"navy",.02)
    # Recessed grid and a bright extruded signal path.
    for i in range(5): bar("grid_h",0,-.17,-.43+i*.16,1.34,.012,.008,"teal",.002)
    for i in range(8): bar("grid_v",-.62+i*.177,-.17,-.11,.008,.012,.72,"teal",.002)
    vals=[-.32,-.12,-.21,.06,-.08,.25,.12,.34]
    trace=[(-.60+i*.17,-.19,vals[i]) for i in range(len(vals))]
    tube("live_metric_trace",trace,.018,"cyan",res=4,smooth_curve=False)
    for i,p in enumerate(trace): sphere("trace_node"+str(i),.025,p,"glow" if i==7 else "ivory",12,8)
    # Alert dial mounted proud of the screen, with segmented bezel and animated needle.
    x,y,z=.55,-.22,.34
    torus("alert_dial",.22,.035,(x,y,z),"brass",rot=(math.pi/2,0,0),seg=56,mseg=10)
    for i in range(9):
        a=math.radians(-135+i*33.75)
        sphere("dial_tick",.018,(x+.18*math.sin(a),y-.02,z+.18*math.cos(a)),"glow" if i>6 else "ivory",10,6)
    mark=r.mark(); box("needle",(.025,.025,.20),(x,y-.045,z+.08),"glow",.008); r.take(mark,"needle",head=(x,y-.05,z))
    sphere("needle_hub",.044,(x,y-.07,z),"ivory",16,10)
    for i in range(3):
        lit(r,"alert"+str(i),(-.58+i*.20,-.20,.47),.035,["green","green","ember"][i])
    # A small status beacon above the console.
    cyl("beacon_stem",.025,.17,(.68,0,.55),"steel",seg=12)
    mark=r.mark(); sphere("beacon",.065,(.68,0,.66),"ember",18,10); r.take(mark,"beacon",head=(.68,0,.66))
    def anim(t): return {"needle":{"rot":[((0,1,0),28*math.sin(TAU*t))]},"alert0":{"scale":1+.35*(.5+.5*math.sin(TAU*t))},"alert2":{"scale":1+.55*(.5+.5*math.sin(TAU*t))},"beacon":{"scale":1+.25*(.5+.5*math.sin(TAU*t))}}
    export_rigged("monitor",r,anim,4)


def retrain():
    """A tidy validation line: candidate model, test screen, then a guarded release gate."""
    r=base()
    box("validation_base",(1.92,1.08,.14),(0,0,-.53),"navy",.045)
    box("validation_deck",(1.80,.94,.06),(0,0,-.43),"steel",.02)
    # A short belt carries one candidate from left to a clearly framed test station.
    bar("candidate_belt",-.46,-.18,-.35,.72,.32,.09,"teal",.018)
    for x in [-.75,-.52,-.29,-.06]:
        cyl("belt_roller",.045,.34,(x,-.18,-.285),"brass",rot=(math.pi/2,0,0),seg=16,bevel=.006)
    for x in [-.82,-.10]: bar("belt_rail",x,-.18,-.20,.035,.38,.10,"steel",.008)
    # Layered model package rides on the belt; the animation sends it toward testing.
    mark=r.mark()
    box("candidate_package",(.20,.20,.14),(-.66,-.18,-.235),"silicon",.018)
    box("candidate_die",(.12,.12,.025),(-.66,-.18,-.152),"cyan",.006)
    r.take(mark,"candidate",head=(-.66,-.18,-.235))
    # Raised test console, supported at both sides and facing forward.
    for x in [-.05,.38]: bar("console_leg",x,.20,-.18,.055,.075,.50,"brass",.01)
    box("test_console",(.62,.12,.62),(.165,.20,.22),"silicon",.03)
    box("test_screen",(.52,.035,.47),(.165,.125,.22),"navy",.018)
    for i in range(3):
        z=.06+i*.12
        bar("test_track",.165,.098,z,.39,.012,.012,"steel",.003)
        bar("test_result",-.01,.080,z,.08+i*.075,.014,.025,["cyan","gold","green"][i],.004)
    for i in range(3): sphere("test_indicator",.026,(.38,.075,.06+i*.12),["cyan","gold","glow"][i],12,8)
    # Release gate and a separate coral hold slot make the final decision obvious.
    for x,mat in [(.62,"green"),(.86,"ember")]:
        bar("decision_post",x,-.02,-.15,.045,.06,.54,mat,.01)
        box("decision_dock",(.18,.30,.09),(x,-.02,-.385),"navy",.015)
        sphere("decision_token",.040,(x,-.22,-.325),mat,16,10)
    bar("pass_lintel",.62,-.02,.12,.30,.06,.045,"green",.01)
    mark=r.mark(); sphere("release_beacon",.045,(.62,-.055,.17),"glow",16,10)
    r.take(mark,"release_beacon",head=(.62,-.055,.17))
    def anim(t):
        u=.5-.5*math.cos(TAU*t)
        return {"candidate":{"loc":(1.00*u,0,0)},"release_beacon":{"scale":1+.20*(.5+.5*math.sin(TAU*t))}}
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
    """A grounded control desk with three clearly mounted assistant modules and an approval gate."""
    r=base()
    box("command_base",(1.90,1.18,.14),(0,0,-.51),"navy",.045)
    box("command_deck",(1.78,1.02,.07),(0,0,-.405),"teal",.022)
    # The central console and all three assistants stand directly on the same deck.
    box("operator_tower",(.42,.38,.46),(0,-.07,-.14),"silicon",.035)
    box("tower_display",(.29,.03,.19),(0,-.278,-.105),"navy",.012)
    tube("status_wave",[(-.105,-.299,-.15),(-.05,-.299,-.07),(.015,-.299,-.13),(.105,-.299,-.055)],.010,"glow",res=3,smooth_curve=False)
    cyl("antenna",.022,.16,(0,-.07,.17),"steel",seg=12)
    sphere("antenna_tip",.040,(0,-.07,.27),"glow",16,10)
    # Three matching, compact assistant units: no loose orbiting parts.
    for i,x in enumerate([-.62,0,.62]):
        mat=["cyan","brass","green"][i]
        box("assistant_foot",(.27,.25,.05),(x,.30,-.345),"steel",.012)
        box("assistant_body",(.23,.21,.30),(x,.30,-.17),mat,.025)
        box("assistant_screen",(.16,.025,.11),(x,.188,-.14),"navy",.008)
        sphere("assistant_status",.022,(x,.168,-.14),"glow",12,8)
        box("assistant_top",(.10,.08,.04),(x,.30,.0),"ivory",.008)
        # A low cable on the deck connects each assistant to the main console.
        tube("assistant_link",[(0,.14,-.355),(x,.14,-.355)],.014,"brass",res=2,smooth_curve=False)
    # A simple physical gate separates suggestions from actions that need approval.
    for x in [-.25,.25]: bar("approval_post",x,-.39,-.17,.045,.055,.40,"green",.012)
    bar("approval_lintel",0,-.39,.03,.55,.06,.05,"green",.012)
    box("approval_plate",(.20,.025,.10),(0,-.424,-.12),"navy",.008)
    mark=r.mark(); sphere("approval_light",.035,(0,-.45,-.12),"glow",14,8)
    r.take(mark,"approval_light",head=(0,-.45,-.12))
    def anim(t): return {"approval_light":{"scale":1+.12*(.5+.5*math.sin(TAU*t))}}
    export_rigged("agents",r,anim,5)


def finale():
    """Three grounded stages on a single platform, joined by a clear feedback loop."""
    r=base()
    box("final_base",(1.90,1.18,.14),(0,0,-.51),"navy",.045)
    box("final_deck",(1.78,1.02,.07),(0,0,-.405),"steel",.022)
    xs=[-.54,0,.54]
    for x in xs: box("stage_pedestal",(.34,.42,.22),(x,0,-.26),"silicon",.022)
    # Data → trained model → live service, each object resting on its own pedestal.
    cyl("data_store",.13,.25,(xs[0],0,-.025),"teal",seg=24,bevel=.012)
    for dz in [-.08,0,.08]: torus("data_band",.13,.009,(xs[0],0,dz),"cyan",seg=32,mseg=6)
    box("trained_model",(.25,.27,.22),(xs[1],0,-.04),"green",.025)
    box("model_chip",(.13,.15,.04),(xs[1],0,.09),"brass",.008)
    box("live_service",(.29,.25,.24),(xs[2],0,-.03),"teal",.022)
    box("service_face",(.21,.025,.13),(xs[2],-.138,-.025),"navy",.008)
    for i in range(3): sphere("service_led",.018,(xs[2]-.06+i*.06,-.156,-.025),"glow",10,6)
    # A single low rail loops around all three mounted stages.
    loop_pts=[(-.76,-.40,-.35),(.76,-.40,-.35),(.76,.40,-.35),(-.76,.40,-.35),(-.76,-.40,-.35)]
    tube("feedback_loop",loop_pts,.022,"cyan",res=3,smooth_curve=False)
    for x in [-.76,.76]:
        for y in [-.40,.40]: sphere("loop_joint",.032,(x,y,-.35),"brass",12,8)
    # A small light on the model face pulses; no separate floating decoration.
    mark=r.mark(); sphere("decision_light",.030,(0,-.157,-.04),"glow",14,8)
    r.take(mark,"decision_light",head=(0,-.157,-.04))
    def anim(t): return {"decision_light":{"scale":1+.14*(.5+.5*math.sin(TAU*t))}}
    export_rigged("finale",r,anim,5)



def cafe():
    """A compact campus coffee bar: espresso machine, grinder, drinks and pastry."""
    r=base()
    box("cafe_base",(1.92,1.20,.14),(0,0,-.54),"navy",.045)
    # Back wall and a framed shop sign anchor the scene instead of floating shelves.
    box("cafe_back",(1.74,.12,.78),(0,.38,-.04),"silicon",.035)
    box("shop_sign",(.74,.035,.18),(0,.295,.38),"navy",.018)
    bar("sign_glow",0,.268,.38,.46,.018,.025,"cyan",.006)
    for x in [-.55,.55]: bar("sign_mount",x,.31,.35,.035,.05,.22,"brass",.006)
    # One solid counter fills the base and gives every object a clear surface to rest on.
    box("counter_body",(1.68,.52,.28),(0,-.12,-.30),"walnut",.035)
    box("counter_top",(1.78,.60,.07),(0,-.12,-.12),"brass",.02)
    bar("counter_front",0,-.425,-.30,1.48,.035,.18,"teal",.014)
    # Stainless espresso machine, with group heads, cups and small control lights.
    box("espresso_foot",(.78,.42,.07),(-.18,.12,-.055),"steel",.018)
    box("espresso_body",(.72,.39,.48),(-.18,.12,.215),"silicon",.035)
    box("espresso_front",(.62,.035,.29),(-.18,-.082,.235),"navy",.018)
    box("espresso_top",(.70,.40,.065),(-.18,.12,.49),"steel",.014)
    bar("espresso_trim",-.18,-.108,.37,.60,.018,.035,"brass",.006)
    for i,x in enumerate([-.40,-.18,.04]):
        cyl("group_head",.055,.07,(x,-.13,.105),"brass",seg=20,bevel=.008)
        bar("portafilter",x,-.18,.085,.16,.028,.022,"steel",.006,rot=(0,0,-.10))
        sphere("control_button",.022,(x,-.112,.31),"glow" if i==1 else "cyan",12,8)
        for cup_x in [x-.045,x+.045]:
            cyl("espresso_cup",.044,.085,(cup_x,-.22,.008),"ivory",seg=20,bevel=.006)
            torus("cup_rim",.043,.006,(cup_x,-.22,.052),"brass",seg=20,mseg=6)
    # Grinder with a hopper and a bean dose, mounted at the right end of the counter.
    box("grinder_base",(.27,.30,.13),(.55,.10,-.03),"teal",.018)
    box("grinder_body",(.24,.25,.25),(.55,.10,.155),"silicon",.02)
    cone("bean_hopper",.10,.055,.20,(.55,.10,.38),"ivory",vertices=20)
    cyl("hopper_lid",.075,.025,(.55,.10,.49),"brass",seg=20,bevel=.005)
    for i in range(3): sphere("grinder_led",.018,(.49+i*.06,-.035,.17),"glow",10,6)
    # Pastry plate and a takeaway cup add a readable human-scale café cue.
    cyl("pastry_plate",.18,.025,(-.69,-.17,-.065),"ivory",seg=28,bevel=.005)
    for i,x in enumerate([-.75,-.66]):
        sphere("pastry",.075,(x,-.17,-.005),"gold",20,12)
        for j in range(3): sphere("pastry_score",.008,(x-.03+j*.028,-.228,.023),"walnut",8,6)
    cyl("takeaway_cup",.075,.16,(.55,-.29,-.005),"paper",seg=24,bevel=.008)
    torus("takeaway_lid",.071,.010,(.55,-.29,.077),"ivory",seg=24,mseg=6)
    box("order_ticket",(.18,.025,.12),(.76,-.16,.02),"ivory",.008,rot=(0,0,.08))
    for i in range(3): bar("ticket_line",.76,-.18,.00+i*.03,.09-i*.012,.012,.008,"steel",.002)
    mark=r.mark(); torus("steam_ring",.067,.004,(.55,-.29,.09),"glow",seg=24,mseg=6)
    r.take(mark,"steam_ring",head=(.55,-.29,.09))
    def anim(t): return {"steam_ring":{"scale":1+.035*(.5+.5*math.sin(TAU*t))}}
    export_rigged("cafe",r,anim,5)

def forecast():
    """A physical chart showing actual demand separating from a stale forecast."""
    r=base()
    box("chart_base",(1.82,.92,.14),(0,0,-.52),"navy",.045)
    box("chart_panel",(1.64,.09,1.16),(0,.20,.08),"silicon",.035)
    # Plot axes and unobtrusive grid.
    bar("axis_y",-.62,.135,.10,.025,.018,.78,"ivory",.004)
    bar("axis_x",0,.135,-.29,1.28,.018,.025,"ivory",.004)
    for i in range(1,5): bar("grid",-.60+i*.30,.135,-.12,.012,.012,.47,"steel",.003)
    xs=[-.48,-.29,-.10,.09,.28,.47]
    pred=[-.12,-.04,.04,.10,.14,.17]
    actual=[-.12,-.02,.05,.10,.27,.36]
    for i,(x,zp,za) in enumerate(zip(xs,pred,actual)):
        cyl("forecast_bar",.035,.08,(x,.105,zp),"cyan",seg=16,bevel=.006)
        sphere("actual_point",.052,(x,.08,za),"red" if i>=4 else "glow",18,10)
        if i:
            tube("forecast_line",[(xs[i-1],.09,pred[i-1]),(x,.09,zp)],.013,"cyan",res=2,smooth_curve=False)
            tube("actual_line",[(xs[i-1],.065,actual[i-1]),(x,.065,za)],.018,"red" if i>=4 else "gold",res=2,smooth_curve=False)
    # A clear warning beacon sits over the point where reality changed.
    bar("trend_marker",.30,.02,.48,.035,.035,.28,"red",.008)
    sphere("trend_beacon",.075,(.30,.02,.64),"star",18,10)
    for x in [-.55,.55]: bar("stand",x,.20,-.43,.06,.12,.27,"brass",.01)
    mark=r.mark(); sphere("chart_cursor",.06,(xs[0],.08,actual[0]),"glow",16,10); r.take(mark,"chart_cursor",head=(xs[0],.08,actual[0]))
    def anim(t):
        i=min(4,int(t*5)); u=t*5-i
        z0=actual[i];z1=actual[min(i+1,5)]
        return {"chart_cursor":{"loc":(xs[i]*(1-u)+xs[min(i+1,5)]*u-xs[0],0,z0*(1-u)+z1*u-actual[0])}}
    export_rigged("forecast",r,anim,5)


def timeline():
    """Point-in-time timeline with the future label visibly separated by a gate."""
    r=base()
    box("time_base",(1.92,.90,.13),(0,0,-.53),"navy",.04)
    bar("time_rail",0,0,-.12,1.64,.07,.06,"steel",.012)
    xs=[-.68,-.36,-.04,.28,.60]
    mats=["cyan","teal","glow","red","red"]
    # The rail rests on two supports, and every marker sits on the rail.
    for x in [-.68,.68]: bar("rail_support",x,0,-.31,.06,.10,.31,"brass",.01)
    for i,x in enumerate(xs):
        cyl("time_node",.075,.12,(x,0,-.02),mats[i],seg=12,bevel=.012)
        bar("node_tick",x,0,-.24,.018,.04,.22,"ivory",.003)
    # A gate marks the moment of the forecast; a raised flag marks information learned later.
    bar("prediction_gate",.18,-.06,.16,.045,.10,.62,"green",.012)
    bar("gate_cap",.18,-.06,.48,.33,.12,.05,"green",.012)
    bar("future_flag_post",.60,-.03,.13,.025,.035,.20,"steel",.006)
    box("future_flag",(.25,.06,.16),(.64,-.03,.30),"red",.018)
    for i,x in enumerate(xs): sphere("timeline_bead",.038,(x,-.055,-.02),"glow" if i==2 else mats[i],14,8)
    mark=r.mark(); sphere("now_pulse",.06,(xs[0],-.055,-.02),"glow",18,10);r.take(mark,"now_pulse",head=(xs[0],-.055,-.02))
    def anim(t):
        u=.5-.5*math.cos(TAU*t)
        return {"now_pulse":{"loc":((xs[2]-xs[0])*u,0,.025*math.sin(TAU*t))}}
    export_rigged("timeline",r,anim,5)


def runbook():
    """An upright experiment logbook with a visible data-to-model record."""
    r=base()
    box("book_base",(1.82,1.00,.14),(0,0,-.53),"navy",.04)
    # Upright cover and pages face the viewer; the spine physically joins both sides.
    box("back_cover",(1.58,.12,1.04),(0,.18,.00),"teal",.035)
    box("left_page",(.74,.07,.91),(-.39,.105,.00),"paper",.022)
    box("right_page",(.74,.07,.91),(.39,.105,.00),"ivory",.022)
    bar("book_spine",0,.045,.00,.085,.14,.98,"brass",.014)
    for i in range(6):
        z=-.36+i*.145
        torus("binding_ring",.052,.012,(0,.018,z),"steel",rot=(math.pi/2,0,0),seg=20,mseg=6)
    # Left page: sample chart and ruled notes, all raised from the page face.
    for i in range(4): bar("note_rule",-.40,.055,.31-i*.105,.44,.012,.012,"steel",.003)
    bar("chart_baseline",-.40,.052,-.29,.48,.014,.014,"brass",.003)
    for i,h in enumerate([.18,.29,.23,.38]):
        bar("data_bar",-.60+i*.13,.043,-.29+h/2,.065,.028,h,"cyan" if i<3 else "gold",.008)
    for i in range(3): sphere("chart_point",.026,(-.60+i*.13,.022,-.29+[.18,.29,.23][i]),"glow",14,8)
    # Right page: experiment settings and a saved model artifact with version lineage.
    for i in range(4): bar("setting_rule",.39,.052,.34-i*.095,.42,.012,.012,"steel",.003)
    box("saved_model",(.25,.12,.22),(.40,.018,-.12),"silicon",.018)
    box("model_die",(.13,.025,.11),(.40,-.052,-.12),"cyan",.008)
    for i,(x,mat) in enumerate([(.19,"steel"),(.40,"teal"),(.61,"green")]):
        box("version_stamp",(.13,.06,.09),(x,.02,.08),mat,.01)
        bar("stamp_mark",x,-.016,.08,.07,.012,.012,"ivory",.002)
        if i<2: sphere("trail_dot",.020,(x+.105,-.022,.08),"gold",12,8)
    # Small clipped tabs at the page edge complete the notebook silhouette.
    for i,mat in enumerate(["cyan","gold","green"]):
        box("page_tab",(.12,.11,.07),(.79,.07,-.28+i*.23),mat,.008)
    mark=r.mark(); sphere("saved_light",.028,(.40,-.068,-.12),"glow",14,8)
    r.take(mark,"saved_light",head=(.40,-.068,-.12))
    def anim(t): return {"saved_light":{"scale":1+.18*(.5+.5*math.sin(TAU*t))}}
    export_rigged("runbook",r,anim,5)

def quality_gate():
    """A grounded evaluation console shows a good average and a risky peak."""
    r=base()
    box("test_base",(1.82,1.08,.14),(0,0,-.53),"navy",.04)
    box("console_deck",(1.70,.94,.06),(0,0,-.43),"steel",.02)
    # One framed monitor on two visible feet, tilted slightly back like a tabletop tester.
    for x in [-.58,.58]:
        bar("monitor_foot",x,.20,-.17,.065,.09,.52,"brass",.012)
    box("monitor_shell",(1.48,.12,.91),(0,.20,.22),"silicon",.04)
    box("monitor_bezel",(1.34,.035,.77),(0,.125,.22),"steel",.025)
    box("monitor_screen",(1.25,.025,.68),(0,.098,.22),"navy",.018)
    # A compact two-line chart: average stays calm; the peak-error line jumps into red.
    for i in range(1,5): bar("chart_grid",-.50+i*.25,.078,.02,.012,.01,.42,"steel",.002)
    for z in [-.12,.02,.16,.30,.44]: bar("chart_grid",0,.078,z,1.10,.01,.009,"steel",.002)
    xs=[-.48,-.29,-.10,.09,.28,.47]
    avg=[.06,.12,.16,.19,.20,.22]
    peak=[.07,.14,.20,.22,.37,.44]
    for i,x in enumerate(xs):
        if i:
            tube("average_trace",[(xs[i-1],.056,avg[i-1]),(x,.056,avg[i])],.018,"cyan",res=2,smooth_curve=False)
            tube("peak_trace",[(xs[i-1],.047,peak[i-1]),(x,.047,peak[i])],.018,"red" if i>=4 else "gold",res=2,smooth_curve=False)
        sphere("average_dot",.024,(x,.038,avg[i]),"glow",14,8)
        sphere("peak_dot",.024,(x,.025,peak[i]),"red" if i>=4 else "gold",14,8)
    # A warning beacon is mounted at the screen corner; a green pass light sits on the base.
    bar("beacon_mount",.58,.16,.75,.10,.10,.07,"brass",.01)
    mark=r.mark(); sphere("risk_beacon",.067,(.58,.14,.83),"ember",18,10);r.take(mark,"risk_beacon",head=(.58,.14,.83))
    box("candidate_dock",(.62,.36,.09),(-.42,-.22,-.365),"navy",.018)
    box("candidate_chip",(.22,.16,.13),(-.42,-.22,-.245),"teal",.018)
    for i in range(3): sphere("chip_led",.021,(-.49+i*.07,-.31,-.245),"glow",12,8)
    # A small green status light marks the release gate; the red alert stays at the peak.
    bar("release_post",.40,-.20,-.22,.045,.06,.40,"green",.01)
    bar("release_cap",.40,-.20,-.02,.30,.06,.045,"green",.01)
    mark=r.mark(); sphere("pass_light",.042,(.40,-.24,-.02),"glow",16,10);r.take(mark,"pass_light",head=(.40,-.24,-.02))
    def anim(t):
        return {"risk_beacon":{"scale":1+.22*(.5+.5*math.sin(TAU*t))},"pass_light":{"scale":1+.14*(.5+.5*math.sin(TAU*t))}}
    export_rigged("quality",r,anim,5)

def case_globe():
    """A polished globe with raised continents and connected case-study pins."""
    r=base()
    box("globe_base",(1.62,1.02,.14),(0,0,-.53),"navy",.04)
    cyl("globe_pedestal",.12,.20,(0,0,-.32),"steel",seg=24,bevel=.014)
    sphere("earth",.47,(0,0,.12),"teal",48,32)
    # Thin latitude rings and a meridian give the sphere scale without obscuring it.
    torus("equator",.473,.012,(0,0,.12),"cyan",seg=64,mseg=6)
    torus("meridian",.475,.010,(0,0,.12),"steel",rot=(math.pi/2,0,0),seg=64,mseg=6)
    # Smooth raised land shapes on the visible hemisphere make the globe instantly readable.
    land=[(-.22,.20,.15,.105),(-.12,-.08,.085,.16),(.06,.21,.13,.085),(.12,.00,.105,.18),(.30,.18,.14,.10),(.34,-.02,.09,.07)]
    for i,(x,z,sx,sz) in enumerate(land):
        relx=x; relz=z
        y=-math.sqrt(max(.01,.47*.47-relx*relx-relz*relz))-.012
        patch=sphere("continent",1,(x,y,.12+z),"green",24,16)
        patch.scale=(sx,.018,sz)
    # City markers rise just above the surface and connect with fine route arcs.
    cities=[(-.28,.12),(-.08,-.15),(.12,.23),(.31,.10),(.18,-.19)]
    pts=[]
    for x,z in cities:
        y=-math.sqrt(max(.01,.47*.47-x*x-z*z))-.045
        pts.append((x,y,.12+z))
    hub=(.02,-.49,.11)
    for i,p in enumerate(pts):
        tube("case_route",[hub,(hub[0]*.5+p[0]*.5,hub[1]-.012,p[2]*.5+hub[2]*.5),p],.009,"gold" if i==0 else "ivory",res=3,smooth_curve=False)
        cyl("city_pin",.026,.11,(p[0],p[1],p[2]+.045),"brass",seg=12,bevel=.006)
        sphere("city_light",.042,(p[0],p[1],p[2]+.105),["glow","red","gold","ivory","cyan"][i],16,10)
    torus("orbit_ring",.50,.014,(0,0,.12),"brass",rot=(math.radians(67),math.radians(16),math.radians(8)),seg=64,mseg=6)
    mark=r.mark(); sphere("orbit_light",.035,(.49,0,.12),"glow",14,8);r.take(mark,"orbit_light",head=(.49,0,.12))
    def anim(t):
        return {"orbit_light":{"rot":[((0,0,1),360*t)]},"earth":{"rot":[((0,0,1),5*math.sin(TAU*t))]}}
    export_rigged("caseworld",r,anim,5)



MODELS={"cafe":cafe,"forecast":forecast,"lifecycle":loop_engine,"timeline":timeline,"runbook":runbook,"quality":quality_gate,"datalake":lake,"pipeline":pipeline,"gpu":gpu,"registry":registry,"serving":serving,"canary":canary,"monitor":monitor,"retrain":retrain,"architecture":architecture,"agents":agent_swarm,"caseworld":case_globe,"finale":finale}
if __name__ == "__main__":
    wanted=sys.argv[1:] or list(MODELS)
    for key in wanted:
        if key not in MODELS: raise SystemExit("unknown model: "+key)
        MODELS[key]()
