import os
D='/Users/mattia/Lavoro/progetti/emi/sito-emi/scheletro'
HEAD='''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{t}</title><meta name="description" content="{d}"><meta name="robots" content="noindex">
<meta property="og:title" content="{t}"><meta property="og:description" content="{d}"><meta property="og:image" content="../img/filato-ciotola-blu.jpg">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Carlito:ital,wght@0,400;0,700;1,400&family=Inter+Tight:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&family=IBM+Plex+Mono:wght@400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/style.css?v=202611251834"><link rel="stylesheet" href="css/tema-test3.css?v=202611251834"><link rel="stylesheet" href="css/animazioni.css?v=202611251834"></head>
<body data-pagina="{p}" data-sezione="{s}">
<main>
{body}
</main>
<script src="js/contenuti.js?v=202611251834"></script><script src="js/sito.js?v=202611251834"></script><script src="js/animazioni.js?v=202611251834"></script><script src="js/laguna.js?v=202611251834"></script>
</body></html>
'''
def bc(*l):
    out=[]
    for n,h in l: out.append(f'<a href="{h}">{n}</a>' if h else f'<b>{n}</b>')
    return '<nav class="briciole wrap">'+'<span>/</span>'.join(out)+'</nav>'
def hero(occ,tit,lead,foto=None,macchia=False):
    t=f'<span class="macchia">{tit}</span>' if macchia else tit
    f=f'<div class="hero-foto"><img src="../img/{foto}" alt=""></div>' if foto else ''
    return f'<section class="hero"><div class="wrap"><p class="occhiello">{occ}</p><h1>{t}</h1><p class="lead">{lead}</p>{f}</div></section>'
def sez(occ,tit,inner,link=None):
    l=f'<a class="vai" href="{link[1]}">{link[0]}</a>' if link else ''
    return f'<section class="sez"><div class="wrap"><div class="sez-testa"><div><p class="occhiello">{occ}</p><h2>{tit}</h2></div>{l}</div>{inner}</div></section>'
B='<p class="bozza" style="margin-top:12px">{}</p>'.format

pagine={}

pagine['index.html']=('Emi BioLab · Independent Design & Research Practice','Emi BioLab is an independent design and research practice in Venice exploring matter through experimentation.','home','',"""
<div class="home wrap">
  <section class="home-alto">
    <div class="home-testo">
      <p class="occhiello">Independent Design &amp; Research Practice · Venice</p>
      <h1>Emi BioLab</h1>
      <p class="lead">Exploring matter through experimentation, developing knowledge and new design possibilities.</p>
      <div data-prossimo class="prossimo"></div>
    </div>
    <div class="hero-foto"><img src="../img/mani-filato.jpg" alt="Main visual · image or video of matter transforming"></div>
  </section>
  <nav class="home-porte" aria-label="Three directions">
    <a class="porta" href="education.html"><div class="foto"><img src="../img/mani-ciotola.jpg" alt="Education visual"></div><div class="riga"><div><span class="num">01</span><div class="titolo">Education</div><p>Workshops, courses, future School.</p></div><span class="vai">Explore →</span></div></a>
    <a class="porta" href="research.html"><div class="foto"><img src="../img/laguna-ramo-luce.jpg" alt="Research visual"></div><div class="riga"><div><span class="num">02</span><div class="titolo">Research</div><p>Methodology, research areas, material archive.</p></div><span class="vai">Explore →</span></div></a>
    <a class="porta" href="projects.html"><div class="foto"><img src="../img/dowsing.jpg" alt="Projects visual"></div><div class="riga"><div><span class="num">03</span><div class="titolo">Projects</div><p>Independent work and collaborations.</p></div><span class="vai">Explore →</span></div></a>
  </nav>
  <section class="home-striscia">
    <a href="about.html" class="striscia-fondatrice"><div class="mini"><img src="../img/ritratto-berlino.jpg" alt="Portrait"></div><div><b>Carola Emanuela Godja</b><span>Designer &amp; Researcher · Founder · MA Iuav · TEDxVenezia speaker</span></div><span class="vai">About →</span></a>
    <a href="entry.html?e=ALG-014" class="striscia-voce"><span class="occhiello">Selected exploration</span><b>ALG-014 · Continuous filament</b><span class="vai">View →</span></a>
    <div class="striscia-voce"><span class="occhiello">Selected affiliations</span><span class="nomi-riga">TEDxVenezia · Iuav · Ocean Space / TBA21 · Bevilacqua La Masa · UIUC</span></div>
  </section>
</div>
""")

