from zipfile import ZipFile
from lxml import etree
from docx import Document
p=r'C:/Users/Peter Akilimali/Downloads/MEMOIR_COMPLETE_REVISED (1).docx'
d=Document(p)
for n in ['Normal','Normal (Web)','Heading 1','Heading 2','Heading 3','Body Text']:
 s=d.styles[n]; print(n,s.font.name,s.font.size.pt if s.font.size else None,s.paragraph_format.line_spacing)
with ZipFile(p) as z:
 for n in z.namelist():
  if n.startswith('word/') and n.endswith('.xml'):
   x=etree.fromstring(z.read(n)); texts=x.xpath('//*[local-name()="t"]/text()')
   if n!='word/document.xml' and texts: print(n,' '.join(texts)[:1500])
print('first',d.paragraphs[0]._p.xml[:4000])
