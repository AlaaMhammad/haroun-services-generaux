import { Link, useParams } from 'react-router';
import { blogPosts } from '../data/blogPosts';
import { ArrowLeft, Clock, User, Share2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Navbar } from '../components/Navbar';

export function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center" dir="rtl">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-[#1A1A1A] mb-4">المقال غير موجود</h1>
          <Link to="/blog" className="text-[#C9A860] hover:underline">العودة للمدونة</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Hero Section */}
      <header className="relative h-[60vh] overflow-hidden">
        <img 
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"></div>
        
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-4xl mx-auto px-8 pb-16 w-full">
            <Link 
              to="/blog"
              className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
              <span className="text-sm">العودة للمدونة</span>
            </Link>
            
            <div className="flex items-center gap-6 text-white/80 text-sm mb-6">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" strokeWidth={1.5} />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" strokeWidth={1.5} />
                <span>{post.readTime}</span>
              </div>
              <span>•</span>
              <span>{post.date}</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
              {post.title}
            </h1>
          </div>
        </div>
      </header>

      {/* Article Content */}
      <article className="py-20 px-8">
        <div className="max-w-3xl mx-auto">
          <div className="prose prose-lg max-w-none">
            <ReactMarkdown
              components={{
                h1: ({ children }) => (
                  <h1 className="text-5xl font-bold text-[#1A1A1A] mb-8 mt-16">{children}</h1>
                ),
                h2: ({ children }) => (
                  <h2 className="text-4xl font-bold text-[#1A1A1A] mb-6 mt-12">{children}</h2>
                ),
                h3: ({ children }) => (
                  <h3 className="text-3xl font-bold text-[#1A1A1A] mb-4 mt-8">{children}</h3>
                ),
                p: ({ children }) => (
                  <p className="text-[#666666] text-lg leading-relaxed mb-6 font-light">{children}</p>
                ),
                a: ({ href, children }) => (
                  <a 
                    href={href} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-[#C9A860] hover:text-[#B8975A] underline font-medium"
                  >
                    {children}
                  </a>
                ),
                ul: ({ children }) => (
                  <ul className="list-none space-y-3 mb-8 mr-6">{children}</ul>
                ),
                li: ({ children }) => (
                  <li className="text-[#666666] text-lg font-light flex items-start gap-3">
                    <span className="text-[#C9A860] mt-2">•</span>
                    <span>{children}</span>
                  </li>
                ),
                code: ({ className, children }) => {
                  const isBlock = className?.includes('language-');
                  if (isBlock) {
                    return (
                      <pre className="bg-[#1A1A1A] text-white p-8 rounded-2xl overflow-x-auto my-8">
                        <code className="text-sm font-mono" dir="ltr">{children}</code>
                      </pre>
                    );
                  }
                  return (
                    <code className="bg-[#F2F2F2] text-[#C9A860] px-2 py-1 rounded text-sm font-mono">
                      {children}
                    </code>
                  );
                },
                blockquote: ({ children }) => (
                  <blockquote className="border-r-4 border-[#C9A860] pr-6 py-4 my-8 bg-[#F2F2F2] rounded-r-2xl">
                    {children}
                  </blockquote>
                ),
                strong: ({ children }) => (
                  <strong className="font-bold text-[#1A1A1A]">{children}</strong>
                ),
              }}
            >
              {post.content}
            </ReactMarkdown>
          </div>

          {/* Share Section */}
          <div className="mt-16 pt-12 border-t border-[#F2F2F2]">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-[#1A1A1A]">شارك المقال</h3>
              <button className="flex items-center gap-2 bg-[#F2F2F2] hover:bg-[#E8E8E8] text-[#1A1A1A] px-6 py-3 rounded-full transition-all">
                <Share2 className="w-4 h-4" strokeWidth={1.5} />
                <span className="text-sm font-medium">مشاركة</span>
              </button>
            </div>
          </div>

          {/* Author Box */}
          <div className="mt-16 bg-gradient-to-br from-[#C9A860]/10 to-[#C9A860]/5 rounded-3xl p-8">
            <div className="flex items-start gap-6">
              <div className="w-20 h-20 bg-[#C9A860] rounded-2xl flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
                HD
              </div>
              <div>
                <h4 className="text-2xl font-bold text-[#1A1A1A] mb-2">فريق Hoska Dev</h4>
                <p className="text-[#666666] font-light leading-relaxed mb-4">
                  فريق محترف متخصص في تطوير تطبيقات الويب والموبايل باستخدام أحدث التقنيات. 
                  نساعد الشركات على تحقيق التحول الرقمي من خلال حلول برمجية مبتكرة وفعالة.
                </p>
                <a 
                  href="https://hoskadev.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#C9A860] hover:text-[#B8975A] font-medium transition-colors"
                >
                  <span>زيارة موقع Hoska Dev</span>
                  <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Related Posts */}
      <section className="py-20 px-8 bg-[#F2F2F2]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-[#1A1A1A] mb-12">مقالات ذات صلة</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {blogPosts
              .filter(p => p.slug !== slug)
              .slice(0, 3)
              .map((relatedPost) => (
                <Link 
                  key={relatedPost.slug}
                  to={`/blog/${relatedPost.slug}`}
                  className="group"
                >
                  <article className="bg-white rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={relatedPost.image}
                        alt={relatedPost.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    </div>
                    
                    <div className="p-6">
                      <p className="text-[#999999] text-xs mb-3">{relatedPost.date}</p>
                      <h3 className="text-xl font-bold text-[#1A1A1A] mb-3 group-hover:text-[#C9A860] transition-colors">
                        {relatedPost.title}
                      </h3>
                      <p className="text-[#666666] font-light text-sm">
                        {relatedPost.excerpt}
                      </p>
                    </div>
                  </article>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-8 bg-[#1A1A1A]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            هل أعجبك المحتوى؟
          </h2>
          <p className="text-white/80 text-lg font-light mb-8">
            تابعنا للمزيد من المقالات التقنية المتخصصة من فريق <strong className="text-[#C9A860]">Hoska Dev</strong>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="https://hoskadev.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-[#C9A860] hover:bg-[#B8975A] text-white px-10 py-4 rounded-full font-medium transition-all shadow-2xl"
            >
              زيارة Hoska Dev
            </a>
            <Link
              to="/blog"
              className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-10 py-4 rounded-full font-medium transition-all border border-white/30"
            >
              المزيد من المقالات
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0D0D0D] text-white py-16 px-8">
        <div className="max-w-6xl mx-auto text-center">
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
      </footer>
    </div>
  );
}