pagine['education.html']=('Education · Emi BioLab','Workshops, online courses and the future Emi BioLab School: learn to understand materials, not just follow a recipe.','','education',
bc(('Education',None))+hero('Education','Learn to read a material.','Not a recipe to follow, but a way to understand matter and build your own experimental practice.','mani-ciotola.jpg',True)+
sez('Educational approach','How Emi BioLab teaches','<div class="percorso"><span>Observation</span><span>Understanding</span><span>Experimentation</span><span>Autonomy</span></div><p style="margin-top:28px;max-width:720px">For designers, artists, students and curious makers. No lab needed: most of the work starts in a kitchen.</p>'+B('Approach text to write with Emi.'))+
sez('Learning formats','Two ways to learn','''<div class="g2"><a class="porta" href="workshops.html"><div class="foto larga"><img src="../img/mani-filato.jpg" alt="" loading="lazy"></div><div class="riga"><div><div class="titolo">Workshops</div><p>Live sessions, online and in person, with Emi.</p></div><span class="vai">Explore →</span></div></a>
<a class="porta" href="courses.html"><div class="foto larga"><img src="../img/miscela-ciotola.jpg" alt="" loading="lazy"></div><div class="riga"><div><div class="titolo">Online courses</div><p>Self-paced lessons to go deeper, at your own rhythm.</p></div><span class="vai">Explore →</span></div></a></div>''')+
sez('Featured workshops','Upcoming','<div class="g2" data-lista="workshops"></div>',('All workshops →','workshops.html'))+
sez('Featured courses','Self-paced','<div class="g2" data-lista="corsi"></div>',('All courses →','courses.html'))+
sez('Future education','Emi BioLab School','<p class="lead">A school for material experimentation and biodesign, with biomaterials as the first learning path. Opening 2027.</p><div class="bottoni"><a class="btn rosa" href="school.html">Read more →</a></div>'+B('Hidden from the menu until the school is ready.')))

pagine['workshops.html']=('Workshops · Emi BioLab','Live workshops with Emi BioLab, online and in Venice: alginate yarn, biomaterials and textile experimentation.','','education',
bc(('Education','education.html'),('Workshops',None))+hero('Workshops','Make it with your hands.','Live sessions where you prepare, test and understand the material together with Emi.','mani-filato.jpg',True)+
sez('About the workshops','What you can learn','<ul class="punti"><li>How a material changes from liquid to gel to solid</li><li>How to prepare and adjust mixtures at home</li><li>How to read failures and make them useful</li><li>How to document your own experiments</li></ul>')+
sez('Formats','Online and in person','<div class="g2"><div><h3>Online · live</h3><p>90 minutes on Google Meet. You work from home with simple tools.</p></div><div><h3>In person · Venice</h3><p>Small groups at the table, with all materials ready.</p>'+B('Dates and price to confirm.')+'</div></div>')+
sez('Upcoming workshops','Next dates','<div class="g2" data-lista="workshops"></div>')+
sez('Previous workshops','Selected archive','<ul class="righe" data-lista="passati"></ul>')+
sez('General information','Before you book','''<div class="g2"><div><h3>Materials &amp; tools</h3><p>Basic kitchen tools and a few simple ingredients. The full list arrives after booking.</p><h3 style="margin-top:24px">Level</h3><p>Beginner friendly unless stated.</p></div><div>
<details class="faq"><summary>Do I need a lab?</summary><p>No. Most of what we use is already in your kitchen.</p></details>
<details class="faq"><summary>How do I receive the link?</summary><p>The Google Meet link arrives the day before.</p></details>
<details class="faq"><summary>Can institutions book a private workshop?</summary><p>Yes, write from the Contact page.</p></details></div></div>'''))

