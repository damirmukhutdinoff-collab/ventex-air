from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics as fm
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.utils import simpleSplit
import json,os
os.makedirs('docs/sheets',exist_ok=True)
fm.registerFont(TTFont('Base',os.getenv('FONT_FILE','/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf')))
for m in json.load(open('models.json')):
 c=canvas.Canvas('docs/sheets/'+m['id']+'.pdf',pagesize=(595,842),invariant=1)
 c.setTitle(m['name'])
 def line(x,y,t,size=10,color='#122b49'):
  c.setFillColor(color);c.setFont('Base',size);c.drawString(x,y,t)
 def top():
  line(36,793,'VENTEX AIR   /   KAZAKHSTAN',14,'#0067dc')
  line(420,794,'Справочный лист',11)
  y=748
  for t in simpleSplit(m['name'],'Base',18,519):line(36,y,t,18);y-=24
  line(36,y-6,'Данные стороннего каталога. Для заказа уточните исполнение у инженера.',10)
  return y-40
 def end():
  line(36,64,'Источник данных   /   '+m['source'].split('/')[2]+'   ↗',10,'#0067dc')
  c.linkURL(m['source'],(34,57,410,79))
  line(36,41,'Алматы, ул. Емцова, 26А     ·     +7 706 604 41 36     ·     Паспорт запрашивается отдельно.',9)
  c.showPage()
 y=top()
 for i,(k,v) in enumerate([('Параметр','Значение')]+([('Код в каталоге',m['sku'])]if m.get('sku')else[])+list(m['specs'].items())):
  cols=[simpleSplit(t,'Base',9,w)for t,w in [(k,320),(v,165)]]
  h=max(map(len,cols))*12+6
  if y-h<77:end();y=top()
  c.setFillColor('#12365c' if i==0 else '#eef4fa' if i%2 else '#ffffff')
  c.rect(36,y-h+12,523,h,stroke=0,fill=1)
  for x,col in zip((44,376),cols):
   for j,t in enumerate(col):
    assert fm.stringWidth(t,'Base',9)<(330 if x==44 else 180),t
    line(x,y-12*j,t,9,'#ffffff' if not i else '#122b49')
  y-=h
 end();c.save()
