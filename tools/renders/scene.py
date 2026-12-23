# Source of apps/dcw-web/public/renders. Needs Blender as a Python module: pip install bpy (Python 3.11).
# Usage: python scene.py <product-id|lineup> <width> <height> <samples> <output.png> [threads]
import bpy, sys, math, random
from mathutils import Vector
what, W, H, SPP, OUT = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]), sys.argv[5]
random.seed(4)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene; col=sc.collection
sc.render.engine='CYCLES'; cy=sc.cycles; cy.device='CPU'; cy.samples=SPP; cy.use_adaptive_sampling=True; cy.adaptive_threshold=.03
cy.use_denoising=True; cy.max_bounces=14; cy.transmission_bounces=12; cy.glossy_bounces=6; cy.transparent_max_bounces=12
cy.caustics_reflective=False; cy.caustics_refractive=False; cy.sample_clamp_indirect=6
sc.render.threads_mode='FIXED'; sc.render.threads=int(sys.argv[6]) if len(sys.argv)>6 else 6
sc.render.resolution_x=W; sc.render.resolution_y=H; sc.render.image_settings.file_format='PNG'; sc.render.filepath=OUT
sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; nt=w.node_tree; N=nt.nodes; L=nt.links; bg=N['Background']; bg.inputs[0].default_value=(1,.97,.94,1)
geo=N.new('ShaderNodeNewGeometry'); sx=N.new('ShaderNodeSeparateXYZ'); L.new(geo.outputs['Incoming'],sx.inputs[0])
mr=N.new('ShaderNodeMapRange'); mr.interpolation_type='SMOOTHSTEP'; mr.inputs['From Min'].default_value=-.45; mr.inputs['From Max'].default_value=-1; mr.inputs['To Min'].default_value=0; mr.inputs['To Max'].default_value=1.5; L.new(sx.outputs[2],mr.inputs[0])
lp=N.new('ShaderNodeLightPath'); mu=N.new('ShaderNodeMath'); mu.operation='MULTIPLY'; inv=N.new('ShaderNodeMath'); inv.operation='SUBTRACT'; inv.inputs[0].default_value=1; L.new(lp.outputs['Is Camera Ray'],inv.inputs[1]); L.new(mr.outputs[0],mu.inputs[0]); L.new(inv.outputs[0],mu.inputs[1]); L.new(mu.outputs[0],bg.inputs[1])

def mat(name,c=(.8,.8,.8),metal=0,rough=.3,trans=0,ior=1.45,coat=0,emit=None,es=0,film=0,aniso=0):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; i=b.inputs
    i['Base Color'].default_value=(*c,1); i['Metallic'].default_value=metal; i['Roughness'].default_value=rough
    i['Transmission Weight'].default_value=trans; i['IOR'].default_value=ior; i['Coat Weight'].default_value=coat; i['Coat Roughness'].default_value=.05
    if emit: i['Emission Color'].default_value=(*emit,1); i['Emission Strength'].default_value=es
    if film and 'Thin Film Thickness' in i: i['Thin Film Thickness'].default_value=film
    if aniso and 'Anisotropic' in i: i['Anisotropic'].default_value=aniso
    return m
def obj(name,verts,faces,m,parent,smooth=True):
    me=bpy.data.meshes.new(name); me.from_pydata(verts,[],faces); me.validate(); me.update()
    o=bpy.data.objects.new(name,me); col.objects.link(o); o.data.materials.append(m); o.parent=parent
    if smooth: me.shade_smooth()
    return o
def bevel(o,wd=.01,seg=3):
    b=o.modifiers.new('b','BEVEL'); b.width=wd; b.segments=seg; b.limit_method='ANGLE'; b.angle_limit=math.radians(28); b.harden_normals=False
    return o
def lathe(name,prof,m,parent,n=128,bv=.006,closed=False):
    v=[];f=[];k=len(prof)
    for a in range(n):
        t=2*math.pi*a/n
        for r,z in prof: v.append((max(r,1e-4)*math.cos(t),max(r,1e-4)*math.sin(t),z))
    for a in range(n):
        b=(a+1)%n
        for j in range(k if closed else k-1):
            q=(j+1)%k; f.append((a*k+j,b*k+j,b*k+q,a*k+q))
    o=obj(name,v,f,m,parent,False)
    o.data.shade_auto_smooth(angle=math.radians(35)) if hasattr(o.data,'shade_auto_smooth') else None
    if bv: bevel(o,bv)
    for p in o.data.polygons: p.use_smooth=True
    es=o.modifiers.new('wn','WEIGHTED_NORMAL'); es.keep_sharp=True
    return o
