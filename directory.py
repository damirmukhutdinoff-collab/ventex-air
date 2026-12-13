from reportlab.pdfgen.canvas import Canvas
from reportlab.pdfbase import pdfmetrics as fm
from reportlab.pdfbase.ttfonts import TTFont
import json,os
fm.registerFont(TTFont('D',os.getenv('FONT_FILE','/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf')))
c=Canvas('docs/catalogue.pdf',pagesize=(595,842),invariant=1)
c.setTitle('VENTEX AIR KAZAKHSTAN · Справочник оборудования')
def label(x,y,t,size=10,color='#142D42'):
 c.setFont('D',size);c.setFillColor(color);c.drawString(x,y,t)
def head():
 label(32,795,'VENTEX AIR   /   KAZAKHSTAN',17)
 label(32,764,'Справочник оборудования для подбора',15)
 label(32,742,'Сторонние каталоги. Нажмите на обозначение для просмотра характеристик и источника.',9)
 label(32,726,'Наличие и исполнение уточняйте при заказе. Алматы, ул. Емцова, 26А   ·   +7 706 604 41 36',9)
 label(32,688,'Оборудование',10)
 label(448,688,'Источник',10)
 label(512,35,str(c.getPageNumber()))
 return 665
y=head()
for x in json.load(open('models.json')):
 if y<54:c.showPage();y=head()
 c.setStrokeColor('#d8e0e6');c.line(32,y+14,560,y+14)
 size=min(10,405*10/fm.stringWidth(x['name'],'D',10))
 label(32,y,x['name'],size,'#1b5275')
 label(448,y,{'alias.kz':'Alias','almaty.ironplast.group':'Iron Plast','ventarm.ru':'VentArm','zao-tst.ru':'Т.С.Т.','ventzavod.com':'УкрБудМаш','www.kotel-kv.ru':'Котёл-КВ','www.holtop.com':'Holtop'}[x['source'].split('/')[2]],9)
 c.linkURL('https://damirmukhutdinoff-collab.github.io/ventex-air/'+x['id']+'.html',(32,y-4,438,y+12))
 c.linkURL(x['source'],(448,y-4,563,y+12))
 y-=19
c.save()
