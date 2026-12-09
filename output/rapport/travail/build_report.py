from pathlib import Path
from copy import deepcopy
import re, json, hashlib, math
from zipfile import ZipFile, ZIP_DEFLATED
from lxml import etree
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from PIL import Image, ImageDraw, ImageFont

ROOT=Path('D:/PETER/locamap'); WORK=ROOT/'output/rapport/travail'; OUT=ROOT/'output/rapport/MEMOIR_LOCAMAP_AKILIMALI_SAFARI_PIERRE.docx'
REF=Path('C:/Users/Peter Akilimali/Downloads/MEMOIR_COMPLETE_REVISED (1).docx')
NS={'w':'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
with ZipFile(REF) as z:
 inventory={n:{'bytes':len(z.read(n)),'sha256':hashlib.sha256(z.read(n)).hexdigest()} for n in z.namelist()}
(WORK/'reference-inventory.json').write_text(json.dumps({'sha256':hashlib.sha256(REF.read_bytes()).hexdigest(),'parts':inventory},indent=2))

# Explanatory figures generated as ordinary document assets.
font='C:/Windows/Fonts/arial.ttf'; bold='C:/Windows/Fonts/arialbd.ttf'
def diagram(name,kind):
 im=Image.new('RGB',(1500,1050),'white'); dr=ImageDraw.Draw(im)
 def txt(x,y,text,size=27,anchor='mm',heavy=False):
  dr.multiline_text((x,y),text,font=ImageFont.truetype(bold if heavy else font,size),fill='#111111',anchor=anchor,align='center',spacing=9)
 def box(x,y,w,h,label):
  dr.rounded_rectangle((x,y,x+w,y+h),radius=12,fill='#f3f5f7',outline='#263b4d',width=3);txt(x+w/2,y+h/2,label)
 def arrow(x1,y1,x2,y2,label=None):
  dr.line((x1,y1,x2,y2),fill='#263b4d',width=3);a=math.atan2(y2-y1,x2-x1)
  dr.polygon([(x2,y2),(x2-16*math.cos(a-.5),y2-16*math.sin(a-.5)),(x2-16*math.cos(a+.5),y2-16*math.sin(a+.5))],fill='#263b4d')
  if label: txt((x1+x2)/2,(y1+y2)/2-22,label,22)
 if kind=='architecture':
  box(60,50,600,110,'Tenant and host application\nExpo · React Native · Web');box(840,50,600,110,'Administration application\nReact · Vite')
  box(60,260,600,130,'Screens → hooks and stores\nClient services · account scope');box(840,260,600,130,'Admin API client\nMFA session · role-based views')
  arrow(360,160,360,260);arrow(1140,160,1140,260)
  box(60,510,600,130,'Supabase Auth and data API\nJWT · RLS · business RPCs');box(840,510,600,130,'Authenticated Edge Functions\nAdmin · uploads · account actions')
  arrow(360,390,360,510);arrow(1140,390,1140,510);arrow(660,325,840,570,'Sensitive actions')
  box(60,810,650,140,'PostgreSQL\nProfiles · properties · bookings\nMessages · policies · audit');box(880,810,560,140,'Cloudflare R2\nPublic photographs\nPrivate identity documents')
  arrow(360,640,360,810);arrow(1060,640,620,810);arrow(1220,640,1220,810)
 elif kind=='usecases':
  rows=[('Visitor','Discover listings and map'),('Tenant','Save · request stay · message · review'),('Verified host','Manage listings · calendar · decisions'),('Accepted co-host','Supported delegated calendar actions'),('Operator with MFA','Moderate · support · publish content')]
  dr.rectangle((480,40,1440,980),outline='#263b4d',width=3)
  for i,(actor,action) in enumerate(rows):
   y=80+i*180;box(40,y,350,110,actor);dr.ellipse((540,y,1380,y+120),outline='#263b4d',width=3);txt(960,y+60,action,26);arrow(390,y+55,540,y+55)
 elif kind=='activity':
  labels=['Host saves a private DRAFT','Complete fields and photographs','Submit PENDING_REVIEW','Operator reviews host and listing','Publish ACTIVE or return DRAFT']
  for i,label in enumerate(labels):
   y=40+i*190;box(280,y,940,110,label)
   if i<4:arrow(750,y+110,750,y+190)
  txt(750,1005,'Active edits require renewed review · Incomplete drafts may be archived',25)
 elif kind=='sequence':
  xs=[130,530,950,1360];names=['Tenant','Application','SQL / database','Host']
  for x,n in zip(xs,names):
   box(x-110,30,220,85,n)
   for y in range(115,990,25):dr.line((x,y,x,y+13),fill='#999999',width=2)
  steps=[(0,1,'Select dates and guest count'),(1,2,'quote_booking'),(2,1,'Amount · days · deposit'),(0,1,'Confirm request'),(1,2,'create_booking + expected total'),(2,1,'Validated pending booking'),(3,2,'update_booking_status'),(2,3,'Authorised decision + calendar'),(1,2,'Refresh booking and availability')]
  for i,(a,b,t) in enumerate(steps):arrow(xs[a],180+i*87,xs[b],180+i*87,t)
 elif kind=='domain':
  box(530,20,440,160,'Profile\nid · public projection\nprivate contact details')
  box(40,330,430,180,'Property\nid · owner_id\nprice · location · status')
  box(550,330,400,180,'Booking\nproperty · guest · host\ndates · price · status')
  box(1040,330,420,180,'Conversation\nproperty / booking\nparticipants')
  arrow(630,180,255,330,'1 → many owned');arrow(750,180,750,330,'guest / host');arrow(970,130,1250,330,'via participants')
  arrow(470,420,550,420)
  box(40,760,430,180,'PropertyImage / CalendarDay\nproperty_id\nphoto or availability record')
  box(550,760,400,180,'Review\nproperty · booking\nauthor · rating')
  box(1040,760,420,180,'Message\nconversation_id\nsender · content · time')
  arrow(255,510,255,760,'1 → many');arrow(750,510,750,760,'eligible stay');arrow(1250,510,1250,760,'1 → many')
 im.save(WORK/f'{name}.png')
for k in ['architecture','usecases','activity','sequence','domain']:diagram(k,k)

d=Document(REF);body=d._element.body; original=list(body); cover=deepcopy(original[0]);cover_break=deepcopy(original[1]);final_sect=deepcopy(body.sectPr)
# Retain cover SDT, shapes, dimensions and formatting; patch its text nodes.
for p in cover.findall('.//' + qn('w:p')):
 if p.findall('.//' + qn('w:p')):continue
 texts=p.findall('.//' + qn('w:t')); whole=''.join(t.text or '' for t in texts)
 if not whole:continue
 new=whole.replace('JADEN KABUYA KASHONGWE','AKILIMALI SAFARI PIERRE').replace('September, 2026','November, 2026').replace('�','’')
 if 'Design and Implementation' in whole:new='Design and Implementation of a Geolocation Based Rental Platform with Host Management and Secure Reservations'
 if 'Case Study:' in whole:new='Case Study: Gisenyi, Rwanda.'
 if new!=whole:
  texts[0].text=new
  for t in texts[1:]:t.text=''
for e in list(body):body.remove(e)
body.append(cover);body.append(cover_break);body.append(final_sect)
for h in d.sections[-1].header.paragraphs: h.clear()
# Keep source styles and use explicit source-derived paragraph formatting.
def para(text='',style='Normal (Web)',size=12):
 p=d.add_paragraph(style=style);p.alignment=WD_ALIGN_PARAGRAPH.JUSTIFY
 f=p.paragraph_format;f.line_spacing=1.5;f.space_after=Pt(8);f.widow_control=True
 if text.startswith('Table:'):f.keep_with_next=True
 r=p.add_run(text);r.font.name='Times New Roman';r.font.size=Pt(size);r.font.color.rgb=RGBColor(0,0,0)
 return p
headings=[];captions=[]
def heading(text,level=1,page=False):
 p=para(text,'Heading '+str(level),14 if level==1 else 13 if level==2 else 12)
 p.alignment=WD_ALIGN_PARAGRAPH.CENTER if level==1 else WD_ALIGN_PARAGRAPH.LEFT
 p.paragraph_format.keep_with_next=True;p.paragraph_format.space_before=Pt(12);p.paragraph_format.space_after=Pt(10)
 p.paragraph_format.page_break_before=page
 for r in p.runs:r.bold=True
 headings.append((text,level,p));return p
def caption(text):
 p=para(text,'Normal',11);p.alignment=WD_ALIGN_PARAGRAPH.CENTER;p.paragraph_format.line_spacing=1.0
 p.paragraph_format.keep_with_next=False;captions.append(text);return p
def table(title,headers,rows,widths=None):
 p=para(title,'Normal',11);p.runs[0].bold=True;p.paragraph_format.keep_with_next=True;captions.append(title)
 t=d.add_table(rows=1,cols=len(headers));t.autofit=False
 if widths is None:widths=[6.25/len(headers)]*len(headers)
 for col,w in zip(t.columns,widths):col.width=Inches(w)
 def fill(row,vals,header=False):
  for i,(c,val) in enumerate(zip(row.cells,vals)):
   c.width=Inches(widths[i]);c.vertical_alignment=1
   tcpr=c._tc.get_or_add_tcPr();m=OxmlElement('w:tcMar')
   for side in ['top','left','bottom','right']:
    a=OxmlElement('w:'+side);a.set(qn('w:w'),'65');a.set(qn('w:type'),'dxa');m.append(a)
   tcpr.append(m)
   p=c.paragraphs[0];p.paragraph_format.line_spacing=1.0;p.paragraph_format.space_after=Pt(3);p.paragraph_format.space_before=Pt(3)
   r=p.add_run(str(val));r.font.name='Times New Roman';r.font.size=Pt(10);r.bold=header
   if header:
    sh=OxmlElement('w:shd');sh.set(qn('w:fill'),'E9EDF2');tcpr.append(sh)
  trpr=row._tr.get_or_add_trPr();trpr.append(OxmlElement('w:cantSplit'))
 fill(t.rows[0],headers,True);t.rows[0]._tr.get_or_add_trPr().append(OxmlElement('w:tblHeader'))
 for vals in rows:fill(t.add_row(),vals)
 for row in t.rows[:min(3,len(t.rows))]:
  for cell in row.cells:
   for p in cell.paragraphs:p.paragraph_format.keep_with_next=True
 borders=OxmlElement('w:tblBorders')
 for side in ['top','left','bottom','right','insideH','insideV']:
  e=OxmlElement('w:'+side);e.set(qn('w:val'),'single');e.set(qn('w:sz'),'4');e.set(qn('w:color'),'888888');borders.append(e)
 t._tbl.tblPr.append(borders);para('Source: LocaMap project source and verification records, 2026.','Normal',10)
 return t
def figure(path,title,width=6.0):
 p=para();p.alignment=WD_ALIGN_PARAGRAPH.CENTER;p.paragraph_format.line_spacing=1;p.paragraph_format.keep_with_next=True
 p.add_run().add_picture(str(path),width=Inches(width));caption(title)
def section_main():
 # Preliminary section ends here; retain the template's three-section design.
 sec=deepcopy(final_sect)
 for e in list(sec):
  if e.tag in [qn('w:headerReference'),qn('w:footerReference')]:sec.remove(e)
 num=sec.find(qn('w:pgNumType'))
 if num is None:num=OxmlElement('w:pgNumType');sec.append(num)
 num.set(qn('w:fmt'),'lowerRoman');num.set(qn('w:start'),'1')
 p=para();p._p.get_or_add_pPr().append(sec)
 n=final_sect.find(qn('w:pgNumType'))
 if n is None:n=OxmlElement('w:pgNumType');final_sect.append(n)
 n.set(qn('w:fmt'),'decimal');n.set(qn('w:start'),'1')

tables={
'TECH_TABLE':('Table 1.1 Development technologies',['Layer','Technology','Responsibility'],[
('Main client','Expo / React Native / React','Mobile and web screens'),('Language','TypeScript','Typed client and admin logic'),('Navigation and state','React Navigation / Zustand','Screens and account-scoped stores'),('Localisation','i18next / four catalogues','fr, en, rw and sw interface text'),('Backend','Supabase / PostgreSQL','Auth, relational data, RLS and RPC'),('Server integration','Edge Functions / Deno','Uploads, account actions and admin'),('Storage','Cloudflare R2','Public photos and private documents'),('Maps','Apple / Google / MapLibre–TomTom','Platform-specific map display'),('Administration','React / Vite','Operator workspace'),('Verification','Vitest / PGlite / TypeScript','Regression, SQL rules and types')],[1.25,2.25,2.75]),
'TIMELINE_TABLE':('Table 1.2 Documented project milestones',['Period','Evidence','Focus'],[('June 2026','Product and design records','Initial application and account concepts'),('29–30 September 2026','Correction and deployment records','Backend, integration and staging'),('30 September 2026','Admin acceptance report','Operators, moderation and hosted checks'),('1 October 2026','Host acceptance report','Host navigation, calendar and listing flow'),('3 November 2026','Current local verification','Source analysis and regression evidence')],[1.4,2.3,2.55]),
'COMPARISON_TABLE':('Table 2.1 Comparative design priorities',['System category','Useful pattern','LocaMap response'],[('Accommodation platforms','Structured offer, dates and reputation','Property, calendar, booking and review records'),('Booking services','Explicit availability and conditions','Server quote and host approval'),('Social listings','Local discovery and contact','Search plus property-linked communication'),('Direct messaging','Flexible negotiation','Private participants and persisted context'),('Local rental project','Regional information and practices','Gisenyi, RWF and four language catalogues')],[1.6,2.2,2.45]),
'REQUIREMENTS_TABLE':('Table 3.1 Functional requirements',['ID','Requirement','Implementation anchor'],[('FR01','Authenticate and manage profiles','Auth services; profiles'),('FR02','Discover by filters and map','Property service; map components'),('FR03','Save properties and viewing history','Favourites; local scoped history'),('FR04','Submit a host dossier for review','Host application; admin review'),('FR05','Create, edit and moderate listings','Properties; images; status guards'),('FR06','Quote and request a stay','quote_booking; create_booking'),('FR07','Decide a request and maintain dates','update_booking_status; calendar'),('FR08','Exchange private messages','Participants; messages; triggers'),('FR09','Review an eligible stay','Reviews; server verification'),('FR10','Manage support and local information','Tickets; guides; legal content'),('FR11','Delegate supported calendar access','Co-host invitation and acceptance'),('FR12','Operate with restricted admin roles','admin-api; admin SQL functions')],[.55,2.9,2.8]),
'ACTORS_TABLE':('Table 3.2 Actor responsibilities',['Actor','Allowed purpose','Boundary'],[('Visitor','Inspect public listings','No private account access'),('Tenant','Save, request, message and review','Own records and eligible stays'),('Host','Manage properties and requests','Owned records; publication moderated'),('Co-host','Accepted delegated actions','Supported rights and listed properties'),('Owner operator','Manage operations and access','MFA and current membership'),('Moderator','Review hosts, listings and reports','Bookings and users read-only as allowed'),('Support operator','Tickets and reported context','No arbitrary conversation browsing'),('Editor','Prepare and publish content','Editorial resource permissions')],[1.3,2.45,2.5]),
'STATES_TABLE':('Table 3.3 Main status vocabularies',['Entity','Stored states','Meaning'],[('Property','DRAFT, PENDING_REVIEW, ACTIVE, PAUSED, SUSPENDED, ARCHIVED','Separate private work, review, public visibility and restrictions'),('Booking','pending, approved, rejected, cancelled, completed','Request lifecycle controlled by RPC'),('Host application','PENDING, APPROVED, REJECTED','Dossier review outcome'),('Calendar day','available, booked, blocked','Daily availability with guarded reservations'),('Conversation','ACTIVE, ARCHIVED, REPORTED, FROZEN','Communication and moderation lifecycle'),('Co-host','PENDING, ACTIVE, SUSPENDED, TERMINATED','Invitation and delegation lifecycle'),('Support ticket','OPEN, IN_PROGRESS, WAITING_HOST, RESOLVED, CLOSED','Support processing state')],[1.15,2.8,2.3]),
'TEST_RESULTS':('Table 4.1 Local verification results on 3 November 2026',['Check','Result','Scope'],[('Main TypeScript','Passed','tsc --noEmit'),('Application Vitest','220 passed / 36 files','Regression and service tests'),('Administration check','Types passed; 8 tests passed','2 test files'),('Business SQL','58 checks passed','PGlite policies and functions'),('Administration SQL','39 checks passed','PGlite roles, mutations and audit'),('Isolated restore','Passed','Fixture rows and profile RLS only')],[1.75,2.0,2.5]),
'VALIDATION_TABLE':('Table 4.2 Selected verified validation rules',['Input or action','Expected behaviour','Evidence'],[('Invalid dates or oversized party','Reject reservation request','Business SQL suite'),('Client-supplied total or host','Server derives authoritative values','Business SQL suite'),('Stale expected quote','Reject and obtain new quote','Business SQL suite'),('Unreviewed property publication','Deny self-publication','Business SQL suite'),('Booked-day overwrite','Reject incompatible calendar edit','Business SQL suite'),('Duplicate verified-stay review','Reject second review','Business SQL suite'),('Stale admin version','Reject conflicting decision','Administration SQL suite'),('Reused request ID with new intent','Reject inconsistent replay','Administration SQL suite'),('Unfinalised identity object','Deny dossier access / decision','Administration SQL suite')],[2,2.55,1.7]),
'FUNCTIONAL_TABLE':('Table 4.3 Functional evidence and remaining checks',['Area','Evidence available','Remaining boundary'],[('Main application logic','Current 220 local tests','Not every native interaction'),('Host browser workflows','1 October acceptance record','Not rerun live in this checkpoint'),('Admin hosted API','30 September record: 22 checks','Historical hosted evidence'),('Concurrent admin decisions','30 September: 2 real DB scenarios','Not broad production load'),('Native phones','Release checklist exists','Device acceptance remains required'),('Recovery','Isolated fixture restore passed','Hosted Supabase and R2 recovery'),('User acceptance','Proposed instruments','No recruited-user results')],[1.6,2.55,2.1]),
'TRACEABILITY_TABLE':('Table F.1 Implementation evidence map',['Topic','Repository source'],[('Product and architecture','PRODUCT.md; README.md; package.json'),('Main navigation','src/navigation/index.tsx; HostNavigator.tsx'),('Properties and maps','src/services/property.service.ts; src/lib/tomtomMap.ts'),('Reservations','src/services/booking.service.ts; src/utils/stays.ts'),('Messages','src/services/message.service.ts; src/store/messages.ts'),('Auth and account','src/services/api/auth.service.ts; src/lib/accountScope.ts'),('Co-hosts and support','src/services/api/cohost.service.ts; support.service.ts'),('Data and rules','supabase/migrations/001 through 007'),('Administration','admin/src; supabase/functions/admin-api'),('Privacy and uploads','supabase/functions/account-*; get-upload-url; finalize-upload'),('Local tests','tests/; admin/tests/; supabase/tests/'),('Historical acceptance','docs/ADMIN-RECETTE-2026-09-30.md; docs/HOST-EXPERIENCE-RECETTE-2026-10-01.md')],[1.7,4.55])
}

# Extract declared schema fields, while preserving the role of later migrations.
schemas=[]
for f in sorted((ROOT/'supabase/migrations').glob('*.sql')):
 sql=f.read_text(encoding='utf-8')
 for m in re.finditer(r'CREATE TABLE\s+(?:IF NOT EXISTS\s+)?public\.(\w+)\s*\(',sql,re.I):
  start=m.end();depth=1;i=start;quote=False
  while depth and i<len(sql):
   c=sql[i]
   if c=="'":quote=not quote
   if not quote:
    if c=='(':depth+=1
    elif c==')':depth-=1
   i+=1
  block=sql[start:i-1];fields=[]
  # split only top-level commas, allowing json defaults and checks.
  chunks=[];st=0;dep=0;q=False
  for j,c in enumerate(block):
   if c=="'":q=not q
   if not q:
    if c=='(':dep+=1
    elif c==')':dep-=1
    elif c==',' and dep==0:chunks.append(block[st:j]);st=j+1
  chunks.append(block[st:])
  for chunk in chunks:
   chunk=re.sub(r'--[^\n]*','',chunk).strip(); fm=re.match(r'(\w+)\s+([\w]+(?:\[\])?(?:\([^)]*\))?)',chunk)
   if fm and fm[1].upper() not in ['PRIMARY','FOREIGN','UNIQUE','CHECK','CONSTRAINT']:
    fields.append((fm[1],fm[2],('PK' if 'PRIMARY KEY' in chunk.upper() else '')+(' required' if 'NOT NULL' in chunk.upper() else ''),re.search(r'REFERENCES\s+([\w.]+)',chunk,re.I).group(1) if re.search(r'REFERENCES\s+([\w.]+)',chunk,re.I) else ''))
  schemas.append((m[1],f.name,fields))
core={
'profiles':('Account profile',['id','full_name','email','phone_number','kyc_status','is_host','preferred_language']),
'properties':('Rental listing',['id','owner_id','title','status','price_per_month','currency','deposit','max_guests','latitude','longitude','city']),
'property_images':('Property photographs',['id','property_id','url','position','is_cover']),
'calendar_days':('Availability and daily rates',['id','property_id','date','status','price_override','min_nights','reservation_id']),
'bookings':('Stay requests',['id','property_id','guest_id','host_id','start_date','end_date','guest_count','status','total_price','currency']),
'conversations':('Conversation context',['id','property_id','booking_id','status','last_message_at']),
'conversation_participants':('Private membership',['conversation_id','user_id','unread_count','joined_at']),
'messages':('Message content',['id','conversation_id','sender_id','content','created_at']),
'reviews':('Stay feedback',['id','property_id','booking_id','author_id','rating','is_verified']),
'co_hosts':('Delegation',['id','host_id','co_host_id','status','permissions','listing_ids']),
'host_applications':('Host review dossier',['user_id','legal_name','document_keys','status']),
}
def dictionary():
 num=4
 for name,(desc,wanted) in core.items():
  match=next((s for s in schemas if s[0]==name),None)
  if not match:continue
  heading(f'3.5.{num-3} {desc}',3)
  para(f'The {name} table represents {desc.lower()}. The following fields support its principal relationships and operations. Source: {match[1]}.')
  rows=[(n,t,(c+'; '+ref).strip('; ')) for n,t,c,ref in match[2] if n in wanted]
  table(f'Table 3.{num} Selected fields of {name}',['Field','SQL type','Constraint or reference'],rows,[2.0,1.35,2.9]);num+=1
def inventory_tables():
 for idx,(name,source,fields) in enumerate(schemas,1):
  heading(f'D.{idx} {name.replace("_"," ")}',3)
  para(f'Table: {name}. Declared in {source}.','Normal',11)
  # compact field inventory retains every declared column, unlike selected main dictionary.
  table(f'Table D.{idx} {name}',['Column','Type','Key or reference'],[(n,t,(c+'; '+ref).strip('; ')) for n,t,c,ref in fields],[2.45,1.3,2.5])
 heading('D Additional schema changes',3)
 changes=[]
 for f in sorted((ROOT/'supabase/migrations').glob('*.sql')):
  sql=f.read_text(encoding='utf-8')
  for m in re.finditer(r'ALTER TABLE\s+public\.(\w+)\s+ADD COLUMN\s+(?:IF NOT EXISTS\s+)?(\w+)\s+([^;\n]+)',sql,re.I):changes.append((m[1],m[2],m[3][:90],f.name[:3]))
 table('Table D.A Columns added by later migrations',['Table','Column','Definition excerpt','Migration'],changes,[1.55,1.5,2.55,.65])

shots=[('design-home-mobile.png','Figure 4.1 Tenant discovery interface','Search, categories, property cards and favourites in a staging capture.'),('pro-property-mobile.png','Figure 4.2 Property details interface','Property information is presented before contact or a stay request.'),('host-today-390.png','Figure 4.3 Host daily workspace','The Today view organises requests, arrivals, departures and booking values.'),('host-calendar-390.png','Figure 4.4 Host calendar','The calendar presents dates and availability within the host workflow.'),('host-listings-768.png','Figure 4.5 Host listing management','Listing management separates draft, review and operational states.'),('host-conversation-390.png','Figure 4.6 Host conversation','Synthetic messages illustrate persisted context and the message composer.'),('admin-dashboard-desktop.png','Figure 4.7 Administration overview','The staging overview groups review work and role-appropriate resources.'),('admin-editor-tablet.png','Figure 4.8 Editorial administration','The editor interface supports content preparation and publication workflows.')]
def screenshots():
 for fn,title,desc in shots:
  p=para(desc);p.paragraph_format.page_break_before=True;p.paragraph_format.keep_with_next=True
  path=ROOT/'.expo'/fn;im=Image.open(path);w,h=im.size
  width=min(6.15,6.5*w/h)
  figure(path,title,width)
  para('Source: existing LocaMap development or acceptance capture, September–October 2026.','Normal',10)
def excerpts():
 specs=[('C.1 Server quotation contract','src/services/booking.service.ts','export async function quoteBooking','export async function getBookings'),('C.2 Server controlled creation','src/services/booking.service.ts','export async function createBooking','export async function updateBookingStatus'),('C.3 Network deadlines','src/lib/network.ts','export const NETWORK','export class NetworkTimeoutError'),('C.4 Account sign in','src/services/api/auth.service.ts','  login:','  register:')]
 for title,path,a,b in specs:
  heading(title,3);para('Source: '+path,'Normal',10);s=(ROOT/path).read_text(encoding='utf-8');excerpt=s[s.index(a):s.index(b)].strip()
  for line in excerpt.splitlines():
   # Keep code within page width, wrapping long lines for print only.
   import textwrap
   for part in textwrap.wrap(line,88,replace_whitespace=False,drop_whitespace=False) or ['']:
    p=para(part,'Normal',8);p.paragraph_format.line_spacing=1.0;p.paragraph_format.space_after=Pt(1);p.runs[0].font.name='Consolas'

placeholders={}; first=True; main=False; abstract=False
for block in (WORK/'content.md').read_text(encoding='utf-8-sig').split('\n\n'):
 # Split headings and single-line macro blocks from prose.
 lines=block.splitlines(); pending=[]
 def flush():
  if pending:
   p=para(' '.join(pending))
   if abstract:p.paragraph_format.line_spacing=1.3
   pending.clear()
 for line in lines:
  if not line.strip():continue
  if line.startswith('#'):
   flush();level=len(line)-len(line.lstrip('#'));text=line[level:].strip()
   abstract=text=='ABSTRACT'
   if text.startswith('CHAPTER ONE') and not main:section_main();main=True
   heading(text,level,page=(level==1 and not first and not text.startswith('CHAPTER ONE')));first=False
  elif line.startswith('{{'):
   flush();key=line[2:-2]
   if key in tables:table(*tables[key])
   elif key.startswith('FIG:'):
    path,title=key[4:].split('|');figure(WORK/(path+'.png'),title)
   elif key=='CORE_DICTIONARY':dictionary()
   elif key=='SCHEMA_INVENTORY':inventory_tables()
   elif key=='SCREENSHOTS':screenshots()
   elif key=='CODE_EXCERPTS':excerpts()
   else:placeholders[key]=para('')
  elif ' — ' in line and not main:flush();para(line,'Normal',12)
  else:pending.append(line)
 flush()

# Dynamic Word TOC; list captions remain explicit and match the generated captions.
toc=placeholders['TOC'];r=OxmlElement('w:r');fld=OxmlElement('w:fldChar');fld.set(qn('w:fldCharType'),'begin');r.append(fld);toc._p.append(r)
r=OxmlElement('w:r');code=OxmlElement('w:instrText');code.set(qn('xml:space'),'preserve');code.text=' TOC \\o "1-3" \\h \\z \\u ';r.append(code);toc._p.append(r)
r=OxmlElement('w:r');fld=OxmlElement('w:fldChar');fld.set(qn('w:fldCharType'),'end');r.append(fld);toc._p.append(r)
for key,prefix in [('TABLELIST','Table'),('FIGURELIST','Figure')]:
 anchor=placeholders[key]
 for c in captions:
   if c.startswith(prefix):
    p=para(c,'Normal',11);p.paragraph_format.line_spacing=1.0;p.paragraph_format.space_after=Pt(3);anchor._p.addprevious(p._p)
 anchor._p.getparent().remove(anchor._p)

# Page numbers: no cover header, Roman preliminaries, Arabic body.
for i,sec in enumerate(d.sections):
 if i==0:continue
 sec.header.is_linked_to_previous=False
 p=sec.header.paragraphs[0];p.clear();p.alignment=WD_ALIGN_PARAGRAPH.RIGHT
 r=p.add_run();f=OxmlElement('w:fldSimple');f.set(qn('w:instr'),'PAGE');r._r.addnext(f)
 for e in sec._sectPr.findall(qn('w:titlePg')):sec._sectPr.remove(e)
 num=sec._sectPr.find(qn('w:pgNumType'))
 if num is None:num=OxmlElement('w:pgNumType');sec._sectPr.append(num)
 num.set(qn('w:fmt'),'lowerRoman' if i==1 else 'decimal');num.set(qn('w:start'),'1')
settings=d.settings.element;u=OxmlElement('w:updateFields');u.set(qn('w:val'),'true');settings.append(u)
d.core_properties.author='AKILIMALI SAFARI PIERRE';d.core_properties.title='LocaMap rental platform dissertation';d.core_properties.subject='Software Engineering — Gisenyi, Rwanda';d.core_properties.keywords='LocaMap, rental, Gisenyi, geolocation'
d.save(OUT)
# Preserve source style/theme and opaque parts byte-for-byte where untouched by design.
with ZipFile(REF) as z:pres={n:z.read(n) for n in z.namelist() if n in ['word/styles.xml','word/stylesWithEffects.xml','word/numbering.xml','word/fontTable.xml'] or n.startswith('word/theme/')}
with ZipFile(OUT) as z:data={n:z.read(n) for n in z.namelist()}
data.update(pres)
with ZipFile(OUT,'w',ZIP_DEFLATED) as z:
 for n,b in data.items():z.writestr(n,b)
print(json.dumps({'output':str(OUT),'words':len((WORK/'content.md').read_text(encoding='utf-8').split()),'tables':len(d.tables),'schema_tables':len(schemas),'figures':len(shots)+5,'sections':len(d.sections)},indent=2))


