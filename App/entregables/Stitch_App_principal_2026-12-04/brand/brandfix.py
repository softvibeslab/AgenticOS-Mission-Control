# Deterministic brand enforcement for Stitch HTML: maps every Tailwind color token to the AgenticOS Brand Book v1.0 palette.
import re,sys,json
NEGRO,GRAFITO,GRAFITO_HI,ACERO,NIEBLA,BLANCO="#070B0B","#111817","#17211E","#25302E","#8E9C98","#F5F7F4"
VERDE,MENTA,CRISTAL,ESMERALDA,BOSQUE="#2EF59B","#82E596","#C3F7E6","#0B7A4B","#0E3B2A"
WARN,ERR,OUT_STRONG="#F5C76B","#FF8B8B","#667D74"
M={
 "background":NEGRO,"surface":NEGRO,"surface-dim":NEGRO,"surface-bright":ACERO,"surface-container-lowest":NEGRO,
 "surface-container-low":GRAFITO,"surface-container":GRAFITO,"surface-container-high":GRAFITO_HI,"surface-container-highest":ACERO,
 "surface-variant":ACERO,"on-background":BLANCO,"on-surface":BLANCO,"on-surface-variant":NIEBLA,"inverse-surface":BLANCO,
 "inverse-on-surface":NEGRO,"outline":ACERO,"outline-variant":ACERO,"outline-strong":OUT_STRONG,
 "primary":VERDE,"on-primary":NEGRO,"primary-container":VERDE,"on-primary-container":NEGRO,"primary-fixed":MENTA,
 "primary-fixed-dim":VERDE,"on-primary-fixed":NEGRO,"on-primary-fixed-variant":BOSQUE,"inverse-primary":ESMERALDA,"surface-tint":VERDE,
 "secondary":CRISTAL,"on-secondary":NEGRO,"secondary-container":BOSQUE,"on-secondary-container":CRISTAL,"secondary-fixed":CRISTAL,
 "secondary-fixed-dim":CRISTAL,"on-secondary-fixed":NEGRO,"on-secondary-fixed-variant":BOSQUE,
 "tertiary":MENTA,"on-tertiary":NEGRO,"tertiary-container":BOSQUE,"on-tertiary-container":MENTA,"tertiary-fixed":MENTA,
 "tertiary-fixed-dim":MENTA,"on-tertiary-fixed":NEGRO,"on-tertiary-fixed-variant":BOSQUE,
 "error":ERR,"on-error":NEGRO,"error-container":"#3A1414","on-error-container":ERR,"warning":WARN,"success":VERDE,
 "forest":BOSQUE,"mint":MENTA,"cristal":CRISTAL,
 "light-surface":BLANCO,"light-surface-container":"#FFFFFF","light-on-surface":NEGRO,"light-on-surface-variant":"#52635B",
 "light-primary":ESMERALDA,"light-on-primary":BLANCO,
 # Radio warm subtheme is scoped to Radio views only -> neutralised in main-app screens
 "radio-surface":NEGRO,"radio-surface-container":BOSQUE,"radio-primary":VERDE,"radio-on-primary":NEGRO,"radio-accent":MENTA,
 "radio-on-surface":BLANCO,"radio-on-surface-variant":CRISTAL,"radio-outline":ACERO,
}
src,dst,kind=sys.argv[1],sys.argv[2],sys.argv[3]
h=open(src).read()
m=re.search(r'("colors"\s*:\s*\{)(.*?)(\})',h,re.S)
body=m.group(2); unknown=[]
def rep(mm):
    k=mm.group(1)
    if k in M: return f'"{k}": "{M[k]}"'
    unknown.append(k); return mm.group(0)
body=re.sub(r'"([a-z0-9_-]+)"\s*:\s*"#[0-9A-Fa-f]{3,8}"',rep,body)
h=h[:m.start(2)]+body+h[m.end(2):]
# stray hex outside config (arbitrary values / inline styles) -> nearest brand
for bad,good in {"#d1ffde":VERDE,"#00e38c":VERDE,"#dbe5db":BLANCO,"#0d150f":NEGRO,"#9ed1c1":CRISTAL,"#2e3730":ACERO}.items():
    h=re.sub(bad,good,h,flags=re.I)
# any remaining off-brand hex -> nearest brand color (official Google sign-in button colors are allowed)
BRAND=[NEGRO,GRAFITO,GRAFITO_HI,ACERO,NIEBLA,BLANCO,VERDE,MENTA,CRISTAL,ESMERALDA,BOSQUE,WARN,ERR,OUT_STRONG,"#FFFFFF","#52635B","#3A1414"]
GOOGLE={"#4285F4","#34A853","#FBBC05","#EA4335","#1F1F1F","#3C4043","#747775","#DADCE0","#5F6368","#202124","#1A73E8"}
def rgb(x): return tuple(int(x[i:i+2],16) for i in (1,3,5))
def nearest(x):
    r=rgb(x); return min(BRAND,key=lambda b:sum((a-c)**2 for a,c in zip(r,rgb(b))))
fixed={}
def fixhex(mm):
    x=mm.group(0).upper()
    if x in {b.upper() for b in BRAND} or x in GOOGLE: return mm.group(0)
    n=nearest(x); fixed[x]=n; return n
h=re.sub(r"#[0-9A-Fa-f]{6}\b",fixhex,h)
if fixed: print("nearest-mapped:",fixed)
if kind=="desktop":
    # sidebar divider spans full page height in full-page captures
    h=h.replace("</head>","<style>@media (min-width:768px){body{background-image:linear-gradient(#25302E,#25302E);background-size:1px 100%;background-position:239px 0;background-repeat:no-repeat}}</style></head>",1)
open(dst,"w").write(h)
print("unknown tokens left:",unknown)
