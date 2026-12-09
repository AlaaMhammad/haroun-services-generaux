import { User, FileText, CheckCircle, AlertTriangle, ArrowDown } from "lucide-react";
import step1Image from "figma:asset/92892742aba8fa7a511e7cac77cddb27ad614a43.png";
import step2Image from "figma:asset/5d5a082809a0c7fd94a3ba66e3b4327f473ba10a.png";
import step3Image from "figma:asset/c6ccb7d0d4abd9a4fb6d59dbba55da30d41d0ba2.png";
import logoImage from "figma:asset/bea729f6576958a2844a7c0da14a38d8ec5b3abe.png";

export function DeleteAccountGuide() {
  const steps = [
    {
      number: 1,
      icon: User,
      title: "اضغط على الملف الشخصي",
      description: "في أسفل التطبيق، اضغط على \"الملف الشخصي\" للوصول إلى صفحة حسابك وإعداداتك الشخصية.",
      image: step1Image
    },
    {
      number: 2,
      icon: FileText,
      title: "ابحث عن زر حذف الحساب",
      description: 'في صفحة الإعدادات، مرر للأسفل حتى تجد زر "حذف الحساب نهائياً" باللون الوردي/الأحمر.',
      image: step2Image
    },
    {
      number: 3,
      icon: CheckCircle,
      title: "تأكيد حذف الحساب",
      description: 'ستظهر نافذة تأكيد تحذرك من أن العملية نهائية ولا يمكن التراجع عنها. اضغط على زر "نعم، احذف حسابي" لإتمام الحذف، أو "إلغاء" للعودة.',
      image: step3Image
    }
  ];

  return (
    <div className="min-h-screen" dir="rtl" style={{ background: 'linear-gradient(135deg, #fafafa 0%, #f5f5f5 50%, #eeeeee 100%)' }}>
      {/* Header */}
      <div className="text-white py-16 px-4" style={{ background: 'linear-gradient(135deg, #212121 0%, #424242 25%, #616161 50%, #757575 75%, #9e9e9e 100%)' }}>
        <div className="max-w-6xl mx-auto text-center">
          <div className="bg-white rounded-3xl w-72 h-72 mx-auto mb-6 flex items-center justify-center shadow-2xl p-12">
            <img
              src={logoImage} 
              alt="HAROUN SERVICES Logo" 
              className="w-full h-full object-contain"
            />
          </div>
          <h1 className="text-4xl mb-2">حذف الحساب على التطبيق</h1>
          <h2 className="text-3xl mb-1">HAROUN SERVICES</h2>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Warning Banner */}
        <div className="p-6 rounded-3xl mb-12 flex gap-4" style={{ background: 'linear-gradient(to right, #ffebee, #fce4ec)', borderRight: '4px solid #d32f2f' }}>
          <AlertTriangle className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: '#c62828' }} />
          <div>
            <h3 className="text-lg mb-2" style={{ color: '#b71c1c' }}>تحذير هام</h3>
            <p style={{ color: '#c62828' }}>
              حذف حسابك إجراء نهائي ولا يمكن التراجع عنه. سيتم حذف جميع بياناتك الشخصية، حجوزاتك، طلباتك، وجميع معلوماتك بشكل نهائي من HAROUN SERVICES ولن تتمكن من استرجاعها أبداً.
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-12">
          {steps.map((step, index) => (
            <div key={step.number}>
              <div className="bg-white rounded-3xl shadow-xl p-8 hover:shadow-2xl transition-shadow" style={{ border: '2px solid transparent', backgroundImage: 'linear-gradient(white, white), linear-gradient(135deg, #424242, #616161, #757575)', backgroundOrigin: 'border-box', backgroundClip: 'padding-box, border-box' }}>
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  {/* Content Side */}
                  <div className="order-2 md:order-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 text-white rounded-full flex items-center justify-center text-2xl flex-shrink-0 shadow-lg" style={{ background: 'linear-gradient(135deg, #424242, #757575)' }}>
                        {step.number}
                      </div>
                      <step.icon className="w-10 h-10" style={{ color: '#424242' }} />
                    </div>
                    <h3 className="text-3xl text-gray-800 mb-4">{step.title}</h3>
                    <p className="text-gray-600 text-lg leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Image Side */}
                  <div className="order-1 md:order-2">
                    <div className="relative">
                      <div className="rounded-3xl p-4 shadow-inner" style={{ background: 'linear-gradient(135deg, #fafafa, #f5f5f5)' }}>
                        <img
                          src={step.image} 
                          alt={`الخطوة ${step.number}`}
                          className="w-full h-auto rounded-2xl shadow-lg"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Arrow between steps */}
              {index < steps.length - 1 && (
                <div className="flex justify-center my-8">
                  <ArrowDown className="w-10 h-10 animate-bounce" style={{ color: '#616161' }} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}