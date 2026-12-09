import { Link } from 'react-router';
import { blogPosts } from '../data/blogPosts';
import { ArrowLeft, Clock, User } from 'lucide-react';
import { Navbar } from '../components/Navbar';

export function BlogPage() {
  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Navbar */}
      <Navbar />

      {/* Header */}
      <header className="bg-[#1A1A1A] text-white py-20 px-8 mt-20">
        <div className="max-w-6xl mx-auto">
          <Link 
            to="/"
            className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            <span className="text-sm">العودة للرئيسية</span>
          </Link>
          
          <h1 className="text-6xl font-bold mb-6">المدونة التقنية</h1>
          <p className="text-white/80 text-xl font-light max-w-3xl">
            مقالات متخصصة في البرمجة والتطوير من فريق <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#C9A860] hover:underline">Hoska Dev</a>
          </p>
        </div>
      </header>

      {/* Featured Post */}
      <section className="py-20 px-8 bg-[#F2F2F2]">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#C9A860] text-sm tracking-wider mb-6">القال المميز</p>
          
          <Link to={`/blog/${blogPosts[0].slug}`} className="group">
            <div className="bg-white rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="relative h-96 md:h-auto overflow-hidden">
                  <img 
                    src={blogPosts[0].image}
                    alt={blogPosts[0].title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent md:hidden"></div>
                </div>
                
                <div className="p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-6 text-[#999999] text-sm mb-6">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" strokeWidth={1.5} />
                      <span>{blogPosts[0].author}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" strokeWidth={1.5} />
                      <span>{blogPosts[0].readTime}</span>
                    </div>
                  </div>
                  
                  <h2 className="text-4xl font-bold text-[#1A1A1A] mb-6 group-hover:text-[#C9A860] transition-colors">
                    {blogPosts[0].title}
                  </h2>
                  
                  <p className="text-[#666666] text-lg font-light leading-relaxed mb-8">
                    {blogPosts[0].excerpt}
                  </p>
                  
                  <div className="flex items-center gap-2 text-[#C9A860] font-medium">
                    <span>اقرأ المزيد</span>
                    <ArrowLeft className="w-5 h-5 group-hover:translate-x-[-4px] transition-transform" strokeWidth={1.5} />
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* All Posts */}
      <section className="py-20 px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-[#1A1A1A] mb-12">جميع المقالات</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Link 
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group"
              >
                <article className="bg-[#F2F2F2] rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 h-full flex flex-col">
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  
                  <div className="p-8 flex-1 flex flex-col">
                    <div className="flex items-center gap-4 text-[#999999] text-xs mb-4">
                      <span>{post.date}</span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>
                    
                    <h3 className="text-2xl font-bold text-[#1A1A1A] mb-4 group-hover:text-[#C9A860] transition-colors">
                      {post.title}
                    </h3>
                    
                    <p className="text-[#666666] font-light leading-relaxed mb-6 flex-1">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center gap-2 text-[#C9A860] font-medium text-sm">
                      <span>اقرأ المقال</span>
                      <ArrowLeft className="w-4 h-4 group-hover:translate-x-[-4px] transition-transform" strokeWidth={1.5} />
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Hoska Dev CTA */}
      <section className="py-20 px-8 bg-gradient-to-br from-[#C9A860] to-[#B8975A]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            هل تحتاج خبراء في تطوير التطبيقات؟
          </h2>
          <p className="text-white/90 text-lg font-light mb-8">
            فريق <strong>Hoska Dev</strong> مستعد لمساعدتك في بناء تطبيقك التالي بأعلى معايير الجودة
          </p>
          <a 
            href="https://hoskadev.com/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block bg-white hover:bg-[#F2F2F2] text-[#1A1A1A] px-12 py-5 rounded-full text-lg font-medium transition-all shadow-2xl hover:scale-105"
          >
            تواصل مع Hoska Dev
          </a>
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
                <li><Link to="/contact" className="hover:text-[#C9A860] transition-colors">تواصل معنا</Link></li>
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
              © 2025 HAROUN SERVICES. جميع الحقوق محفوظة. طوّر بواسطة <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#C9A860] hover:underline">Hoska Dev</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}