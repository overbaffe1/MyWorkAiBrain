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
    """A three-dimensional infinity route: data, training, release and feedback."""
    r=base()
    box("infinity_foundation",(1.90,1.24,.13),(0,0,-.52),"navy",.055)
    # Three woven signal paths follow a raised figure-eight instead of a flat circular rail.
    pts=[]
    for i in range(121):
        a=TAU*i/120
        pts.append((.86*math.sin(a),.43*math.sin(2*a),-.02+.17*math.cos(a)))
    for offset,rad,mat in [(0,.032,"cyan"),(.065,.018,"glow"),(-.065,.018,"teal")]:
        tube("infinity_signal",[(x,y,z+offset) for x,y,z in pts],rad,mat,res=4,smooth_curve=False)
    # A compact compute prism at the crossover, surrounded by a segmented light crown.
    cyl("compute_spindle",.25,.46,(0,0,-.03),"silicon",seg=8,bevel=.025)
    cyl("spindle_cap",.31,.065,(0,0,.22),"brass",seg=8,bevel=.015)
    for i in range(12):
        a=TAU*i/12
        sphere("crown_pixel"+str(i),.028,(.32*math.cos(a),.32*math.sin(a),.265),"glow" if i%3==0 else "cyan",12,8)
    # Six purposeful stations along the loop, with different silhouettes.
    for i,a in enumerate([0,TAU/6,2*TAU/6,3*TAU/6,4*TAU/6,5*TAU/6]):
        x,y=.86*math.sin(a),.43*math.sin(2*a); z=-.02+.17*math.cos(a)
        box("station_mount"+str(i),(.30,.25,.09),(x,y,z+.13),"steel",.02)
        if i==0:
            cyl("data_vault",.105,.22,(x,y,z+.27),"teal",seg=12,bevel=.02)
            for dz in [-.07,0,.07]: torus("vault_seam",.11,.012,(x,y,z+.27+dz),"cyan",seg=28,mseg=6)
        elif i==1:
            box("feature_gate",(.20,.13,.22),(x,y,z+.26),"brass",.018)
            for k in range(3): bar("gate_bar",x-.055+k*.055,y-.074,z+.26,.018,.012,.13,"ivory",.003)
        elif i==2:
            box("gpu_die",(.22,.18,.13),(x,y,z+.24),"navy",.02)
            for k in range(4): fan("microfan",x-.07+k*.047,y,z+.32,.033,"cyan",5)
        elif i==3:
            cyl("registry_seal",.11,.10,(x,y,z+.24),"green",seg=6,bevel=.014)
            torus("seal_ring",.14,.012,(x,y,z+.31),"glow",seg=32,mseg=6)
        elif i==4:
            box("serving_pod",(.18,.15,.24),(x,y,z+.29),"silicon",.02)
            for k in range(3): bar("pod_vent",x,y-.081,z+.22+k*.055,.10,.012,.012,"cyan",.003)
        else:
            box("monitor_face",(.20,.03,.16),(x,y-.08,z+.27),"navy",.012)
            tube("metric_trace",[(x-.07,y-.10,z+.23),(x-.025,y-.10,z+.31),(x+.015,y-.10,z+.25),(x+.07,y-.10,z+.34)],.009,"glow",res=2,smooth_curve=False)
    mark=r.mark(); sphere("loop_packet",.065,(0,0,.34),"glow",18,10); r.take(mark,"loop_packet",head=(0,0,.34))
    def anim(t):
        a=TAU*t
        return {"loop_packet":{"loc":(.84*math.sin(a),.41*math.sin(2*a),-.13+.17*math.cos(a))},"compute_spindle":{"rot":[((0,0,1),360*t)]}}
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
    # Three traveling request pulses, each skinned independently.
    for i,x in enumerate([-.52,0,.52]):
        mark=r.mark(); sphere("request"+str(i),.06,(x,-.42,.48),"glow",18,10); r.take(mark,"request"+str(i),head=(x,-.42,.48))
    def anim(t): return {"request"+str(i):{"loc":(0,0,-.78*(.5-.5*math.cos(TAU*(t+i/3))))} for i in range(3)}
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
    """Automated retraining cell: data conveyor, articulated robot, compute wafer and release gate."""
    r=base()
    box("cell_floor",(1.92,1.02,.14),(0,0,-.51),"navy",.045)
    # The conveyor carries a fresh data batch through a compact training cell.
    bar("conveyor_bed",0,.28,-.39,1.58,.32,.10,"steel",.02)
    for x in [-.66,-.40,-.14,.12,.38,.64]:
        cyl("roller",.065,.36,(x,.28,-.30),"brass",rot=(math.pi/2,0,0),seg=20,bevel=.008)
    for x in [-.76,.76]:
        bar("conveyor_rail",x,.28,-.21,.045,.42,.12,"cyan",.01)
    # Raised accelerator wafer: layered package, luminous lanes and cooling fins.
    box("trainer_base",(.67,.56,.13),(0,-.17,-.20),"teal",.025)
    box("trainer_package",(.48,.40,.22),(0,-.17,-.005),"silicon",.03)
    box("trainer_die",(.32,.26,.06),(0,-.17,.135),"navy",.015)
    for i in range(5): bar("compute_lane",-.12+i*.06,-.17,.17,.016,.18,.012,"glow" if i==2 else "cyan",.003)
    for i in range(7): bar("cooling_fin",-.25+i*.083,-.17,.25,.025,.29,.11,"steel",.006)
    # Robot shoulder, elbow and gripper form an unmistakable articulated silhouette.
    mark=r.mark()
    cyl("robot_pedestal",.18,.15,(-.27,-.25,-.10),"brass",seg=12,bevel=.02)
    cyl("robot_shoulder",.12,.14,(-.27,-.25,.02),"teal",rot=(math.pi/2,0,0),seg=16,bevel=.015)
    bar("robot_upper",(-.27+.18)/2,-.25,(.02+.43)/2,.13,.13,.47,"silicon",.035,rot=(0,math.radians(25),0))
    sphere("robot_elbow",.12,(.18,-.25,.43),"brass",20,12)
    bar("robot_forearm",.18,-.25,.56,.12,.12,.34,"teal",.025,rot=(0,math.radians(-12),0))
    cyl("robot_wrist",.085,.10,(.18,-.25,.73),"steel",seg=16,bevel=.012)
    bar("gripper_bridge",.18,-.25,.81,.24,.08,.06,"brass",.012)
    for x in [.09,.27]: bar("gripper_finger",x,-.25,.73,.035,.055,.16,"cyan",.008)
    sphere("robot_sensor",.045,(.18,-.34,.65),"glow",16,10)
    r.take(mark,"robot_arm",head=(-.27,-.25,-.10))
    # Candidate gate and traffic beacon: green means pass, coral means hold.
    for x in [.48,.74]: bar("quality_post",x,.28,-.05,.055,.07,.55,"green",.012)
    bar("quality_lintel",.61,.28,.23,.34,.07,.055,"green",.012)
    box("quality_screen",(.22,.035,.12),(.61,.235,.18),"navy",.01)
    for i in range(3): sphere("gate_pixel"+str(i),.022,(.55+i*.06,.21,.18),"glow" if i==2 else "cyan",10,6)
    # Packet is moved along the belt; its location is the story beat.
    mark=r.mark(); box("candidate_packet",(.13,.13,.13),(-.62,.28,-.16),"glow",.018); r.take(mark,"candidate_packet",head=(-.62,.28,-.16))
    for i,x in enumerate([-.68,-.48,.48,.68]):
        sphere("cell_beacon"+str(i),.034,(x,.48,.01),"cyan" if i<2 else "green",12,8)
    def anim(t):
        u=.5-.5*math.cos(TAU*t)
        return {"candidate_packet":{"loc":(1.22*u,0,.035*math.sin(TAU*t))},"robot_arm":{"rot":[((0,0,1),3*math.sin(TAU*t))]}}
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
    """A command bridge with heterogeneous agents, policy beams and a human approval gate."""
    r=base()
    box("command_deck",(1.88,1.20,.14),(0,0,-.51),"navy",.05)
    # Offset floor plates and a raised operator tower give the exhibit a strong silhouette.
    box("upper_deck",(1.36,.58,.09),(0,.03,-.38),"teal",.03)
    for x in [-.56,.56]: bar("tower_pylon",x,.12,-.04,.065,.08,.62,"brass",.012)
    box("operator_tower",(.42,.40,.48),(0,.16,.18),"silicon",.045)
    box("tower_display",(.28,.025,.19),(0,-.052,.20),"navy",.012)
    tube("status_wave",[(-.10,-.07,.15),(-.04,-.07,.25),(.02,-.07,.17),(.10,-.07,.28)],.012,"glow",res=3,smooth_curve=False)
    # Antenna crown and a three-quarter policy halo.
    cyl("antenna",.025,.22,(0,.16,.53),"steel",seg=12)
    sphere("antenna_tip",.055,(0,.16,.66),"glow",16,10)
    torus("policy_halo",.40,.018,(0,.16,.44),"cyan",rot=(math.radians(18),0,0),seg=64,mseg=8)
    # Eight agents in two operational lanes; each family has its own silhouette.
    positions=[(-.70,-.34,.04),(-.24,-.47,.04),(.24,-.47,.04),(.70,-.34,.04),(-.70,.40,.04),(-.24,.49,.04),(.24,.49,.04),(.70,.40,.04)]
    mats=["cyan","teal","brass","green"]
    for i,(x,y,z) in enumerate(positions):
        tube("agent_link",[(0,.16,.34),(x*.52,y*.65,.24),(x,y,z+.13)],.012,"glow" if i in [1,6] else "steel",res=2,smooth_curve=False)
        if i%4==0:
            cyl("agent_store",.11,.19,(x,y,z+.12),mats[i%4],seg=12,bevel=.018)
            torus("store_band",.105,.012,(x,y,z+.12),"ivory",seg=28,mseg=6)
        elif i%4==1:
            box("agent_gpu",(.20,.19,.18),(x,y,z+.13),mats[i%4],.022)
            for k in range(3): bar("gpu_slot",x-.06+k*.06,y-.10,z+.13,.018,.012,.09,"glow",.003)
        elif i%4==2:
            sphere("agent_orb",.12,(x,y,z+.13),mats[i%4],20,12)
            torus("orb_orbit",.15,.009,(x,y,z+.13),"ivory",seg=32,mseg=6)
        else:
            box("agent_worker",(.16,.22,.24),(x,y,z+.16),mats[i%4],.025)
            cone("worker_hat",.10,.015,.13,(x,y,z+.34),"brass",8)
        sphere("agent_eye"+str(i),.028,(x,y-.12,z+.15),"glow",12,8)
    # Human gate physically sits between the agents and production uplink.
    for x in [-.20,.20]: bar("approval_post",x,-.64,-.04,.045,.055,.43,"green",.012)
    bar("approval_lintel",0,-.64,.17,.46,.06,.055,"green",.012)
    for i in range(3): lit(r,"audit_led"+str(i),(-.20+i*.20,-.70,-.30),.025,"glow")
    cyl("prod_uplink",.07,.25,(.64,.12,.55),"steel",seg=12,bevel=.012)
    torus("uplink_ring",.10,.014,(.64,.12,.66),"glow",seg=32,mseg=6)
    def anim(t):
        d={"antenna_tip":{"scale":1+.22*(.5+.5*math.sin(TAU*t))},"operator_tower":{"scale":1+.025*math.sin(TAU*t)}}
        return d
    export_rigged("agents",r,anim,5)