pagine['workshop.html']=('Workshop · Emi BioLab','Live workshop with Emi BioLab.','workshop','education','')
pagine['courses.html']=('Online courses · Emi BioLab','Self-paced online courses by Emi BioLab on biomaterials and textile experimentation.','','education',
bc(('Education','education.html'),('Online courses',None))+hero('Online courses','At your own rhythm.','Live workshops are a shared moment. Courses are self-paced: you go deeper, step by step, whenever you want.',None,True)+
sez('Course catalogue','Available courses','<div class="g2" data-lista="corsi"></div>'+B('Example courses: titles and contents to define with Emi.'))+
sez('Learning paths','Where to start','<div class="percorso"><span>Live workshop</span><span>Alginate Foundations</span><span>From Thread to Textile</span></div>')+
sez('FAQ','Questions','<details class="faq"><summary>How long do I keep access?</summary><p class="bozza">To define.</p></details><details class="faq"><summary>Is there a certificate?</summary><p class="bozza">To define.</p></details>'))
pagine['course.html']=('Course · Emi BioLab','Online course by Emi BioLab.','course','education','')
pagine['school.html']=('Emi BioLab School','The future school of Emi BioLab for material experimentation and biodesign.','','education',
bc(('Education','education.html'),('School',None))+hero('Coming 2027','Emi BioLab School','A school for material experimentation and biodesign. Broader than biomaterials, starting from them.','laguna-mani-ramo.jpg',True)+
sez('Vision','Learning by making','<p class="bozza">Educational philosophy to write with Emi.</p>')+
sez('Learning areas','What you will study','<div class="g4"><h3>Material experimentation</h3><h3>Biodesign</h3><h3>Biomaterials</h3><h3>Textile research</h3></div>')+
sez('Programmes · Guest teachers · Community','In preparation','<p class="bozza">Visible only when the school is ready.</p><div class="bottoni"><a class="btn" href="contact.html">Join the waitlist →</a></div>'))

pagine['research.html']=('Research · Emi BioLab','Ongoing material research by Emi BioLab: methodology, research areas and material archive, from the Venice Lagoon.','','research',
bc(('Research',None))+hero('Research','An open investigation.','Research through design on how matter takes form, dries, resists and keeps a trace of water, salts and time. Ongoing, never finished.','laguna-ramo-luce.jpg',True)+
sez('Situated context','The Venice Lagoon','<div class="g2"><p class="lead">The lagoon is where the questions start: water, salinity, algae at the edge of the canals drying in the sun.</p><div class="porta"><div class="foto larga"><img src="../img/laguna-mani-ramo.jpg" alt="Lagoon" loading="lazy"></div></div></div>')+
sez('Approach &amp; methodology','Thinking through the hands','<div class="percorso"><span>Formulation</span><span>Experimentation</span><span>Observation</span><span>Documentation</span></div>',('Approach &amp; methodology →','approach.html'))+
sez('Research areas','Open territories','<div class="g3" data-lista="aree"></div>',('All areas →','areas.html'))+
sez('Selected investigations','From the archive','<div class="g3" data-lista="archivio" data-max="3"></div>',('Explore archive →','archive.html'))+
sez('Related projects','Research takes form','<div class="g3" data-lista="progetti" data-max="3"></div>',('All projects →','projects.html')))

