import { Link } from 'react-router';
import { ArrowLeft, Star, Download, MessageCircle, BookOpen, Check } from 'lucide-react';
import { Navbar } from '../components/Navbar';

export function LandingPage() {
  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1600"
            alt="Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/80"></div>
        </div>

        <div className="relative z-10 text-center px-8 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-[#C9A860]/20 backdrop-blur-sm px-6 py-3 rounded-full border border-[#C9A860]/30 mb-8">
            <span className="text-[#C9A860] text-sm tracking-wider">طوّرنا بواسطة</span>
            <a 
              href="https://hoskadev.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white font-bold hover:text-[#C9A860] transition-colors"
            >
              HOSKA DEV
            </a>
          </div>

          <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
            HAROUN SERVICES
            <span className="block text-[#C9A860]">خدمات الانتقال والسكن</span>
          </h1>
          
          <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            تطبيقك الموثوق لجميع خدمات الانتقال والصيانة المنزلية. نوفر لك أفضل المحترفين لتلبية احتياجاتك بكل سهولة واحترافية.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Link
              to="/app"
              className="bg-[#C9A860] hover:bg-[#B8975A] text-white px-12 py-5 rounded-full text-lg font-medium transition-all shadow-2xl hover:shadow-[#C9A860]/50 hover:scale-105"
            >
              ابدأ الآن
            </Link>
            
            <a
              href="#download"
              className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-12 py-5 rounded-full text-lg font-medium transition-all border border-white/30 flex items-center gap-3"
            >
              <Download className="w-5 h-5" strokeWidth={1.5} />
              <span>حمّل التطبيق</span>
            </a>
          </div>

          <div className="flex gap-8 justify-center text-white/80">
            <div className="text-center">
              <p className="text-4xl font-bold text-[#C9A860] mb-2">15K+</p>
              <p className="text-sm font-light">عميل راضٍ</p>
            </div>
            <div className="w-px bg-white/20"></div>
            <div className="text-center">
              <p className="text-4xl font-bold text-[#C9A860] mb-2">50+</p>
              <p className="text-sm font-light">خدمة متاحة</p>
            </div>
            <div className="w-px bg-white/20"></div>
            <div className="text-center">
              <p className="text-4xl font-bold text-[#C9A860] mb-2">4.9</p>
              <p className="text-sm font-light">تقييم العملاء</p>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-1.5 bg-white/50 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-32 px-8 bg-[#F2F2F2]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-[#C9A860] text-sm tracking-wider mb-4">خدماتنا</p>
            <h2 className="text-5xl font-bold text-[#1A1A1A] mb-6">
              كل ما تحتاجه في مكان واحد
            </h2>
            <p className="text-[#666666] text-lg font-light max-w-2xl mx-auto">
              نقدم مجموعة شاملة من الخدمات لتلبية جميع احتياجاتك
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "خدمات السباكة",
                desc: "فريق محترف لإصلاح وصيانة جميع أعمال السباكة",
                image: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=600"
              },
              {
                title: "الأعمال الكهربائية",
                desc: "كهربائيون معتمدون لجميع التركيبات والإصلاحات",
                image: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=600"
              },
              {
                title: "أعمال النجارة",
                desc: "نجارون مهرة لتصنيع وإصلاح الأثاث الخشبي",
                image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600"
              },
              {
                title: "أعمال الدهان",
                desc: "دهانون محترفون لتجديد مظهر منزلك",
                image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=600"
              },
              {
                title: "صيانة التكييف",
                desc: "فنيو تكييف متخصصون للصيانة والإصلاح",
                image: "https://images.unsplash.com/photo-1758798157512-f0a864c696c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaXIlMjBjb25kaXRpb25pbmclMjByZXBhaXIlMjB0ZWNobmljaWFuJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc3MjU5MjAwMnww&ixlib=rb-4.1.0&q=80&w=1080"
              },
              {
                title: "الصيانة العامة",
                desc: "فريق متكامل لجميع أعمال الصيانة المنزلية",
                image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600"
              }
            ].map((service, index) => (
              <div key={index} className="group">
                <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-[#1A1A1A] mb-3">{service.title}</h3>
                    <p className="text-[#666666] font-light leading-relaxed">{service.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[#C9A860] text-sm tracking-wider mb-4">لماذا نحن</p>
              <h2 className="text-5xl font-bold text-[#1A1A1A] mb-8">
                تجربة استثنائية في كل خدمة
              </h2>
              
              <div className="space-y-6">
                {[
                  "محترفون معتمدون ومدربون",
                  "أسعار شفافة بدون رسوم خفية",
                  "خدمة عملاء على مدار الساعة",
                  "ضمان الجودة على جميع الأعمال",
                  "حجز سريع وسهل عبر التطبيق",
                  "تتبع حالة الطلب بشكل مباشر"
                ].map((feature, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-[#C9A860]/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-[#C9A860]" strokeWidth={2.5} />
                    </div>
                    <p className="text-[#1A1A1A] text-lg">{feature}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800"
                alt="Features"
                className="w-full rounded-3xl shadow-2xl"
              />
              <div className="absolute -bottom-8 -right-8 bg-[#C9A860] text-white p-8 rounded-2xl shadow-2xl">
                <p className="text-5xl font-bold mb-2">4.9</p>
                <div className="flex gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-white" strokeWidth={0} />
                  ))}
                </div>
                <p className="text-sm font-light">من 15,000+ تقييم</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 px-8 bg-[#F2F2F2]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-[#C9A860] text-sm tracking-wider mb-4">آراء العملاء</p>
            <h2 className="text-5xl font-bold text-[#1A1A1A] mb-6">
              ماذا يقول عملاؤنا
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "أحمد محمد",
                role: "صاحب منزل",
                comment: "خدمة ممتازة واحترافية عالية. الفنيون محترفون جداً والأسعار معقولة. أنصح الجميع بالتطبيق!",
                rating: 5,
                image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400"
              },
              {
                name: "فاطمة السالم",
                role: "مديرة مكتب",
                comment: "استخدمت التطبيق لصيانة المكتب والخدمة كانت سريعة وبجودة عالية. التطبيق سهل الاستخدام جداً.",
                rating: 5,
                image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400"
              },
              {
                name: "خالد العتيبي",
                role: "رائد أعمال",
                comment: "تجربة رائعة من البداية للنهاية. الحجز سهل والفني وصل في الموعد. ممتاز!",
                rating: 5,
                image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400"
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all">
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#C9A860] text-[#C9A860]" strokeWidth={0} />
                  ))}
                </div>
                <p className="text-[#666666] leading-relaxed mb-8 font-light">
                  "{testimonial.comment}"
                </p>
                <div className="flex items-center gap-4">
                  <img 
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-[#1A1A1A] font-medium">{testimonial.name}</p>
                    <p className="text-[#999999] text-sm font-light">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Preview Section */}
      <section className="py-32 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-end mb-20">
            <div>
              <p className="text-[#C9A860] text-sm tracking-wider mb-4">مدونتنا</p>
              <h2 className="text-5xl font-bold text-[#1A1A1A]">آخر المقالات التقنية</h2>
            </div>
            <Link 
              to="/blog"
              className="flex items-center gap-2 text-[#C9A860] hover:text-[#B8975A] font-medium transition-colors"
            >
              <span>عرض الكل</span>
              <ArrowLeft className="w-5 h-5" strokeWidth={1.5} />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "تحسين أداء تطبيقات React",
                excerpt: "دليل شامل من فريق Hoska Dev",
                image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600",
                date: "4 مارس 2025"
              },
              {
                title: "معمارية ويب حديثة",
                excerpt: "خبرة Hoska Dev في التطوير المعاصر",
                image: "https://images.unsplash.com/photo-1618761714954-0b8cd0026356?w=600",
                date: "2 مارس 2025"
              },
              {
                title: "TypeScript في الإنتاج",
                excerpt: "دروس من مشاريع Hoska Dev الحقيقية",
                image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=600",
                date: "28 فبراير 2025"
              }
            ].map((post, index) => (
              <Link 
                key={index}
                to={`/blog/${['react-performance-optimization', 'modern-web-architecture', 'typescript-best-practices'][index]}`}
                className="group"
              >
                <div className="bg-[#F2F2F2] rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                  <div className="relative h-56 overflow-hidden">
                    <img 
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-8">
                    <p className="text-[#999999] text-xs tracking-wider mb-4">{post.date}</p>
                    <h3 className="text-2xl font-bold text-[#1A1A1A] mb-3 group-hover:text-[#C9A860] transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-[#666666] font-light">{post.excerpt}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-32 px-8 bg-[#1A1A1A]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-white mb-6">
            حمّل التطبيق الآن
          </h2>
          <p className="text-white/80 text-lg font-light mb-12 max-w-2xl mx-auto">
            متوفر على جميع المنصات. ابدأ تجربتك الآن واحصل على أفضل الخدمات بضغطة زر.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <a 
              href="#" 
              className="bg-white hover:bg-[#F2F2F2] text-[#1A1A1A] px-10 py-5 rounded-full font-medium transition-all flex items-center gap-3 shadow-2xl"
            >
              <Download className="w-6 h-6" strokeWidth={1.5} />
              <div className="text-right">
                <p className="text-xs opacity-70">التحميل من</p>
                <p className="font-bold">App Store</p>
              </div>
            </a>
            <a 
              href="#" 
              className="bg-white hover:bg-[#F2F2F2] text-[#1A1A1A] px-10 py-5 rounded-full font-medium transition-all flex items-center gap-3 shadow-2xl"
            >
              <Download className="w-6 h-6" strokeWidth={1.5} />
              <div className="text-right">
                <p className="text-xs opacity-70">التحميل من</p>
                <p className="font-bold">Google Play</p>
              </div>
            </a>
          </div>

          <div className="flex gap-12 justify-center text-white/60 text-sm">
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-[#C9A860]" strokeWidth={2} />
              <span>تحميل مجاني</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-[#C9A860]" strokeWidth={2} />
              <span>بدون إعلانات</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-[#C9A860]" strokeWidth={2} />
              <span>تحديثات منتظمة</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-8 bg-gradient-to-br from-[#C9A860] to-[#B8975A]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-white mb-6">
            جاهز للبدء؟
          </h2>
          <p className="text-white/90 text-lg font-light mb-12 max-w-2xl mx-auto">
            انضم إلى آلاف العملاء الراضين واحصل على أفضل خدمات الانتقال والصيانة
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/app"
              className="bg-white hover:bg-[#F2F2F2] text-[#1A1A1A] px-12 py-5 rounded-full text-lg font-medium transition-all shadow-2xl hover:scale-105"
            >
              ابدأ الآن مجاناً
            </Link>
            
            <Link
              to="/contact"
              className="bg-transparent hover:bg-white/10 backdrop-blur-sm text-white px-12 py-5 rounded-full text-lg font-medium transition-all border-2 border-white flex items-center gap-3"
            >
              <MessageCircle className="w-5 h-5" strokeWidth={1.5} />
              <span>تواصل معنا</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1A1A1A] text-white py-20 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div>
              <h3 className="text-3xl font-bold mb-6 text-[#C9A860]">HAROUN SERVICES</h3>
              <p className="text-white/60 font-light leading-relaxed">
                تطبيقك الموثوق لجميع خدمات الانتقال والصيانة المنزلية
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-6">الروابط السريعة</h4>
              <ul className="space-y-3 text-white/60 font-light">
                <li><Link to="/app" className="hover:text-[#C9A860] transition-colors">التطبيق</Link></li>
                <li><Link to="/blog" className="hover:text-[#C9A860] transition-colors">المدونة</Link></li>
                <li><Link to="/contact" className="hover:text-[#C9A860] transition-colors">تواصل معنا</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6">الخدمات</h4>
              <ul className="space-y-3 text-white/60 font-light">
                <li>خدمات السباكة</li>
                <li>الأعمال الكهربائية</li>
                <li>أعمال النجارة</li>
                <li>الصيانة العامة</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6">تطوير بواسطة</h4>
              <a 
                href="https://hoskadev.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#C9A860] hover:text-white transition-colors text-lg font-bold inline-block mb-4"
              >
                HOSKA DEV
              </a>
              <p className="text-white/60 font-light text-sm leading-relaxed">
                شريكك في التحول الرقمي وبناء حلول برمجية مبتكرة
              </p>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/40 text-sm font-light">
              © 2025 HAROUN SERVICES. جميع الحقوق محفوظة.
            </p>
            <div className="flex gap-6">
              <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-[#C9A860] transition-colors text-sm">
                الشروط والأحكام
              </a>
              <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-[#C9A860] transition-colors text-sm">
                سياسة الخصوصية
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}