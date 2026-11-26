# Genera la variante CHIARA della palette (Mattia/Emi 26/11): bianco, grigio sporco, panna chiaro, antracite, rosa leggero nei dettagli.
# Uso: python3 css/chiara/genera.py  (dalla cartella scheletro). Rigenera css/chiara/*.css dai file originali.
import re,os
FILE=['tema-test3.css','arte.css','palette.css','intro.css','animazioni.css','workshop-processo.css']
HEX={'#0a0a09':'#F3EFE6','#1d2125':'#F3EFE6','#0d0f10':'#EDE8DD','#000':'#F3EFE6','#000000':'#F3EFE6','#141413':'#2F2F2D','#161615':'#E6E1D6',
 '#23282d':'#FFFFFF','#d5d5d0':'#2F2F2D','#f1f2f3':'#2F2F2D','#dfe2e5':'#2F2F2D','#fff':'#1E1E1C','#ffffff':'#1E1E1C',
 '#b9bec3':'#8E8A80','#8a8a85':'#8E8A80','#8b949d':'#8E8A80','#6f6f6b':'#A8A398','#c4abc0':'#E1B3D8','#25292d':'#F3EFE6',
 '#f2f1ee':'#FFFFFF','#2a2a28':'#E9E4DA','#1f1d1f':'#E2DCD0','#4a4548':'#EDE7DC','#232122':'#DCD5C8','#5a4f57':'#EFE6EA','#2b2629':'#DDD4CF','#151414':'#CFC7BA','#6b5a66':'#F0E2EC','#2a2428':'#D8CDD2','#1b1a1a':'#FAF8F3','#ebd3e5':'#F3E3EE','#6d4b66':'#8E6A86'}
RGBA={(255,255,255):(30,30,28),(213,213,208):(47,47,45),(10,10,9):(243,239,230),(29,33,37):(243,239,230),(35,40,45):(243,239,230),(236,237,234):(47,47,45),(183,198,195):(47,47,45)}
def hx(m):
  v=m.group(0);return HEX.get(v.lower(),v)
def rg(m):
  r,g,b=int(m.group(1)),int(m.group(2)),int(m.group(3));n=RGBA.get((r,g,b))
  return m.group(0) if not n else 'rgba(%d,%d,%d,%s)'%(n[0],n[1],n[2],m.group(4))
qui=os.path.dirname(os.path.abspath(__file__))
for f in FILE:
  s=open(os.path.join(qui,'..',f)).read()
  s=re.sub(r'#[0-9A-Fa-f]{6}\b|#[0-9A-Fa-f]{3}\b',hx,s)
  s=re.sub(r'rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*([\d.]+)\s*\)',rg,s)
  s=s.replace('url(../img/','url(../../img/')
  if f=='palette.css': s+='\n:root{--parola-attiva:#1E1E1C;--parola-spenta:rgba(47,47,45,.28)}\n'
  if f=='workshop-processo.css': s+='''
/* in chiaro: il viaggio al microscopio resta scuro, bottoni antracite con testo panna */
.viaggio-fisso{background:#0A0A09!important}
.viaggio-testi p:not(.tag){color:#FFFFFF!important}
.viaggio-velo{background:radial-gradient(ellipse at 50% 50%,transparent 45%,rgba(10,10,9,.65) 100%),linear-gradient(0deg,rgba(10,10,9,.55),transparent 35%)!important}
.bottone{background:#2F2F2D!important;color:#F3EFE6!important}
.bottone.piccolo{background:transparent!important;color:#2F2F2D!important;border-color:rgba(47,47,45,.35)!important}
.barra.su-chiaro .bottone{background:#2F2F2D!important}
'''
  open(os.path.join(qui,f),'w').write('/* GENERATO da genera.py: variante palette chiara. Non modificare a mano. */\n'+s)
print('ok')