def box(name,sz,loc,m,parent,bv=.05,seg=5):
    x,y,z=[s/2 for s in sz]
    v=[(a*x,b*y,c*z) for a in(-1,1) for b in(-1,1) for c in(-1,1)]
    f=[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]
    o=obj(name,v,f,m,parent); o.location=loc; b=bevel(o,bv,seg); 
    es=o.modifiers.new('wn','WEIGHTED_NORMAL'); return o
def torus(name,R,r,m,parent,n=160,k=32,flat=1):
    v=[];f=[]
    for a in range(n):
        t=2*math.pi*a/n
        for b in range(k):
            p=2*math.pi*b/k; q=R+r*math.cos(p); v.append((q*math.cos(t),q*math.sin(t),r*flat*math.sin(p)))
    for a in range(n):
        for b in range(k):
            f.append((a*k+b,((a+1)%n)*k+b,((a+1)%n)*k+(b+1)%k,a*k+(b+1)%k))
    return obj(name,v,f,m,parent)
def root(loc=(0,0,0),rot=(0,0,0),s=1):
    e=bpy.data.objects.new('root',None); col.objects.link(e); e.location=loc; e.rotation_euler=rot; e.scale=(s,s,s); return e
def ball(r,loc,m,parent):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32,ring_count=16,radius=r,location=loc); o=bpy.context.object; o.data.materials.append(m); o.parent=parent; o.data.shade_smooth(); return o
def area(loc,to,size,power,c=(1,1,1),sy=None):
    l=bpy.data.lights.new('a','AREA'); l.energy=power; l.color=c; l.size=size
    if sy: l.shape='RECTANGLE'; l.size_y=sy
    o=bpy.data.objects.new('a',l); col.objects.link(o); o.location=loc
    o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o

GOLD=lambda:mat('gold',(1.0,.62,.22),1,.13)
CHROME=lambda:mat('chrome',(.86,.86,.88),1,.09)
BLACKM=lambda:mat('blk',(.018,.018,.02),.6,.34,coat=.3)

def gem(rad,m,parent,loc,n=16):
    """Round brilliant: table, crown, girdle, pavilion."""
    v=[];f=[]
    rings=[(.56,.34,0),(.82,.2,.5),(1,.03,0),(1,-.03,0),(.52,-.44,.5)]
    for r,z,o in rings:
        for i in range(n):
            t=2*math.pi*(i+o)/n; v.append((rad*r*math.cos(t),rad*r*math.sin(t),rad*z))
    v.append((0,0,-rad*.84)); f.append(tuple(range(n)))
    for a,b in ((0,1),(1,2),(2,3),(3,4)):
        for i in range(n):
            j=(i+1)%n; A,B=a*n,b*n
            if (a,b)==(2,3): f.append((A+i,B+i,B+j,A+j))
            elif (a,b) in((0,1),): f+= [(A+i,B+i,A+j),(B+i,B+j,A+j)]
            elif (a,b)==(1,2): f+= [(A+i,B+i,B+j),(A+i,B+j,A+j)]
            else: f+=[(A+i,B+i,A+j),(B+i,B+j,A+j)]
    for i in range(n): f.append((4*n+i,5*n,4*n+(i+1)%n))
    o=obj('gem',v,f,m,parent,False); o.location=loc; return o