def finale():
    """A luminous data-to-decision helix, rising from a grounded rectangular keel."""
    r=base()
    box("keel",(1.52,1.02,.14),(0,0,-.52),"navy",.045)
    for x in [-.55,.55]:
        bar("tower_leg",x,0,-.13,.07,.07,.72,"steel",.012)
        sphere("foot_joint",.09,(x,0,-.47),"brass",16,10)
    # Interwoven three-strand helix. The paths have different phase and glow colors.
    for strand,mat in enumerate(["cyan","brass","glow"]):
        pts=[]
        for i in range(81):
            t=i/80; a=TAU*(1.35*t+strand/3)
            rad=.28 if strand<2 else .12
            pts.append((rad*math.cos(a),rad*math.sin(a),-.36+.92*t))
        tube("decision_helix",pts,.022 if strand<2 else .016,mat,res=4,smooth_curve=False)
    # Cross-links turn the strands into a readable system, not decoration alone.
    for i in range(9):
        z=-.30+i*.10; a=TAU*(1.35*i/8)
        x,y=.28*math.cos(a),.28*math.sin(a)
        sphere("decision_node"+str(i),.045,(x,y,z),"glow" if i in [0,4,8] else "ivory",14,8)
    # Three process bands at different heights.
    for z,mat in [(-.25,"teal"),(.08,"steel"),(.42,"brass")]:
        torus("helix_collar",.36,.014,(0,0,z),mat,seg=56,mseg=8)
    # Bright nucleus with a segmented crown.
    sphere("nucleus",.16,(0,0,.11),"silicon",32,20)
    sphere("nucleus_core",.075,(0,0,.11),"glow",20,12)
    for i in range(10):
        a=TAU*i/10
        box("crown_shard",(.09,.045,.12),(.42*math.cos(a),.42*math.sin(a),.56),"cyan" if i%2==0 else "brass",.009,rot=(0,0,a))
    mark=r.mark(); sphere("feedback_pulse",.055,(.28,0,-.36),"ivory",16,10); r.take(mark,"feedback_pulse",head=(.28,0,-.36))
    def anim(t): return {"feedback_pulse":{"rot":[((0,0,1),360*t)]},"nucleus_core":{"scale":1+.18*math.sin(TAU*t)}}
    export_rigged("finale",r,anim,5)



