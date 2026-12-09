from docx import Document
from pathlib import Path
import json
p=Path(r'C:/Users/Peter Akilimali/Downloads/MEMOIR_COMPLETE_REVISED (1).docx')
d=Document(p)
out=[]
for i,x in enumerate(d.paragraphs):
 if x.text: out.append(f'{i} [{x.style.name}] {x.text}')
for i,t in enumerate(d.tables):
 out.append('TABLE '+str(i))
 out.extend(' | '.join(c.text for c in r.cells) for r in t.rows)
Path(r'D:/PETER/locamap/output/rapport/travail/modele.txt').write_text('\n'.join(out),encoding='utf-8')
print('PARAGRAPHS',len(d.paragraphs),'TABLES',len(d.tables),'SECTIONS',len(d.sections))
for s in d.sections: print('PAGE',s.page_width.cm,s.page_height.cm,'MARGINS',s.top_margin.cm,s.bottom_margin.cm,s.left_margin.cm,s.right_margin.cm)
print('\n'.join(out)[:48000])
