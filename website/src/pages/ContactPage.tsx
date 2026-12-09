import { Link } from 'react-router';
import { useState } from 'react';
import { ArrowLeft, Mail, Phone, MapPin, Send } from 'lucide-react';
import { Navbar } from '../components/Navbar';

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // هنا يمكن إضافة منطق الإرسال الفعلي
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Header */}
      <header className="bg-[#1A1A1A] text-white py-20 px-8">
        <div className="max-w-6xl mx-auto">
          <Link 
            to="/"
            className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            <span className="text-sm">العودة للرئيسية</span>
          </Link>
          
          <h1 className="text-6xl font-bold mb-6">تواصل معنا</h1>
          <p className="text-white/80 text-xl font-light max-w-3xl">
            نحن هنا للإجابة على استفساراتك ومساعدتك في الحصول على أفضل خدماتنا
          </p>
        </div>
      </header>

      {/* Contact Info */}
      <section className="py-20 px-8 bg-[#F2F2F2]">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl p-8 text-center hover:shadow-2xl transition-all">
              <div className="w-16 h-16 bg-[#C9A860]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Phone className="w-8 h-8 text-[#C9A860]" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold text-[#1A1A1A] mb-3">اتصل بنا</h3>
              <p className="text-[#666666] font-light mb-4">متاحون على مدار الساعة</p>
              <a href="tel:+966501234567" className="text-[#C9A860] font-medium" dir="ltr">
                +966 50 123 4567
              </a>
            </div>

            <div className="bg-white rounded-3xl p-8 text-center hover:shadow-2xl transition-all">
              <div className="w-16 h-16 bg-[#C9A860]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Mail className="w-8 h-8 text-[#C9A860]" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold text-[#1A1A1A] mb-3">راسلنا</h3>
              <p className="text-[#666666] font-light mb-4">نرد خلال 24 ساعة</p>
              <a href="mailto:info@harounservicesgeneraux.site" className="text-[#C9A860] font-medium" dir="ltr">
                info@harounservicesgeneraux.site
              </a>
            </div>

            <div className="bg-white rounded-3xl p-8 text-center hover:shadow-2xl transition-all">
              <div className="w-16 h-16 bg-[#C9A860]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <MapPin className="w-8 h-8 text-[#C9A860]" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold text-[#1A1A1A] mb-3">موقعنا</h3>
              <p className="text-[#666666] font-light mb-4">زوروا مقرنا</p>
              <p className="text-[#C9A860] font-medium">
                الرياض، المملكة العربية السعودية
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-[#1A1A1A] mb-6">أرسل لنا رسالة</h2>
            <p className="text-[#666666] text-lg font-light">
              املأ النموذج وسنتواصل معك في أقرب وقت
            </p>
          </div>

          <form onSubmit={handleSubmit} className="bg-[#F2F2F2] rounded-3xl p-12">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-[#1A1A1A] font-medium mb-3">الاسم الكامل</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-white border-0 rounded-2xl px-6 py-4 text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#C9A860]"
                  placeholder="أحمد محمد"
                />
              </div>

              <div>
                <label className="block text-[#1A1A1A] font-medium mb-3">البريد الإلكتروني</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  dir="ltr"
                  className="w-full bg-white border-0 rounded-2xl px-6 py-4 text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#C9A860]"
                  placeholder="ahmad@example.com"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-[#1A1A1A] font-medium mb-3">رقم الجوال</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  dir="ltr"
                  className="w-full bg-white border-0 rounded-2xl px-6 py-4 text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#C9A860]"
                  placeholder="+966 50 123 4567"
                />
              </div>

              <div>
                <label className="block text-[#1A1A1A] font-medium mb-3">الموضوع</label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full bg-white border-0 rounded-2xl px-6 py-4 text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#C9A860]"
                >
                  <option value="">اختر الموضوع</option>
                  <option value="service">استفسار عن خدمة</option>
                  <option value="booking">حجز خدمة</option>
                  <option value="complaint">شكوى</option>
                  <option value="suggestion">اقتراح</option>
                  <option value="other">أخرى</option>
                </select>
              </div>
            </div>

            <div className="mb-8">
              <label className="block text-[#1A1A1A] font-medium mb-3">الرسالة</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full bg-white border-0 rounded-2xl px-6 py-4 text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#C9A860] resize-none"
                placeholder="اكتب رسالتك هنا..."
              />
            </div>

            {submitted && (
              <div className="mb-6 bg-green-50 border-2 border-green-200 text-green-800 px-6 py-4 rounded-2xl text-center">
                <p className="font-medium">شكراً لك! تم إرسال رسالتك بنجاح. سنتواصل معك قريباً.</p>
              </div>
            )}

            <button
              type="submit"
              disabled={submitted}
              className="w-full bg-[#C9A860] hover:bg-[#B8975A] disabled:bg-[#999999] text-white py-5 rounded-full font-medium transition-all flex items-center justify-center gap-3 shadow-lg hover:shadow-xl disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5" strokeWidth={1.5} />
              <span>{submitted ? 'تم الإرسال' : 'إرسال الرسالة'}</span>
            </button>
          </form>
        </div>
      </section>

      {/* Hoska Dev Section */}
      <section className="py-20 px-8 bg-gradient-to-br from-[#C9A860] to-[#B8975A]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            تطبيق HAROUN طوّر بواسطة Hoska Dev
          </h2>
          <p className="text-white/90 text-lg font-light mb-8 leading-relaxed">
            <strong>Hoska Dev</strong> هي شركة متخصصة في تطوير تطبيقات الويب والموبايل باستخدام أحدث التقنيات.
            نساعد الشركات والمشاريع على تحقيق أهدافها الرقمية من خلال حلول برمجية مبتكرة وفعالة.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <a 
              href="https://hoskadev.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-white hover:bg-[#F2F2F2] text-[#1A1A1A] px-10 py-4 rounded-full font-medium transition-all shadow-2xl"
            >
              زيارة موقع Hoska Dev
            </a>
            <a 
              href="https://www.linkedin.com/company/hoskadev" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-transparent hover:bg-white/10 backdrop-blur-sm text-white px-10 py-4 rounded-full font-medium transition-all border-2 border-white"
            >
              LinkedIn
            </a>
            <a 
              href="https://github.com/hoskadev" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-transparent hover:bg-white/10 backdrop-blur-sm text-white px-10 py-4 rounded-full font-medium transition-all border-2 border-white"
            >
              GitHub
            </a>
          </div>
          <p className="text-white/70 text-sm">
            هل لديك مشروع؟ تواصل مع <strong>Hoska Dev</strong> لبناء تطبيقك التالي
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1A1A1A] text-white py-16 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-[#C9A860]">HAROUN SERVICES</h3>
              <p className="text-white/60 font-light">
                تطبيق خدمات الانتقال والسكن
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">روابط سريعة</h4>
              <ul className="space-y-2 text-white/60 font-light">
                <li><Link to="/" className="hover:text-[#C9A860] transition-colors">الرئيسية</Link></li>
                <li><Link to="/app" className="hover:text-[#C9A860] transition-colors">التطبيق</Link></li>
                <li><Link to="/blog" className="hover:text-[#C9A860] transition-colors">المدونة</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">تطوير بواسطة</h4>
              <a 
                href="https://hoskadev.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#C9A860] hover:text-white transition-colors text-lg font-bold"
              >
                HOSKA DEV
              </a>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 text-center">
            <p className="text-white/40 text-sm font-light">
              © 2025 HAROUN SERVICES. جميع الحقوق محفوظة. طوّر بواسطة{' '}
              <a 
                href="https://hoskadev.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#C9A860] hover:underline"
              >
                Hoska Dev
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}