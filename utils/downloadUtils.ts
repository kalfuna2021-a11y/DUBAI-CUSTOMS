
/**
 * نظام توليد وتنزيل الوثائق الرسمية لجمارك دبي
 */
import { DetailedAnalysisResult } from '../types';

export const downloadAsDocument = (title: string, content: string, filename: string) => {
  const header = `
--------------------------------------------------
حكومة دبي - جمارك دبي
منظومة "مستشار" الذكية للتدقيق الجمركي
--------------------------------------------------
وثيقة رسمية معتمدة رقمياً
تاريخ الاستخراج: ${new Date().toLocaleString('ar-EG')}
--------------------------------------------------
العنوان: ${title}
--------------------------------------------------

`;
  
  const footer = `

--------------------------------------------------
إخلاء مسؤولية: تم توليد هذه الوثيقة آلياً عبر نظام "مستشار".
للتأكد من صحة البيانات، يرجى مراجعة إدارة السياسات والتشريعات.
--------------------------------------------------
`;

  const fullContent = header + content + footer;
  const blob = new Blob([fullContent], { type: 'text/plain;charset=utf-8' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `${filename.replace(/\s+/g, '_')}.txt`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};

export const downloadAsPDF = async (result: DetailedAnalysisResult) => {
  // الوصول إلى المكتبة من الكائن العالمي (window) لضمان الثبات
  const h2p = (window as any).html2pdf;
  
  if (!h2p) {
    throw new Error('تعذر العثور على محرك PDF العالمي. يرجى التحقق من اتصال الإنترنت.');
  }

  const element = document.createElement('div');
  element.style.padding = '40px';
  element.style.background = 'white';
  element.style.fontFamily = "'Tajawal', sans-serif";
  element.dir = 'rtl';

  const dateStr = new Date().toLocaleDateString('ar-EG');
  const timeStr = new Date().toLocaleTimeString('ar-EG');

  element.innerHTML = `
    <div style="border: 2px solid #0B2C3D; padding: 30px; border-radius: 15px; position: relative; overflow: hidden; background: white;">
      <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 3px solid #C9A24D; padding-bottom: 20px; margin-bottom: 30px;">
        <div style="text-align: right;">
          <h2 style="margin: 0; color: #0B2C3D; font-size: 18px;">حكومة دبي</h2>
          <h1 style="margin: 5px 0; color: #0B2C3D; font-size: 24px; font-weight: 900;">جمارك دبي</h1>
          <p style="margin: 0; color: #666; font-size: 10px; text-transform: uppercase;">Government of Dubai - Dubai Customs</p>
        </div>
        <img src="https://www.dubaicustoms.gov.ae/en/PublishingImages/DubaiCustomsLogo.png" style="height: 80px;" />
        <div style="text-align: left;" dir="ltr">
          <h2 style="margin: 0; color: #0B2C3D; font-size: 14px; font-weight: 900;">Intelligence Division</h2>
          <p style="margin: 0; color: #666; font-size: 10px;">Forensic Audit Unit</p>
        </div>
      </div>

      <div style="text-align: center; margin-bottom: 40px;">
        <div style="display: inline-block; background: #0B2C3D; color: #C9A24D; padding: 10px 30px; border-radius: 50px; font-weight: 900; margin-bottom: 15px;">تقرير التدقيق الجنائي الذكي</div>
        <h3 style="color: #0B2C3D; margin: 0; font-size: 20px;">بيان جمركي رقم: ${result.metadata?.declarationNumber || 'N/A'}</h3>
        <p style="color: #888; font-size: 12px; margin-top: 5px;">تاريخ التقرير: ${dateStr} | الوقت: ${timeStr}</p>
      </div>

      <div style="margin-bottom: 30px;">
        <h4 style="color: #1FA4A9; border-right: 4px solid #1FA4A9; padding-right: 15px; margin-bottom: 15px; font-weight: 900;">1. موجز القرار الاستخباري</h4>
        <div style="background: #F8FAFC; padding: 20px; border-radius: 12px; border: 1px solid #E2E8F0;">
          <p style="margin: 0; font-size: 18px; color: #0B2C3D; font-weight: 900; margin-bottom: 10px;">الحكم: ${result.verdictAr}</p>
          <p style="margin: 0; font-size: 14px; color: #4A5568; line-height: 1.8;">${result.executiveSummaryAr}</p>
        </div>
      </div>

      <div style="display: flex; gap: 20px; margin-bottom: 30px;">
        <div style="flex: 1; background: #FFF; padding: 20px; border-radius: 12px; border: 1px solid #E2E8F0;">
          <h5 style="margin: 0 0 10px 0; color: #0B2C3D; font-size: 12px; font-weight: 900;">تقييم المخاطر</h5>
          <div style="font-size: 24px; font-weight: 900; color: ${result.riskAssessment?.color === 'red' ? '#E53E3E' : '#38A169'};">${result.riskAssessment?.score}%</div>
          <p style="margin: 5px 0 0 0; font-size: 10px; color: #718096;">مؤشر التهديد الأمني العام</p>
        </div>
        <div style="flex: 1; background: #FFF; padding: 20px; border-radius: 12px; border: 1px solid #E2E8F0;">
          <h5 style="margin: 0 0 10px 0; color: #0B2C3D; font-size: 12px; font-weight: 900;">ثقة النظام (AI)</h5>
          <div style="font-size: 24px; font-weight: 900; color: #1FA4A9;">${result.trustScore}%</div>
          <p style="margin: 5px 0 0 0; font-size: 10px; color: #718096;">معامل دقة التحليل العصبي</p>
        </div>
      </div>

      <div style="margin-bottom: 30px;">
        <h4 style="color: #1FA4A9; border-right: 4px solid #1FA4A9; padding-right: 15px; margin-bottom: 15px; font-weight: 900;">2. بيانات الكيانات والمنشأ</h4>
        <table style="width: 100%; border-collapse: collapse; font-size: 12px;">
          <tr style="background: #F8FAFC;">
            <td style="padding: 10px; border: 1px solid #E2E8F0; font-weight: 900; width: 150px;">المستورد</td>
            <td style="padding: 10px; border: 1px solid #E2E8F0;">${result.entities?.importerNameAr || '---'}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #E2E8F0; font-weight: 900;">المخلص الجمركي</td>
            <td style="padding: 10px; border: 1px solid #E2E8F0;">${result.metadata?.customsBrokerAr || '---'}</td>
          </tr>
          <tr style="background: #F8FAFC;">
            <td style="padding: 10px; border: 1px solid #E2E8F0; font-weight: 900;">جهة القدوم</td>
            <td style="padding: 10px; border: 1px solid #E2E8F0;">${result.originAndRoute?.sourceOfArrivalAr || '---'}</td>
          </tr>
        </table>
      </div>

      <div style="margin-bottom: 40px;">
        <h4 style="color: #1FA4A9; border-right: 4px solid #1FA4A9; padding-right: 15px; margin-bottom: 15px; font-weight: 900;">3. تحليل التلاعب الضريبي (HS Code Analysis)</h4>
        <table style="width: 100%; border-collapse: collapse; font-size: 11px;">
          <thead style="background: #0B2C3D; color: white;">
            <tr>
              <th style="padding: 10px; border: 1px solid #0B2C3D; text-align: right;">الصنف</th>
              <th style="padding: 10px; border: 1px solid #0B2C3D; text-align: right;">الرمز المصرّح</th>
              <th style="padding: 10px; border: 1px solid #0B2C3D; text-align: right;">الرمز الصحيح</th>
              <th style="padding: 10px; border: 1px solid #0B2C3D; text-align: right;">الأثر المالي</th>
            </tr>
          </thead>
          <tbody>
            ${result.itemizedAnalysis && result.itemizedAnalysis.length > 0 ? result.itemizedAnalysis.map(item => `
              <tr style="${item.isDiscrepancyDetected ? 'background: #FFF5F5;' : ''}">
                <td style="padding: 10px; border: 1px solid #E2E8F0; font-weight: bold;">${item.itemDescriptionAr}</td>
                <td style="padding: 10px; border: 1px solid #E2E8F0;">${item.declaredHsCode}</td>
                <td style="padding: 10px; border: 1px solid #E2E8F0; color: #1FA4A9; font-weight: bold;">${item.suggestedHsCode}</td>
                <td style="padding: 10px; border: 1px solid #E2E8F0; color: ${item.isDiscrepancyDetected ? '#E53E3E' : '#2D3748'}; font-weight: 900;">${item.dutyImpactAr}</td>
              </tr>
            `).join('') : '<tr><td colspan="4" style="padding: 20px; text-align: center;">لا توجد تفاصيل أصناف متوفرة.</td></tr>'}
          </tbody>
        </table>
      </div>

      <div style="margin-top: 60px; border-top: 1px solid #EEE; padding-top: 20px; display: flex; justify-content: space-between; align-items: flex-end; opacity: 0.8;">
        <div>
          <p style="margin: 0; font-size: 10px; color: #999;">هذا التقرير مُولد آلياً بواسطة نظام SAND الذكي لجمارك دبي</p>
          <p style="margin: 5px 0 0 0; font-size: 10px; color: #999;">DUBAI CUSTOMS INTEL-LAB | SYSTEM ID: SAND-V2-PRO</p>
        </div>
        <div style="text-align: center;">
          <div style="border: 2px solid #C9A24D; color: #C9A24D; padding: 5px 15px; border-radius: 5px; font-weight: 900; font-size: 10px; margin-bottom: 5px;">ختم إلكتروني معتمد</div>
          <p style="margin: 0; font-size: 9px; color: #0B2C3D;">وحدة التدقيق والرقابة الجمركية</p>
        </div>
      </div>
    </div>
  `;

  const opt = {
    margin: 10,
    filename: `SAND_Forensic_Report_${result.metadata?.declarationNumber || 'Doc'}.pdf`,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, logging: false },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
  };

  // تنفيذ عملية التحويل إلى PDF باستخدام الواجهة الوظيفية
  try {
    await h2p().set(opt).from(element).save();
  } catch (err) {
    console.error("PDF generation error details:", err);
    throw err;
  }
};

export const printReport = () => {
  window.print();
};
