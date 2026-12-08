export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const adminSecret = process.env.ADMIN_PIN;
  const userPassword = req.headers.authorization;

  // رفض أي محاولة بكلمة سر خاطئة
  if (!userPassword || userPassword !== adminSecret) {
    return res.status(401).json({ error: 'كلمة السر خاطئة! ممنوع الدخول.' });
  }

  // إذا كانت كلمة السر صحيحة، نرسل زر اختيار الملف من الذاكرة الداخلية
  const secureUploadHtml = `
    <div style="margin-top: 15px; border-top: 1px solid #444; padding-top: 15px;">
      <p style="color: #4caf50; font-weight: bold;">تم فتح الصلاحية بنجاح ✅</p>
      <input type="file" id="file-picker" accept=".apk,.zip,*/*" style="background: #2b2b2b; color: white; padding: 10px; border-radius: 8px; width: 90%;">
      <button class="action-btn" onclick="publishFile()">نشر اللعبة للاعبين</button>
    </div>
  `;

  return res.status(200).json({ html: secureUploadHtml });
}
