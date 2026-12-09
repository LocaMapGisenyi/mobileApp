import pypdfium2 as pdf
from pathlib import Path
from PIL import Image,ImageDraw
p=Path(r'D:/PETER/locamap/output/rapport/travail');d=pdf.PdfDocument(str(p/'reference.pdf'));print('PAGES',len(d)); print(d[0].get_textpage().get_text_range())
for i in [0,1,3,13,20,36,50,60,70]:
 if i<len(d): d[i].render(scale=1.3).to_pil().save(p/f'reference-{i+1}.png')
for start in range(0,len(d),20):
 thumb=Image.new('RGB',(1200,330*((min(20,len(d)-start)+4)//5)),'#dddddd'); draw=ImageDraw.Draw(thumb)
 for j in range(start,min(start+20,len(d))):
  im=d[j].render(scale=.35).to_pil();im.thumbnail((230,300));x=(j-start)%5*240;y=(j-start)//5*330;thumb.paste(im,(x,y+20));draw.text((x+5,y+3),str(j+1),fill='black')
 thumb.save(p/f'reference-contact-{start}.png')
