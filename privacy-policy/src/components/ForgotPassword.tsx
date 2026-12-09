import { useState } from 'react';

interface ForgotPasswordProps {
  onBack: () => void;
}

export function ForgotPassword({ onBack }: ForgotPasswordProps) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-white" dir="rtl">
        <div className="max-w-[440px] w-full mx-auto">
          {/* Hero Section with Image */}
          <div className="relative h-[320px] overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1689626696803-13a6dd2c1519?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBzZWN1cml0eSUyMGxvY2slMjBkb29yfGVufDF8fHx8MTc3MjI5Nzc0MHww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="تم الإرسال"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 px-8 pb-12">
              <h1 className="text-6xl font-bold text-white mb-3">تم الإرسال</h1>
              <p className="text-white/80 text-lg font-light">تحقق من بريدك الإلكتروني</p>
            </div>
          </div>

          {/* Success Content */}
          <div className="px-8 py-12">
            {/* Success Message */}
            <div className="bg-[#C9A860]/10 border border-[#C9A860]/20 rounded-3xl p-8 mb-8">
              <div className="text-center">
                <div className="w-20 h-20 bg-[#C9A860] rounded-full flex items-center justify-center mx-auto mb-6">
                  <div className="text-white text-4xl">✓</div>
                </div>
                <h2 className="text-2xl font-bold text-[#1A1A1A] mb-4">
                  تم إرسال رابط الاستعادة
                </h2>
                <p className="text-[#666666] font-light leading-relaxed">
                  تم إرسال رابط لإعادة تعيين كلمة المرور إلى
                </p>
                <p className="text-[#1A1A1A] font-medium mt-2" dir="ltr">
                  {email}
                </p>
              </div>
            </div>

            {/* Instructions */}
            <div className="space-y-6 mb-12">
              <p className="text-[#666666] text-xs tracking-wider">الخطوات التالية</p>
              
              <div className="space-y-4">
                {[
                  { number: '1', text: 'افتح بريدك الإلكتروني' },
                  { number: '2', text: 'اضغط على رابط إعادة تعيين كلمة المرور' },
                  { number: '3', text: 'أنشئ كلمة مرور جديدة' },
                  { number: '4', text: 'سجل الدخول بكلمة المرور الجديدة' }
                ].map((step) => (
                  <div key={step.number} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#F2F2F2] flex items-center justify-center flex-shrink-0">
                      <span className="text-[#1A1A1A] font-medium">{step.number}</span>
                    </div>
                    <p className="text-[#666666] pt-2 font-light">{step.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Info Box */}
            <div className="bg-[#F2F2F2] rounded-3xl p-8 mb-8">
              <p className="text-[#666666] font-light leading-relaxed text-center">
                لم يصلك البريد؟ تحقق من صندوق البريد المهمل (Spam)، أو حاول الإرسال مرة أخرى بعد قليل.
              </p>
            </div>

            {/* Back Button */}
            <button
              onClick={onBack}
              className="w-full bg-[#1A1A1A] text-white rounded-full py-6 font-medium hover:bg-[#C9A860] transition-all"
            >
              العودة لتسجيل الدخول
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      <div className="max-w-[440px] w-full mx-auto">
        {/* Hero Section with Image */}
        <div className="relative h-[320px] overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1689626696803-13a6dd2c1519?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBzZWN1cml0eSUyMGxvY2slMjBkb29yfGVufDF8fHx8MTc3MjI5Nzc0MHww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="استعادة الحساب"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"></div>
          <div className="absolute bottom-0 left-0 right-0 px-8 pb-12">
            <button
              onClick={onBack}
              className="text-white/80 text-sm mb-6 hover:text-white transition-colors"
            >
              ← العودة
            </button>
            <h1 className="text-6xl font-bold text-white mb-3">استعادة الحساب</h1>
            <p className="text-white/80 text-lg font-light">سنرسل لك رابط إعادة التعيين</p>
          </div>
        </div>

        {/* Forgot Password Form */}
        <div className="px-8 py-12">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Info Box */}
            <div className="bg-[#F2F2F2] rounded-3xl p-8">
              <p className="text-[#666666] font-light leading-relaxed">
                أدخل بريدك الإلكتروني المسجل وسنرسل لك رابطاً لإعادة تعيين كلمة المرور.
              </p>
            </div>

            {/* Email Input */}
            <div>
              <label className="text-[#666666] text-xs tracking-wider block mb-4">
                البريد الإلكتروني
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@email.com"
                required
                className="w-full px-0 py-6 text-xl font-light text-[#1A1A1A] border-b-2 border-[#F2F2F2] focus:border-[#1A1A1A] focus:outline-none transition-colors bg-transparent placeholder:text-[#CCCCCC]"
                dir="ltr"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-[#1A1A1A] text-white rounded-full py-6 font-medium hover:bg-[#C9A860] transition-all mt-8"
            >
              إرسال رابط الاستعادة
            </button>
          </form>

          {/* Security Note */}
          <div className="mt-16 pt-8 border-t border-black/5">
            <p className="text-[#666666] text-xs tracking-wider mb-4">معلومة أمنية</p>
            <div className="space-y-3">
              {[
                'الرابط صالح لمدة 24 ساعة فقط',
                'يمكن استخدام الرابط مرة واحدة فقط',
                'لن نطلب منك كلمة المرور عبر البريد الإلكتروني'
              ].map((note, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-[#C9A860] rounded-full mt-2"></div>
                  <p className="text-[#666666] font-light text-sm">{note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