pagine['approach.html']=('Approach & Methodology · Emi BioLab','How Emi BioLab investigates matter: research through design, observation, experimental parameters and documentation.','','research',
bc(('Research','research.html'),('Approach &amp; Methodology',None))+hero('Approach &amp; Methodology','How we investigate matter.','The material is not a passive resource. It answers: to water, to time, to the gesture.',None,True)+
sez('Research principles','Five principles','<ul class="righe"><li><span class="anno">01</span><b>Research through design</b><span></span></li><li><span class="anno">02</span><b>Material agency</b><span></span></li><li><span class="anno">03</span><b>Observation</b><span></span></li><li><span class="anno">04</span><b>Experimentation</b><span></span></li><li><span class="anno">05</span><b>Iteration</b><span></span></li></ul>'+B('One short paragraph each, to write with Emi.'))+
sez('Experimental parameters','What changes the result','<div class="g4" style="grid-template-columns:repeat(5,1fr)"><h3>Water</h3><h3>Time</h3><h3>Humidity</h3><h3>Salinity</h3><h3>Temperature</h3></div>')+
sez('Process','From mixture to record','<div class="percorso"><span>Formulation</span><span>Experimentation</span><span>Observation</span><span>Documentation</span></div>')+
sez('Visual documentation','In the studio','<div class="g3"><div class="porta"><div class="foto"><img src="../img/miscela-ciotola.jpg" alt="" loading="lazy"></div></div><div class="porta"><div class="foto"><img src="../img/filato-ciotola-blu.jpg" alt="" loading="lazy"></div></div><div class="porta"><div class="foto"><img src="../img/filato-perlato.jpg" alt="" loading="lazy"></div></div></div>'))

pagine['areas.html']=('Research Areas · Emi BioLab','The open research areas of Emi BioLab: algae-based materials, alginate, textile structures, material behaviour, situated research.','','research',
bc(('Research','research.html'),('Research Areas',None))+hero('Research Areas','Open territories.','Flexible categories that will change as the research does.',None,True)+
sez('Areas','Six directions','<div class="g3" data-lista="aree"></div>')+
sez('Related projects','Applications','<div class="g3" data-lista="progetti" data-max="3"></div>'))

pagine['archive.html']=('Material Archive · Emi BioLab','A visual and technical archive of materials, experiments and processes by Emi BioLab.','','research',
bc(('Research','research.html'),('Material Archive',None))+hero('Material Archive','A record of matter.','Samples, filaments, tests and processes. Some entries are documented, many are still open.',None,True)+
'<section class="sez" style="padding-top:0;border:0"><div class="wrap"><div class="filtri" data-filtri></div><p class="occhiello" data-conta></p><div class="g3" data-archivio></div>'+B('Example entries. Emi decides in the CRM what is public, including composition.')+'</div></section>')
pagine['entry.html']=('Material entry · Emi BioLab','Material archive entry.','entry','research','')

pagine['projects.html']=('Projects · Emi BioLab','Independent projects, collaborations, installations and material applications by Emi BioLab.','','projects',
bc(('Projects',None))+hero('Projects','Research takes form.','Independent work, collaborations with artists and institutions, installations and applications.',None,True)+
'<section class="sez" style="padding-top:0;border:0"><div class="wrap"><div class="filtri" data-filtri-p></div><div class="g3" data-progetti></div></div></section>')
pagine['project.html']=('Project · Emi BioLab','Project by Emi BioLab.','project','projects','')

