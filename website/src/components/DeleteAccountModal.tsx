import { AlertTriangle, X } from 'lucide-react';

interface DeleteAccountModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function DeleteAccountModal({ isOpen, onConfirm, onCancel }: DeleteAccountModalProps) {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-8" 
      dir="rtl"
      onClick={onCancel}
    >
      <div 
        className="bg-white rounded-3xl max-w-[400px] w-full animate-scale-in shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative px-8 pt-8 pb-6">
          <button
            onClick={onCancel}
            className="absolute top-6 left-6 text-[#999999] hover:text-[#1A1A1A] transition-colors"
          >
            <X className="w-6 h-6" strokeWidth={1} />
          </button>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertTriangle className="w-8 h-8 text-red-500" strokeWidth={1.5} />
            </div>
            <h2 className="text-2xl font-bold text-[#1A1A1A] mb-2">
              تأكيد حذف الحساب
            </h2>
            <p className="text-[#999999] font-light text-sm">
              هذا الإجراء لا يمكن التراجع عنه
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="px-8 pb-8 space-y-6">
          {/* Warning Message */}
          <div className="bg-red-50 border border-red-200 rounded-2xl p-5">
            <p className="text-[#1A1A1A] font-medium text-center text-sm leading-relaxed">
              سيتم حذف جميع بياناتك وحجوزاتك بشكل نهائي ولن تتمكن من استعادتها
            </p>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <button
              onClick={onConfirm}
              className="w-full bg-red-500 hover:bg-red-600 text-white rounded-full py-4 font-medium transition-all"
            >
              نعم، احذف حسابي
            </button>
            
            <button
              onClick={onCancel}
              className="w-full bg-[#F2F2F2] hover:bg-[#E8E8E8] text-[#1A1A1A] rounded-full py-4 font-medium transition-all"
            >
              إلغاء
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.95) translateY(10px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        .animate-scale-in {
          animation: scale-in 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
      `}</style>
    </div>
  );
}