def ring(p):
    g=GOLD(); ruby=mat('ruby',(.95,.03,.10),0,0,trans=1,ior=1.77); dia=mat('dia',(1,1,1),0,0,trans=1,ior=2.2)
    R=.78; t=root((0,0,0),(math.radians(20),0,0)); t.parent=p; e=root((0,0,.88),(math.radians(90),0,0)); e.parent=t
    torus('band',R,.085,g,e,220,36,1.25)
    for s in(-1,1):
        for i in range(9):
            a=math.radians(90+s*(24+i*7.2)); h=bpy.data.objects.new('h',None); col.objects.link(h); h.parent=e
            h.location=((R+.083)*math.cos(a),(R+.083)*math.sin(a),0); h.rotation_euler=(Vector((math.cos(a),math.sin(a),0))).to_track_quat('Z','Y').to_euler()
            gem(.047,dia,h,(0,0,.012),8); torus('bez',.05,.0085,g,h,24,8)
    h=bpy.data.objects.new('h',None); col.objects.link(h); h.parent=e; h.location=(0,R+.3,0); h.rotation_euler=(math.radians(-90),0,0)
    gem(.3,ruby,h,(0,0,.02),16)
    torus('basket',.235,.017,g,h,64,12).location=(0,0,-.1); torus('b2',.13,.018,g,h,64,12).location=(0,0,-.2)
    for i in range(6):
        a=math.pi*2*(i+.5)/6; c=bpy.data.curves.new('pr','CURVE'); c.dimensions='3D'; c.bevel_depth=.022; c.bevel_resolution=5; c.use_fill_caps=True
        sp=c.splines.new('BEZIER'); pts=[(.1,-.26),(.29,-.02),(.265,.075)]; sp.bezier_points.add(2)
        for bp,(r,z) in zip(sp.bezier_points,pts): bp.co=(r*math.cos(a),r*math.sin(a),z); bp.handle_left_type=bp.handle_right_type='AUTO'
        o=bpy.data.objects.new('pr',c); col.objects.link(o); o.data.materials.append(g); o.parent=h
        ball(.03,(.262*math.cos(a),.262*math.sin(a),.08),g,h)
    for i in range(18):
        a=2*math.pi*i/18; k=bpy.data.objects.new('k',None); col.objects.link(k); k.parent=h; k.location=(.375*math.cos(a),.375*math.sin(a),-.03)
        gem(.052,dia,k,(0,0,.01),8); torus('z',.055,.008,g,k,24,8)
    torus('halo',.375,.022,g,h,96,12).location=(0,0,-.07)

def lens(p):
    b=BLACKM(); rub=mat('rub',(.012,.012,.013),0,.55); red=mat('red',(.7,.02,.015),.7,.25); inner=mat('in',(.01,.01,.012),.2,.45); wh=mat('wh',(.8,.8,.8),0,.5)
    gl=mat('gl',(.9,.96,1),0,0,trans=1,ior=1.5,film=420); gl2=mat('gl2',(.75,.85,1),0,0,trans=1,ior=1.6,film=560)
    e=root((0,.05,.92),(math.radians(80),0,math.radians(-24))); e.parent=p
    lathe('barrel',[(.60,.72),(.74,.72),(.78,.68),(.78,.47),(.80,.45),(.80,.43),(.775,.41),(.775,.1),(.80,.08),(.80,-.02),(.72,-.06),(.72,-.42),(.66,-.46),(.66,-.62),(.1,-.62)],b,e)
    lathe('redring',[(.779,.435),(.806,.435),(.806,.405),(.779,.405)],red,e,bv=.003,closed=True)
    for i in range(72):
        a=2*math.pi*i/72; k=box('kn',(.04,.042,.24),(.785*math.cos(a),.785*math.sin(a),.25),rub,e,.008,2); k.rotation_euler=(0,0,a)
    for i in range(60):
        a=2*math.pi*i/60; k=box('tick',(.004,.008 if i%5 else .012,.03 if i%5 else .055),(.801*math.cos(a),.801*math.sin(a),.035),wh,e,.0005,1); k.rotation_euler=(0,0,a)
    prof=[(.60,.72)]
    for i in range(7): r=.6-.032*i; z=.72-.05*(i+1); prof+=[(r,z),(r-.032,z)]
    prof+=[(.34,.0),(.3,-.1)]; lathe('steps',prof,inner,e,bv=.003)
    def cap(R,h,z,m,flip=1,n=20):
        S=(R*R+h*h)/(2*h); pr=[(0,z+flip*h)]
        for i in range(1,n+1):
            r=R*i/n; pr.append((r,z+flip*(math.sqrt(S*S-r*r)-(S-h))))
        pr+=[(R,z-.05),(0,z-.05)]; lathe('cap',pr,m,e,n=128,bv=0)
    cap(.575,.17,.55,gl); cap(.36,.12,.2,gl2); cap(.27,.09,.02,gl)
    bl=mat('bl',(.03,.03,.034),.8,.3)
    for i in range(9):
        a=2*math.pi*i/9; r1,r2=.13,.42
        v=[(r1*math.cos(a),r1*math.sin(a),0),(r1*math.cos(a+.72),r1*math.sin(a+.72),.012),(r2*math.cos(a+1.15),r2*math.sin(a+1.15),.012),(r2*math.cos(a+.1),r2*math.sin(a+.1),0)]
        o=obj('blade',v,[(0,1,2,3)],bl,e,False); o.location=(0,0,-.1)
    s=lathe('sensor',[(0,-.3),(.3,-.3)],mat('sen',(.05,.1,.5),0,.4,emit=(.05,.22,1),es=5),e,bv=0)

