# Genera los documentos PDF en pdf/ a partir de src/. Requiere Node.js y: pip install playwright && playwright install chromium
import json,html,asyncio,base64,os,subprocess
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LOGO='data:image/png;base64,'+base64.b64encode(open(os.path.join(ROOT,'logo-full.png'),'rb').read()).decode()
NODE=r'''global.window={};global.M=[];global.X={};global.Q2={};const fs=require('fs');let c='';
for(const f of ['m0','m1','m2','m3','m4','m5','m6','m7','m8','m9','x1','x2','x3','x4','x5','x6','x7','x8','casos1','casos2','casos3','casos_apply','ref'])c+=fs.readFileSync('src/'+f+'.js','utf8')+'\n';
c+='global.GLOS=GLOS;global.BIB=BIB;';eval(c);
process.stdout.write(JSON.stringify({M:M.map(m=>({...m,l:m.l.map(l=>({...l,b:l.b+(X[l.id]||'')})),q:[]})),GLOS,BIB}))'''
from playwright.async_api import async_playwright
D=json.loads(subprocess.check_output(['node','-e',NODE],cwd=ROOT))
CSS="""@page{size:A4;margin:22mm 20mm 22mm 20mm}@page :first{margin:0}
body{margin:0;font:11pt/1.6 Manrope,Poppins,'Helvetica Neue',Arial,sans-serif;color:#1b1640}
h1{font-size:30pt;line-height:1.1;margin:0 0 10pt}h2{font-size:20pt;color:#1e1e1e;font-style:italic;margin:0 0 8pt;page-break-before:always}h3{font-size:13pt;color:#d81f1f;margin:16pt 0 4pt;page-break-after:avoid}
p{margin:0 0 8pt;text-align:justify}.ej{background:#f4f1f1;border-left:4pt solid #ff3131;padding:8pt 10pt;margin:10pt 0;page-break-inside:avoid}
.cover{height:297mm;background:#000;color:#fff;padding:30mm 20mm;box-sizing:border-box;margin:0;page-break-after:always;display:flex;flex-direction:column;justify-content:flex-end;gap:10pt}
.cover h1{font-size:38pt;color:#d6dcdc;text-transform:uppercase;font-weight:800;border-bottom:6pt solid #ff3131;padding-bottom:8pt}.cover p{color:#d6dcdc;font-size:13pt;text-align:left}.cover .k{font-size:11pt;color:#ff3131;letter-spacing:.02em}
.toc{page-break-after:always}.mh+h2{page-break-before:avoid;margin-top:14pt}.toc li{margin:3pt 0}.mh{page-break-before:always;border-bottom:3pt solid #ff3131;padding-bottom:8pt;margin-bottom:12pt}.mh h1{color:#1e1e1e}
.q{page-break-inside:avoid;margin:0 0 10pt;padding:8pt 10pt;border:1pt solid #ddd6f7;border-radius:6pt}.q ol{margin:4pt 0 4pt 18pt;padding:0}.q .s{font-size:10pt;color:#0f6b31}
.g{margin:0 0 5pt}.g b{color:#1e1e1e}a{color:#1e1e1e;word-break:break-all}.note{font-size:9.5pt;color:#5a5480}"""
L="ABCD"
def module(m,i,lessons_h2=True):
    s=f'<div class="mh"><div class="note">Módulo {i}</div><h1>{html.escape(m["t"])}</h1><p>{html.escape(m["d"])}</p></div>'
    for j,l in enumerate(m["l"]):
        s+=f'<h2>{i}.{j+1} {html.escape(l["t"])}</h2>{l["b"]}'
    return s
def cover(t,sub):
    return f'<div class="cover"><img src="{LOGO}" style="width:230px;margin:0 0 auto"><h1>{html.escape(t)}</h1><p>{html.escape(sub)}</p><p class="k">Edición diciembre de 2026 · Material formativo de uso personal</p></div>'
def doc(b):return f'<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,800;1,800&family=Manrope:wght@400;800&display=swap" rel="stylesheet"><style>{CSS}</style></head><body>{b}</body></html>'
books={}
for i,m in enumerate(D["M"]):
    toc='<div class="toc"><h1 style="color:#1e1e1e">Contenido</h1><ol>'+''.join(f'<li>{html.escape(l["t"])}</li>' for l in m["l"])+'</ol></div>'
    books[m["id"]]=doc(cover(f'Módulo {i}. {m["t"]}',m["d"])+toc+module(m,i))
toc='<div class="toc"><h1 style="color:#1e1e1e">Contenido</h1><ol start="0">'+''.join(f'<li>{html.escape(m["t"])}<ol>'+''.join(f'<li>{html.escape(l["t"])}</li>' for l in m["l"])+'</ol></li>' for m in D["M"])+'</ol><p>Glosario · Bibliografía y fuentes oficiales</p></div>'
glos='<h2>Glosario</h2>'+''.join(f'<p class="g"><b>{html.escape(a)}</b>: {html.escape(b)}</p>' for a,b in D["GLOS"])
bib='<h2>Bibliografía y fuentes oficiales</h2><p class="note">Comprueba siempre la versión vigente de cada documento.</p>'+''.join(f'<h3>{html.escape(s)}</h3>'+''.join(f'<p><b>{html.escape(t)}</b>. {html.escape(d)}<br><a href="{u}">{u}</a></p>' for t,u,d in it) for s,it in D["BIB"])
books["glosario"]=doc(cover("Glosario de términos","Términos y siglas de la inteligencia artificial en la industria farmacéutica.")+glos.replace("<h2>","<h2 style=\"page-break-before:avoid\">",1))
books["curso-completo"]=doc(cover("Máster autodidacta en IA para la industria farmacéutica","Curso completo: diez módulos de formación, glosario y bibliografía oficial.")+toc+''.join(module(m,i) for i,m in enumerate(D["M"]))+glos+bib)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page()
        for k,h in books.items():
            await pg.set_content(h,wait_until="load");await pg.wait_for_timeout(300)
            await pg.pdf(path=os.path.join(ROOT,"pdf",f"{k}.pdf"),format="A4",print_background=True,display_header_footer=True,header_template="<span></span>",footer_template='<div style="font-size:8pt;color:#777;width:100%;text-align:center;font-family:Arial">© 2026 NexoraX Campus IA Pharma. Todos los derechos reservados. · <span class="pageNumber"></span> / <span class="totalPages"></span></div>',prefer_css_page_size=True)
        await b.close()
asyncio.run(main())