def cafe():
    """Friendly campus cafeteria: forecast decisions connect to actual plates and demand."""
    r=base()
    box("cafe_base",(1.90,1.20,.14),(0,0,-.54),"navy",.045)
    # Back wall, wide service counter, and striped awning create a readable shop silhouette.
    box("cafe_back",(1.08,.14,.76),(0,.31,-.05),"silicon",.035)
    box("cafe_window",(.78,.025,.36),(0,.225,.02),"teal",.018)
    bar("counter",0,-.12,-.05,1.48,.40,.18,"walnut",.025)
    bar("counter_edge",0,-.13,.055,1.52,.42,.045,"brass",.012)
    box("awning",(1.72,.48,.09),(0,-.12,.44),"teal",.025)
    for i in range(7):
        x=-.72+i*.24
        bar("awning_stripe",x,-.18,.493,.12,.43,.012,"red" if i%2==0 else "ivory",.004)
    # Two small tables with plates, food and seats.
    for j,x in enumerate([-.55,.55]):
        y=-.58
        cyl("table_top",.22,.055,(x,y,-.02),"walnut",seg=32,bevel=.012)
        cyl("table_pedestal",.045,.30,(x,y,-.20),"steel",seg=16,bevel=.008)
        for dx,dy in [(-.13,0),(.13,0),(0,.13)]:
            cyl("table_foot",.026,.22,(x+dx,y+dy,-.39),"brass",seg=12,bevel=.006)
        cyl("plate",.12,.018,(x,y,.02),"ivory",seg=32,bevel=.004)
        sphere("meal",.067,(x-.025,y,.071),"gold" if j==0 else "ember",20,12)
        for k in range(3): sphere("meal_detail",.018,(x+.025+k*.025,y-.025,.082),"leaf",10,6)
        box("chair_seat",(.22,.20,.07),(x,y+.34,-.13),"teal",.018)
        for dx in [-.08,.08]: bar("chair_leg",x+dx,y+.34,-.33,.025,.025,.36,"steel",.006)
    # An order token travels from the counter to the table: forecast-to-action made tangible.
    mark=r.mark(); box("order_token",(.13,.07,.10),(-.68,-.12,.16),"glow",.018); r.take(mark,"order_token",head=(-.68,-.12,.16))
    def anim(t):
        u=.5-.5*math.cos(TAU*t)
        return {"order_token":{"loc":(1.30*u-.68,-.12-.40*u,.16+.08*math.sin(TAU*t))}}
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
    mark=r.mark(); sphere("chart_cursor",.06,(xs[0],-.04,.02),"glow",16,10); r.take(mark,"chart_cursor",head=(xs[0],-.04,.02))
    def anim(t):
        i=min(4,int(t*5)); u=t*5-i
        z0=actual[i];z1=actual[min(i+1,5)]
        return {"chart_cursor":{"loc":(xs[i]*(1-u)+xs[min(i+1,5)]*u,-.04,z0*(1-u)+z1*u)}}
    export_rigged("forecast",r,anim,5)


