import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'

export async function generarComprobantePDF(node, filename = 'comprobante.pdf') {
  const canvas = await html2canvas(node, { scale: 2 })
  const imgData = canvas.toDataURL('image/png')
  const pdf = new jsPDF('p', 'mm', 'a4')
  const pageWidth = pdf.internal.pageSize.getWidth()
  const pageHeight = pdf.internal.pageSize.getHeight()
  const imgWidth = pageWidth - 20
  const imgHeight = (canvas.height * imgWidth) / canvas.width
  pdf.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight)
  pdf.setFont('helvetica', 'normal')
  pdf.setFontSize(9)
  pdf.setTextColor(100)
  pdf.text('© Universidad GR – Sistema de Gestión de Matrículas 2025', pageWidth/2, pageHeight - 10, { align: 'center' })
  pdf.save(filename)
}
