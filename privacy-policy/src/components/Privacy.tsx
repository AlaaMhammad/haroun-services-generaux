import { ArrowRight, Shield, Lock, Eye, UserCheck, FileText, Mail } from 'lucide-react';

interface PrivacyProps {
  onBack: () => void;
}

export function Privacy({ onBack }: PrivacyProps) {
  return (
    <div className="min-h-screen bg-white pb-24" dir="rtl">
      {/* Hero Header */}
      <div className="relative bg-[#1A1A1A] text-white px-8 pt-16 pb-24">
        <button
          onClick={onBack}
          className="mb-8 text-white/60 hover:text-white transition-colors flex items-center gap-2"
        >
          <ArrowRight className="w-5 h-5" strokeWidth={1} />
        </button>
        
        <div className="max-w-[440px] mx-auto">
          <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center mb-8">
            <Shield className="w-10 h-10" strokeWidth={1} />
          </div>
          
          <h1 className="text-4xl font-bold mb-4">
            سياسة الخصوصية
          </h1>
          
          <p className="text-white/60 font-light text-sm">
            آخر تحديث: 4 مارس 2026
          </p>
        </div>
      </div>

      {/* Content Card */}
      <div className="px-8 -mt-16 relative z-10 max-w-[440px] mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl border border-black/5 p-8">
          {/* Introduction */}
          <div className="mb-12">
            <p className="text-[#666666] font-light leading-relaxed">
              نحن في HAROUN SERVICES نلتزم بحماية خصوصيتك وبياناتك الشخصية. هذه السياسة توضح كيفية جمعنا واستخدامنا وحماية معلوماتك.
            </p>
          </div>

          {/* Sections */}
          <div className="space-y-10">
            {/* Section 1 */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-[#F2F2F2] rounded-xl flex items-center justify-center">
                  <FileText className="w-5 h-5 text-[#1A1A1A]" strokeWidth={1} />
                </div>
                <h2 className="text-xl font-bold text-[#1A1A1A]">البيانات التي نجمعها</h2>
              </div>
              
              <div className="space-y-6">
                <div>
                  <p className="text-[#1A1A1A] font-medium mb-3">أ. البيانات الشخصية</p>
                  <ul className="space-y-2">
                    {['الاسم الكامل', 'البريد الإلكتروني', 'رقم الجوال', 'العنوان لتقديم خدمات الصيانة', 'الصورة الشخصية (اختياري)'].map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 bg-[#C9A860] rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-[#666666] font-light text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-[#1A1A1A] font-medium mb-3">ب. بيانات الحجز</p>
                  <ul className="space-y-2">
                    {['تفاصيل الخدمات المحجوزة', 'عدد الفنيين والساعات المطلوبة', 'التاريخ والوقت المفضل', 'متطلبات خاصة للخدمة', 'سجل الحجوزات السابقة'].map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 bg-[#C9A860] rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-[#666666] font-light text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-[#1A1A1A] font-medium mb-3">ج. بيانات الاستخدام</p>
                  <ul className="space-y-2">
                    {['تاريخ ووقت استخدام التطبيق', 'الصفحات والخدمات التي تتصفحها', 'نوع الجهاز ونظام التشغيل', 'عنوان IP'].map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 bg-[#C9A860] rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-[#666666] font-light text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Section 2 */}
            <div className="h-px bg-black/5"></div>
            
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-[#F2F2F2] rounded-xl flex items-center justify-center">
                  <Eye className="w-5 h-5 text-[#1A1A1A]" strokeWidth={1} />
                </div>
                <h2 className="text-xl font-bold text-[#1A1A1A]">كيف نستخدم بياناتك</h2>
              </div>
              
              <ul className="space-y-2">
                {[
                  'تنفيذ وإدارة حجوزات خدمات الصيانة والإصلاحات',
                  'التواصل معك بشأن حجوزاتك والتحديثات',
                  'تحسين خدماتنا وتجربة المستخدم',
                  'إرسال العروض الخاصة (يمكنك إلغاء الاشتراك)',
                  'ضمان الأمان ومنع الاحتيال',
                  'الامتثال للمتطلبات القانونية'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-[#C9A860] rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-[#666666] font-light text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Section 3 */}
            <div className="h-px bg-black/5"></div>
            
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-[#F2F2F2] rounded-xl flex items-center justify-center">
                  <UserCheck className="w-5 h-5 text-[#1A1A1A]" strokeWidth={1} />
                </div>
                <h2 className="text-xl font-bold text-[#1A1A1A]">مشاركة البيانات</h2>
              </div>
              
              <p className="text-[#666666] font-light text-sm mb-4 leading-relaxed">
                نحن لا نبيع أو نؤجر بياناتك الشخصية لأطراف ثالثة. قد نشاركك معلوماتك فقط في الحالات التالية:
              </p>
              
              <div className="space-y-3">
                <div className="bg-[#F2F2F2] rounded-xl p-4">
                  <p className="text-[#1A1A1A] font-medium text-sm mb-1">الفنيين المعتمدين</p>
                  <p className="text-[#999999] text-xs font-light">لتنفيذ خدمات الصيانة المحجوزة في منزلك</p>
                </div>
                <div className="bg-[#F2F2F2] rounded-xl p-4">
                  <p className="text-[#1A1A1A] font-medium text-sm mb-1">مقدمي الخدمات</p>
                  <p className="text-[#999999] text-xs font-light">مثل خدمات الدفع والنقل (عند الحاجة)</p>
                </div>
                <div className="bg-[#F2F2F2] rounded-xl p-4">
                  <p className="text-[#1A1A1A] font-medium text-sm mb-1">الجهات القانونية</p>
                  <p className="text-[#999999] text-xs font-light">عند الطلب القانوني أو لحماية حقوقنا</p>
                </div>
              </div>
            </div>

            {/* Section 4 */}
            <div className="h-px bg-black/5"></div>
            
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-[#F2F2F2] rounded-xl flex items-center justify-center">
                  <Lock className="w-5 h-5 text-[#1A1A1A]" strokeWidth={1} />
                </div>
                <h2 className="text-xl font-bold text-[#1A1A1A]">حماية البيانات</h2>
              </div>
              
              <p className="text-[#666666] font-light text-sm mb-4 leading-relaxed">
                نتخذ إجراءات أمنية صارمة لحماية بياناتك:
              </p>
              
              <ul className="space-y-2">
                {[
                  'تشفير البيانات أثناء النقل والتخزين',
                  'التخزين المحلي الآمن في جهازك',
                  'وصول محدود للبيانات الشخصية',
                  'مراجعة دورية لإجراءات الأمان'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-[#C9A860] rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-[#666666] font-light text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Section 5 */}
            <div className="h-px bg-black/5"></div>
            
            <div>
              <h2 className="text-xl font-bold text-[#1A1A1A] mb-4">حقوقك</h2>
              
              <p className="text-[#666666] font-light text-sm mb-4">لديك الحق في:</p>
              
              <ul className="space-y-2">
                {[
                  'الوصول إلى بياناتك الشخصية وتحديثها',
                  'حذف حسابك وجميع بياناتك',
                  'سحب موافقتك على معالجة البيانات',
                  'تقديم شكوى بشأن كيفية معالجة بياناتك',
                  'إلغاء الاشتراك من الرسائل التسويقية'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-[#C9A860] rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-[#666666] font-light text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="h-px bg-black/5"></div>
            
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-[#F2F2F2] rounded-xl flex items-center justify-center">
                  <Mail className="w-5 h-5 text-[#1A1A1A]" strokeWidth={1} />
                </div>
                <h2 className="text-xl font-bold text-[#1A1A1A]">اتصل بنا</h2>
              </div>
              
              <p className="text-[#666666] font-light text-sm mb-6 leading-relaxed">
                إذا كانت لديك أي أسئلة أو استفسارات حول سياسة الخصوصية، يرجى التواصل معنا:
              </p>
              
              <div className="bg-[#1A1A1A] rounded-2xl p-6 space-y-3">
                <div>
                  <p className="text-white/40 text-xs mb-1">البريد الإلكتروني</p>
                  <p className="text-white font-light" dir="ltr">privacy@harounservicesgeneraux.site</p>
                </div>
                <div className="h-px bg-white/10"></div>
                <div>
                  <p className="text-white/40 text-xs mb-1">الجوال</p>
                  <p className="text-white font-light" dir="ltr">+966 555 888 999</p>
                </div>
                <div className="h-px bg-white/10"></div>
                <div>
                  <p className="text-white/40 text-xs mb-1">الموقع</p>
                  <p className="text-white font-light" dir="ltr">harounservicesgeneraux.site</p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-12 pt-8 border-t border-black/5 text-center">
            <p className="text-[#CCCCCC] text-xs">
              HAROUN SERVICES © 2026
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}