def timeline():
    """Point-in-time timeline with the future label visibly separated by a gate."""
    r=base()
    box("time_base",(1.92,.90,.13),(0,0,-.53),"navy",.04)
    bar("time_rail",0,0,-.12,1.64,.07,.06,"steel",.012)
    xs=[-.68,-.36,-.04,.28,.60]
    mats=["cyan","teal","glow","red","red"]
    for i,x in enumerate(xs):
        cyl("time_node",.075,.12,(x,0,-.02),mats[i],seg=12,bevel=.012)
        bar("node_tick",x,0,-.24,.018,.04,.22,"ivory",.003)
    # Prediction checkpoint and barrier before future labels.
    bar("prediction_gate",.18,-.06,.16,.045,.10,.62,"green",.012)
    bar("gate_cap",.18,-.06,.48,.33,.12,.05,"green",.012)
    box("future_flag",(.25,.06,.16),(.64,-.03,.30),"red",.018)
    # A clock face over the prediction time makes the example intuitive.
    cyl("clock_face",.23,.055,(-.04,.30,.34),"silicon",seg=40,bevel=.01)
    torus("clock_bezel",.23,.018,(-.04,.30,.38),"brass",seg=40,mseg=8)
    bar("clock_hand",-.04,.25,.40,.018,.018,.15,"ivory",.003,rot=(0,0,-.65))
    for i,x in enumerate(xs): sphere("timeline_bead",.038,(x,-.095,-.02),"glow" if i==2 else mats[i],14,8)
    mark=r.mark(); sphere("now_pulse",.07,(xs[0],-.13,.08),"glow",18,10);r.take(mark,"now_pulse",head=(xs[0],-.13,.08))
    def anim(t):
        u=.5-.5*math.cos(TAU*t)
        return {"now_pulse":{"loc":(xs[0]+(xs[2]-xs[0])*u,-.13,.08+.025*math.sin(TAU*t))}}
    export_rigged("timeline",r,anim,5)


