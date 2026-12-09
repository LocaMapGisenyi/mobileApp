from zipfile import ZipFile
from lxml import etree
p=r'C:/Users/Peter Akilimali/Downloads/MEMOIR_COMPLETE_REVISED (1).docx'
with ZipFile(p) as z:
 x=etree.fromstring(z.read('word/document.xml')); ns={'w':'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
 b=x.find('w:body',ns)
 for i,e in enumerate(list(b)[:8]): print(i,etree.QName(e).localname, ''.join(e.xpath('.//w:t/text()',namespaces=ns))[:600],len(etree.tostring(e)))
 print('SHAPES',len(x.xpath('//w:txbxContent',namespaces=ns)))
 for e in x.xpath('//w:txbxContent',namespaces=ns):print('BOX', ''.join(e.xpath('.//w:t/text()',namespaces=ns))[:1200])