def pole(p):
    ch=CHROME(); glass=mat('pg',(1,1,1),0,0,trans=1,ior=1.12)
    m=bpy.data.materials.new('stripe'); m.use_nodes=True; nt=m.node_tree; N=nt.nodes; L=nt.links; b=N['Principled BSDF']
    tc=N.new('ShaderNodeTexCoord'); sx=N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Object'],sx.inputs[0])
    def M(op,a,bv=None):
        n=N.new('ShaderNodeMath'); n.operation=op
        for i,x in enumerate((a,bv)):
            if x is None: continue
            if isinstance(x,(int,float)): n.inputs[i].default_value=x
            else: L.new(x,n.inputs[i])
        return n.outputs[0]
    t=M('FRACT',M('ADD',M('DIVIDE',M('ARCTAN2',sx.outputs[1],sx.outputs[0]),2*math.pi),M('MULTIPLY',sx.outputs[2],1.25)))
    r=N.new('ShaderNodeValToRGB'); r.color_ramp.interpolation='CONSTANT'; cr=r.color_ramp.elements; cr[0].position=0; cr[0].color=(.9,.86,.8,1); cr[1].position=.25; cr[1].color=(.55,.01,.06,1)
    for q,c in((.5,(.9,.86,.8,1)),(.75,(.12,.015,.16,1))): x=cr.new(q); x.color=c
    L.new(t,r.inputs[0]); L.new(r.outputs[0],b.inputs['Base Color']); L.new(r.outputs[0],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=.55; b.inputs['Roughness'].default_value=.3
    lathe('core',[(0,.42),(.255,.42),(.255,1.52),(0,1.52)],m,p,bv=0)
    lathe('glass',[(.33,.4),(.33,1.54),(.315,1.54),(.315,.4)],glass,p,bv=0,closed=True)
    lathe('base',[(0,0),(.40,0),(.42,.03),(.42,.07),(.36,.11),(.24,.16),(.2,.22),(.24,.27),(.37,.31),(.39,.33),(.39,.40),(.36,.43),(0,.43)],ch,p)
    lathe('top',[(0,1.51),(.36,1.51),(.39,1.54),(.39,1.61),(.37,1.64),(.30,1.68),(.29,1.71),(.27,1.80),(.21,1.88),(.12,1.93),(.05,1.95),(.045,1.98),(0,1.98)],ch,p)
    ball(.085,(0,0,2.04),ch,p)

def slabs(p):
    g=mat('sg',(.03,.16,.12),0,.06,trans=.75,ior=1.45,coat=.5); lit=mat('lit',(.1,.9,.6),0,.4,emit=(.08,1,.55),es=9); st=mat('st',(.62,.64,.64),1,.24); dk=BLACKM()
    e=root((0,0,0),(0,0,math.radians(28))); e.parent=p
    for i in range(4):
        z=.14+i*.27; k=box('slab',(1.45,1.45,.17),(0,0,z),g,e,.05,6); k.rotation_euler=(0,0,math.radians((i-1.5)*5))
        if i<3: l=box('line',(1.12,1.12,.012),(0,0,z+.135),lit,e,.004,2); l.rotation_euler=k.rotation_euler
    q=root((0,0,1.07)); q.parent=e
    lathe('seat',[(0,0),(.54,0),(.56,.02),(.56,.07),(.53,.09),(.47,.09),(.46,.05),(0,.05)],dk,q)
    lathe('glow',[(.415,.055),(.455,.055),(.455,.085),(.415,.085)],lit,q,bv=.003,closed=True)
    lathe('btn',[(0,.05),(.405,.05),(.405,.25),(.385,.275),(.34,.28),(.16,.262),(0,.255)],st,q,bv=.008)

def insul(p):
    por=mat('por',(.055,.018,.010),0,.12,coat=1); ir=mat('ir',(.12,.10,.09),1,.42); hot=mat('hot',(1,.2,.02),0,.5,emit=(1,.17,.02),es=26)
    lathe('foot',[(0,0),(.46,0),(.48,.03),(.48,.1),(.3,.14),(.2,.2),(.2,.26),(0,.26)],ir,p)
    for i in range(5):
        z=.27+i*.29; R=.54
        lathe('disc',[(.13,z),(.17,z+.03),(R*.55,z+.035),(R*.62,z+.005),(R*.75,z+.04),(R*.84,z+.01),(R,z+.035),(R+.012,z+.055),(R*.96,z+.085),(R*.6,z+.13),(.26,z+.18),(.18,z+.22),(.13,z+.22)],por,p,bv=.004)
        lathe('hot',[(.11,z+.215),(.142,z+.215),(.142,z+.295),(.11,z+.295)],hot,p,bv=0)
    lathe('head',[(0,1.70),(.2,1.70),(.22,1.73),(.22,1.84),(.12,1.88),(.12,1.94),(0,1.94)],ir,p)
    torus('eye',.12,.035,ir,p,64,16).location=(0,0,2.04); bpy.data.objects[[o.name for o in p.children if o.name.startswith('eye')][-1]].rotation_euler=(math.radians(90),0,.3)
    for i in range(46):
        a=random.uniform(0,6.28); r=random.uniform(.35,1.05); ball(random.choice((.003,.004,.005,.007)),(r*math.cos(a),r*math.sin(a),random.uniform(.1,2.3)),hot,p)

fl=mat('floor',(.012,.011,.011),0,.16,coat=0)
floor=box('floorbox',(60,60,.2),(0,0,-.1),fl,None,.001,1)
nofloor=bpy.data.collections.new('nofloor')
def skip_floor(l):
    l.light_linking.receiver_collection=nofloor; return l
P={'swarnanjali-jewels':(ring,(1,.62,.32),(1,.78,.5)),'lam360':(lens,(.12,.32,1),(.75,.86,1)),'fastque':(pole,(1,.12,.45),(1,.86,.82)),'irish':(slabs,(.1,1,.6),(.85,1,.95)),'ashengrid':(insul,(1,.26,.05),(1,.75,.58))}
def lights(x,rim,key,k=1):
    area((x-2.0,-2.2,3.6),(x,0,.9),1.6,150*k,key); area((x+1.9,1.9,2.3),(x,0,1),.9,260*k,rim,2.2); area((x-1.9,1.7,1.3),(x,0,1),.5,120*k,rim,2.4); area((x+1.7,-3.0,1.5),(x,0,.9),.5,34*k,(1,1,1),2.6); area((x,-.4,4.4),(x,0,.8),1.4,95*k,key)
cam=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',cam); col.objects.link(co); sc.camera=co
if what=='lineup':
    order=['fastque','irish','lam360','ashengrid','swarnanjali-jewels']
    pos=[(-4.1,.5),(-2.05,-.1),(0,-.55),(2.1,-.1),(4.1,.35)]
    for n,(x,y) in zip(order,pos):
        fn,rim,key=P[n]; r=root((x,y,0)); fn(r)
        if n.startswith('swarn'): r.rotation_euler=(0,0,math.radians(-28)); r.scale=(1.08,)*3
        area((x-.9,y-2.0,3.4),(x,y,.9),1.1,85,key); area((x+.55,y+1.9,2.5),(x,y,1),.8,190,rim,1.8); area((x-1.0,y+1.6,1.0),(x,y,.9),.4,60,rim,2)
    area((0,-6,3.2),(0,0,.8),7,60,(1,.95,.9),.6)
    co.location=(0,-12.2,1.75); tgt=Vector((.1,0,.98)); cam.lens=43; cam.dof.use_dof=True; cam.dof.focus_distance=11.7; cam.dof.aperture_fstop=1.2
else:
    fn,rim,key=P[what]; r=root(); fn(r); lights(0,rim,key)
    if what=='swarnanjali-jewels': r.rotation_euler=(0,0,math.radians(-28)); r.scale=(1.12,)*3
    if what=='lam360': r.scale=(1.05,)*3
    co.location=(0,-7.4,1.75); tgt=Vector((0,0,.98)); cam.lens=82 if W<=H else 70
nofloor.objects.link(floor)
nofloor.collection_objects[0].light_linking.link_state='EXCLUDE'
for o in list(col.objects):
    if o.type=='LIGHT': skip_floor(o)
glow=area((0,2.2,3.2),(0,.6,0),1.2,26 if what!='lineup' else 0,P[what][1] if what!='lineup' else (1,1,1)); glow.visible_glossy=False
co.rotation_euler=(tgt-co.location).to_track_quat('-Z','Y').to_euler()
bpy.ops.render.render(write_still=True); print('DONE',what)