def runbook():
    """Open experiment notebook with version tabs and a stamped saved result."""
    r=base()
    box("book_base",(1.82,1.12,.13),(0,0,-.54),"navy",.04)
    # Two open pages with a raised center spine.
    box("left_page",(.76,.84,.10),(-.40,0,-.25),"paper",.025,rot=(0,0,-.035))
    box("right_page",(.76,.84,.10),(.40,0,-.25),"ivory",.025,rot=(0,0,.035))
    bar("book_spine",0,0,-.16,.075,.90,.17,"brass",.012)
    # Ruled lines and human-readable tag shapes; text itself remains on the slide.
    for i in range(5):
        z=-.42+i*.13
        bar("left_rule",-.40,-.09,z,.54,.012,.012,"steel",.003)
        bar("right_rule",.40,-.09,z,.54,.012,.012,"steel",.003)
    for x,mat in [(-.70,"cyan"),(-.49,"teal"),(-.28,"brass"),(.18,"green"),(.42,"red"),(.66,"cyan")]:
        box("version_tab",(.09,.045,.18),(x,-.42,-.10),mat,.008)
    # Snapshot disk + model weight as linked physical artifacts.
    cyl("snapshot_disk",.19,.075,(-.48,.20,-.08),"teal",seg=32,bevel=.012)
    torus("disk_ring",.14,.014,(-.48,.20,-.035),"cyan",seg=32,mseg=6)
    box("model_artifact",(.30,.24,.18),(.48,.20,-.05),"silicon",.022)
    for i in range(3): sphere("artifact_pin",.028,(.38+i*.10,.065,.055),"glow",12,8)
    mark=r.mark(); sphere("saved_pulse",.065,(.70,.15,.18),"glow",18,10); r.take(mark,"saved_pulse",head=(.70,.15,.18))
    def anim(t): return {"saved_pulse":{"scale":1+.22*(.5+.5*math.sin(TAU*t))},"model_artifact":{"rot":[((0,0,1),3*math.sin(TAU*t))]}}
    export_rigged("runbook",r,anim,5)


