import pypdfium2 as pdf
from pathlib import Path
from PIL import Image,ImageDraw
from zipfile import ZipFile
from lxml import etree
import json
p=Path('D:/PETER/locamap/output/rapport/travail');d=pdf.PdfDocument(str(p/'final.pdf'));out=p/'qa';out.mkdir(exist_ok=True)
texts=[]
for i,page in enumerate(d):
 text=page.get_textpage().get_text_range();texts.append(text)
 page.render(scale=1.25).to_pil().save(out/f'page-{i+1}.png')
for start in range(0,len(d),12):
 thumb=Image.new('RGB',(1200,420*((min(12,len(d)-start)+3)//4)),'#dddddd');draw=ImageDraw.Draw(thumb)
 for j in range(start,min(start+12,len(d))):
  im=Image.open(out/f'page-{j+1}.png');im.thumbnail((290,390));x=(j-start)%4*300;y=(j-start)//4*420;thumb.paste(im,(x,y+22));draw.text((x+5,y+3),str(j+1),fill='black')
 thumb.save(out/f'contact-{start+1}.png')
(p/'final-text.txt').write_text('\n\n'.join(f'PAGE {i+1}\n{t}' for i,t in enumerate(texts)),encoding='utf-8')
print('PAGES',len(d));print('COVER',texts[0]);print('SHORT',[(i+1,len(t.strip())) for i,t in enumerate(texts) if len(t.strip())<100])
print('BAD',[(s,[i+1 for i,t in enumerate(texts) if s.lower() in t.lower()]) for s in ['WapiBei','JADEN','KABUYA','{{','Error!','Goma','NestJS']])
print('HEADINGS',[(i+1,t[:85].replace('\r\n',' ')) for i,t in enumerate(texts) if 'CHAPTER ' in t[:150] or 'CONCLUSIONS' in t[:150]])
with ZipFile(p.parent/'MEMOIR_LOCAMAP_AKILIMALI_SAFARI_PIERRE.docx') as z:
 x=etree.fromstring(z.read('word/document.xml'));ns={'w':'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
 alltext=' '.join(x.xpath('//w:t/text()',namespaces=ns));print('OLD XML',[(s,s in alltext) for s in ['WapiBei','JADEN','KABUYA']])