pagine['about.html']=('About · Emi BioLab · Carola Emanuela Godja','Emi BioLab is an independent design and research practice founded by Carola Emanuela Godja, designer and researcher in Venice.','','about',
bc(('About',None))+hero('About','Emi BioLab','An independent design and research practice in Venice, exploring matter through experimentation. Education, research and projects are three sides of the same practice.','ocean-space-sala.jpg',True)+
sez('The practice','One practice, three directions','<div class="g3"><div><h3>Education</h3><p>Sharing knowledge and teaching material experimentation.</p></div><div><h3>Research</h3><p>Independent, ongoing material research.</p></div><div><h3>Projects</h3><p>Collaborations, artistic projects and partnerships.</p></div></div>')+
'''<section class="sez"><div class="wrap fondatrice"><div class="ritratto"><img src="../img/ritratto-berlino.jpg" alt="Carola Emanuela Godja" loading="lazy"></div>
<div><p class="occhiello">Founder</p><h2>Carola Emanuela Godja</h2><p class="muto" style="margin-top:8px">Designer &amp; Researcher · Founder of Emi BioLab</p>
<p style="margin-top:20px">She found her way into design through her hands and a material that transforms. A first degree in Fine Arts with a thesis on plant intelligence, then an MA in Fashion at Iuav University of Venice, where seminars on living materials led her to algae-based biopolymers.</p>
<p>Her first threads dried stiff and brittle, like algae at the edge of the lagoon. Understanding that failure is where the research began.</p><p class="bozza">Biography to review with Emi.</p>
<div class="bottoni"><a class="btn" href="#">Download CV (PDF)</a></div></div></div></section>'''+
sez('Education &amp; academic background','Studies','<ul class="righe"><li><span class="anno">MA</span><b>Fashion, Iuav University of Venice</b><span class="muto piccolo">With honours</span></li><li><span class="anno">BA</span><b>Fine Arts</b><span class="bozza piccolo">Academy to add</span></li></ul>')+
sez('Selected experience','Year, role, organisation','<div data-lista="esperienze"></div>')+
sez('Logos &amp; affiliations','Selected','<div class="nomi" data-lista="nomi"></div>')+
sez('Press &amp; publications','In print','<ul class="righe"><li><span class="anno">2025</span><b>Amalgama</b><span class="muto piccolo">TBA21-Academy, Bruno Books</span></li></ul>'+B('Interviews and articles to add.'))+
sez('Vision &amp; approach','Matter is not neutral. It behaves.','<div class="g3"><div><h3>Listen to the material</h3><p>Water, salts, time and gesture are part of the result.</p></div><div><h3>Share the failures</h3><p>A practice is passed on through its mistakes, not only finished pieces.</p></div><div><h3>Keep it accessible</h3><p>Serious research with ingredients anyone can find.</p></div></div>')+
sez('Full CV','Curriculum','<div class="bottoni" style="margin-top:0"><a class="btn" href="#">Download CV (PDF)</a></div>'+B('PDF uploaded from the CRM.')))

pagine['contact.html']=('Contact · Emi BioLab','Contact Emi BioLab for workshops, research and institutional collaborations, artistic projects, brand partnerships and press.','','contact',
bc(('Contact',None))+hero('Contact','Write to us.','Tell us who you are and what you have in mind. Every message is read by Emi.',None,True)+
'''<section class="sez"><div class="wrap g2"><div><p class="occhiello">Enquiries</p><ul class="righe">
<li><span class="anno">01</span><b>Education</b><span></span></li><li><span class="anno">02</span><b>Research &amp; institutional collaborations</b><span></span></li><li><span class="anno">03</span><b>Artistic &amp; design collaborations</b><span></span></li><li><span class="anno">04</span><b>Brands &amp; industry partnerships</b><span></span></li><li><span class="anno">05</span><b>Press &amp; general enquiries</b><span></span></li></ul>
<p style="margin-top:28px"><a href="mailto:hello@emibiolab.com"><b>hello@emibiolab.com</b></a></p><p><a href="https://www.instagram.com/emibiolab/">Instagram</a></p></div>
<form class="modulo" onsubmit="event.preventDefault();this.innerHTML='<p class=lead>Thank you, message received. (demo)</p>'">
<div><label for="n">Name</label><input id="n" required></div><div><label for="e">Email</label><input id="e" type="email" required></div>
<div><label for="t">Subject</label><select id="t"><option>Education</option><option>Research &amp; institutional collaborations</option><option>Artistic &amp; design collaborations</option><option>Brands &amp; industry partnerships</option><option>Press &amp; general enquiries</option></select></div>
<div><label for="m">Message</label><textarea id="m" required></textarea></div><div><button class="btn">Send →</button></div>
<p class="bozza piccolo">Demo: messages will arrive in the CRM.</p></form></div></section>''')

for nome,(t,d,p,s,body) in pagine.items():
    open(os.path.join(D,nome),'w').write(HEAD.format(t=t,d=d,p=p,s=s,body=body))
print(len(pagine),'pagine')