def quality_gate():
    """A balance beam and pass/hold lanes show why candidates need more than one score."""
    r=base()
    box("gate_base",(1.78,1.05,.13),(0,0,-.54),"navy",.04)
    cyl("fulcrum",.14,.45,(0,0,-.14),"brass",seg=6,bevel=.025)
    mark=r.mark(); bar("balance_beam",0,0,.12,1.48,.10,.10,"steel",.018); r.take(mark,"balance_beam",head=(0,0,.12))
    # Suspended pans.
    for x in [-.58,.58]:
        tube("pan_cable",[(x,0,.08),(x,0,-.12)],.012,"ivory",res=2,smooth_curve=False)
        torus("balance_pan",.23,.025,(x,0,-.20),"cyan" if x<0 else "red",seg=40,mseg=8)
    # Candidate stack and guardrail token.
    for i in range(3):
        box("candidate_tile",(.13,.10,.10),(-.58-.08*i,0,-.12),"cyan" if i<2 else "teal",.012)
    for i in range(2): sphere("guardrail_weight",.08,(.53+i*.11,0,-.15),"gold",18,10)
    # The gate separates an approved lane from a hold lane.
    bar("gate_post",0,-.25,.35,.045,.06,.60,"green",.012)
    bar("gate_lintel",0,-.25,.65,.44,.06,.05,"green",.012)
    mark=r.mark(); sphere("pass_light",.05,(0,-.30,.68),"glow",16,10); r.take(mark,"pass_light",head=(0,-.30,.68))
    for x,mat in [(-.58,"cyan"),(.58,"red")]: 
        box("result_lane",(.50,.30,.07),(x,-.38,-.41),"navy",.018)
        for k in range(3): sphere("result_dot",.035,(x-.14+k*.14,-.55,-.35),mat,12,8)
    def anim(t): return {"pass_light":{"scale":1+.24*(.5+.5*math.sin(TAU*t))},"balance_beam":{"rot":[((0,1,0),4*math.sin(TAU*t))]}}
    export_rigged("quality",r,anim,5)


def case_globe():
    """A globe with connected case markers: MLOps is shared across industries and regions."""
    r=base()
    box("globe_base",(1.52,1.02,.14),(0,0,-.53),"navy",.04)
    # Axial support and globe.
    tube("axis",[(0,0,-.42),(0,0,.68)],.025,"brass",res=3,smooth_curve=False)
    sphere("earth",.47,(0,0,.10),"teal",48,32)
    # Latitude and longitude rings, deliberately sparse and legible.
    for lat in [-.55,0,.55]:
        rr=.47*math.cos(lat)
        torus("latitude",rr,.012,(0,0,.10+.47*math.sin(lat)),"cyan",seg=64,mseg=6)
    for ang in [0,math.pi/3,2*math.pi/3]:
        pts=[]
        for i in range(49):
            a=-math.pi/2+math.pi*i/48
            pts.append((.47*math.cos(a)*math.cos(ang),.47*math.cos(a)*math.sin(ang),.10+.47*math.sin(a)))
        tube("longitude",pts,.010,"steel",res=2,smooth_curve=False)
    locs=[(-.22,-.36,.16),(.24,-.33,.29),(-.35,.18,.23),(.16,.27,.44),(.39,.06,-.10)]
    for i,loc in enumerate(locs):
        sphere("case_node",.055,loc,["glow","red","gold","ivory","cyan"][i],20,12)
        tube("case_link",[(0,0,.10),loc],.012,"glow" if i==0 else "ivory",res=2,smooth_curve=False)
    for x in [-.48,.48]:
        bar("globe_support",x,0,-.22,.045,.06,.60,"steel",.01)
    mark=r.mark(); sphere("orbit",.04,(.47,0,.10),"glow",14,8);r.take(mark,"orbit",head=(.47,0,.10))
    def anim(t): return {"orbit":{"rot":[((0,0,1),360*t)]},"earth":{"rot":[((0,0,1),12*math.sin(TAU*t))]}}
    export_rigged("caseworld",r,anim,5)


MODELS={"cafe":cafe,"forecast":forecast,"lifecycle":loop_engine,"timeline":timeline,"runbook":runbook,"quality":quality_gate,"datalake":lake,"pipeline":pipeline,"gpu":gpu,"registry":registry,"serving":serving,"canary":canary,"monitor":monitor,"retrain":retrain,"architecture":architecture,"agents":agent_swarm,"caseworld":case_globe,"finale":finale}
if __name__ == "__main__":
    wanted=sys.argv[1:] or list(MODELS)
    for key in wanted:
        if key not in MODELS: raise SystemExit("unknown model: "+key)
        MODELS[key]()
