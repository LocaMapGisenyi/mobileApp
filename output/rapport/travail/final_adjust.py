from docx import Document
from copy import deepcopy
from pathlib import Path
p=Path(r'D:/PETER/locamap/output/rapport/MEMOIR_LOCAMAP_AKILIMALI_SAFARI_PIERRE.docx')
d=Document(p)
for t in d.tables:
 if [c.text for c in t.rows[0].cells]==['Table','Column','Definition excerpt','Migration']:
  t.rows[0].cells[3].paragraphs[0].runs[0].text='No.'
  row=next(r for r in t.rows if r.cells[1].text=='size')
  row.cells[2].paragraphs[0].runs[0].text='numeric'
  anchor=row._tr
  for name,definition in [('visitors_allowed','boolean NOT NULL DEFAULT true'),('noise_after22','boolean NOT NULL DEFAULT false')]:
   new=deepcopy(row._tr);anchor.addnext(new);anchor=new
   from docx.table import _Row
   rr=_Row(new,t)
   for c,v in zip(rr.cells,['properties',name,definition,'002']):
    c.paragraphs[0].runs[0].text=v
  for rr in t.rows:
   for c in rr.cells:c.paragraphs[0].alignment=0
for para in d.paragraphs:
 if 'table represents ' in para.text:
  for r in para.runs:r.text=r.text.replace('table represents rental listing','table represents a rental listing').replace('table represents account profile','table represents an account profile').replace('table represents host review dossier','table represents a host review dossier')
d.save(p)
print('Corrected complete added-column inventory and header wrapping')
