export async function workbook(rows){
 if(!window.ExcelJS)await new Promise((resolve,reject)=>{
 const s=document.createElement('script')
 s.onload=resolve;s.onerror=reject;s.src='assets/exceljs.min.js';document.head.append(s)
 })
 const doc=new window.ExcelJS.Workbook()
 const sheet=doc.addWorksheet('VENTEX AIR')
 sheet.addRows(rows)
 sheet.columns.forEach(c=>c.width=36)
 sheet.getRow(1).font={bold:true,color:{argb:'FFFFFFFF'}}
 sheet.getRow(1).fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF142D42'}}
 sheet.eachRow(r=>{r.alignment={wrapText:true,vertical:'middle'};r.height=34})
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([await doc.xlsx.writeBuffer()],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}))
 a.download='Ventex-Air.xlsx';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),12000)
}
