import { useState } from 'react';
import { User } from '../types';
import { Eye, EyeOff } from 'lucide-react';

interface SignUpProps {
  onSignUp: (user: User) => void;
  onBack: () => void;
  onPrivacy?: () => void;
  onTerms?: () => void;
}

export function SignUp({ onSignUp, onBack, onPrivacy, onTerms }: SignUpProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      setError('يرجى ملء جميع الحقول المطلوبة');
      return;
    }

    if (formData.password.length < 6) {
      setError('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('كلمات المرور غير متطابقة');
      return;
    }

    if (!agreeToTerms) {
      setError('يرجى الموافقة على الش��وط والأحكام');
      return;
    }

    const newUser: User = {
      name: formData.name,
      email: formData.email,
      photoURL: 'https://images.unsplash.com/photo-1634482273093-f3f1abe5a8ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYXVkaSUyMGFyYWJpYW4lMjBtYW4lMjBwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMGJ1c2luZXNzfGVufDF8fHx8MTc3MjI5ODc2NXww&ixlib=rb-4.1.0&q=80&w=1080'
    };

    onSignUp(newUser);
  };

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      <div className="max-w-[440px] w-full mx-auto">
        {/* Hero Section with Image */}
        <div className="relative h-[320px] overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1613463212393-cccc5ca139c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwaG9tZSUyMG1vdmluZyUyMGJveGVzJTIwb3JnYW5pemVkfGVufDF8fHx8MTc3MjI5Nzc0MHww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="HAROUN SERVICES"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"></div>
          <div className="absolute bottom-0 left-0 right-0 px-8 pb-12">
            <h1 className="text-6xl font-bold text-white mb-3">انضم إلينا</h1>
            <p className="text-white/80 text-lg font-light">أنشئ حسابك الآن</p>
          </div>
        </div>

        {/* Sign Up Form */}
        <div className="px-8 py-12">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-3xl p-6">
                <p className="text-red-600 text-sm font-light">{error}</p>
              </div>
            )}

            {/* Name Input */}
            <div>
              <label className="text-[#666666] text-xs tracking-wider block mb-4">
                الاسم الكامل
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="أدخل اسمك الكامل"
                className="w-full px-0 py-6 text-xl font-light text-[#1A1A1A] border-b-2 border-[#F2F2F2] focus:border-[#1A1A1A] focus:outline-none transition-colors bg-transparent placeholder:text-[#CCCCCC]"
              />
            </div>

            {/* Email Input */}
            <div>
              <label className="text-[#666666] text-xs tracking-wider block mb-4">
                البريد الإلكتروني
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="example@email.com"
                className="w-full px-0 py-6 text-xl font-light text-[#1A1A1A] border-b-2 border-[#F2F2F2] focus:border-[#1A1A1A] focus:outline-none transition-colors bg-transparent placeholder:text-[#CCCCCC]"
                dir="ltr"
              />
            </div>

            {/* Password Input */}
            <div>
              <label className="text-[#666666] text-xs tracking-wider block mb-4">
                كلمة المرور
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="6 أحرف على الأقل"
                  className="w-full px-0 py-6 text-xl font-light text-[#1A1A1A] border-b-2 border-[#F2F2F2] focus:border-[#1A1A1A] focus:outline-none transition-colors bg-transparent placeholder:text-[#CCCCCC]"
                  dir="ltr"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-0 top-1/2 -translate-y-1/2 text-[#666666] hover:text-[#1A1A1A] transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" strokeWidth={1} />
                  ) : (
                    <Eye className="w-5 h-5" strokeWidth={1} />
                  )}
                </button>
              </div>
            </div>

            {/* Confirm Password Input */}
            <div>
              <label className="text-[#666666] text-xs tracking-wider block mb-4">
                تأكيد كلمة المرور
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  placeholder="أعد إدخال كلمة المرور"
                  className="w-full px-0 py-6 text-xl font-light text-[#1A1A1A] border-b-2 border-[#F2F2F2] focus:border-[#1A1A1A] focus:outline-none transition-colors bg-transparent placeholder:text-[#CCCCCC]"
                  dir="ltr"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute left-0 top-1/2 -translate-y-1/2 text-[#666666] hover:text-[#1A1A1A] transition-colors"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="w-5 h-5" strokeWidth={1} />
                  ) : (
                    <Eye className="w-5 h-5" strokeWidth={1} />
                  )}
                </button>
              </div>
            </div>

            {/* Terms and Conditions */}
            <div>
              <label className="flex items-start gap-4 cursor-pointer group">
                <div className="relative mt-1">
                  <input
                    type="checkbox"
                    checked={agreeToTerms}
                    onChange={(e) => setAgreeToTerms(e.target.checked)}
                    className="w-6 h-6 rounded-lg border-2 border-[#F2F2F2] checked:bg-[#1A1A1A] checked:border-[#1A1A1A] transition-all appearance-none cursor-pointer"
                  />
                  {agreeToTerms && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-3 h-3 bg-white rounded-sm"></div>
                    </div>
                  )}
                </div>
                <span className="text-[#666666] leading-relaxed flex-1">
                  أوافق على{' '}
                  <button
                    type="button"
                    onClick={onTerms}
                    className="text-[#1A1A1A] font-medium hover:text-[#C9A860] transition-colors"
                  >
                    شروط الاستخدام
                  </button>
                  {' '}و{' '}
                  <button
                    type="button"
                    onClick={onPrivacy}
                    className="text-[#1A1A1A] font-medium hover:text-[#C9A860] transition-colors"
                  >
                    سياسة الخصوصية
                  </button>
                </span>
              </label>
            </div>

            {/* Sign Up Button */}
            <button
              type="submit"
              className="w-full bg-[#1A1A1A] text-white rounded-full py-6 font-medium hover:bg-[#C9A860] transition-all mt-8"
            >
              إنشاء حساب
            </button>

            {/* Login Link */}
            <div className="text-center pt-6">
              <p className="text-[#666666]">
                لديك حساب بالفعل؟{' '}
                <button
                  type="button"
                  onClick={onBack}
                  className="text-[#1A1A1A] font-medium hover:text-[#C9A860] transition-colors"
                >
                  تسجيل الدخول
                </button>
              </p>
            </div>
          </form>

          {/* Benefits Section */}
          <div className="mt-16 pt-8 border-t border-black/5">
            <p className="text-[#666666] text-xs tracking-wider mb-6">مميزات الانضمام</p>
            <div className="space-y-4">
              {[
                'حجز سريع وسهل لجميع الخدمات',
                'متابعة حالة طلباتك لحظياً',
                'عروض وخصومات حصرية للأعضاء',
                'خدمة عملاء متاحة على مدار الساعة'
              ].map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-[#C9A860] rounded-full mt-2"></div>
                  <p className="text-[#666666] font-light">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}