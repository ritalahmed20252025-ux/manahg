
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import GradeGrid from './components/GradeGrid';
import SubjectView from './components/SubjectView';
import AIChatbot from './components/AIChatbot';
import { Grade } from './types';
// Added BookOpen to the imports from lucide-react to fix line 86 error
import { GraduationCap, ShieldCheck, Zap, BookOpen } from 'lucide-react';

const App: React.FC = () => {
  const [selectedGrade, setSelectedGrade] = useState<Grade | null>(null);

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-green-100 selection:text-green-900">
      <Navbar />
      
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {!selectedGrade ? (
          <>
            {/* Hero Section */}
            <section className="py-12 md:py-20 text-center space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-green-50 text-green-700 rounded-full text-sm font-bold border border-green-100 mb-4 animate-in fade-in slide-in-from-top-4 duration-700">
                <Zap size={16} />
                <span>جميع مناهج 1446 محدثة الآن</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-black text-gray-900 leading-tight">
                كل ما يحتاجه الطالب <br />
                <span className="text-green-600">في مكان واحد</span>
              </h1>
              <p className="max-w-2xl mx-auto text-lg text-gray-500 leading-relaxed">
                تصفح الكتب الدراسية، الحلول النموذجية، ونماذج الاختبارات لجميع المراحل الدراسية في المملكة العربية السعودية بكل سهولة.
              </p>
              
              <div className="flex flex-wrap justify-center gap-4 pt-4">
                <div className="flex items-center gap-2 text-sm font-medium text-gray-600 bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-100">
                  <GraduationCap size={18} className="text-green-500" />
                  <span>مناهج رسمية</span>
                </div>
                <div className="flex items-center gap-2 text-sm font-medium text-gray-600 bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-100">
                  <ShieldCheck size={18} className="text-green-500" />
                  <span>حلول معتمدة</span>
                </div>
              </div>
            </section>

            <GradeGrid onGradeSelect={setSelectedGrade} />
          </>
        ) : (
          <SubjectView 
            grade={selectedGrade} 
            onBack={() => setSelectedGrade(null)} 
          />
        )}
      </main>

      {/* Stats/SEO Section */}
      {!selectedGrade && (
        <section className="bg-white border-y border-gray-100 mt-20 py-12">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-gray-900">1.5M+</div>
              <div className="text-gray-500 text-sm">طالب وطالبة</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gray-900">50K+</div>
              <div className="text-gray-500 text-sm">ملف PDF</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gray-900">12+</div>
              <div className="text-gray-500 text-sm">سنوات خبرة</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gray-900">100%</div>
              <div className="text-gray-500 text-sm">مجانية تماماً</div>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center text-white">
                <BookOpen size={20} />
              </div>
              <span className="text-xl font-bold text-white">منصة المناهج</span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              المنصة التعليمية الأولى في المملكة العربية السعودية لتوفير المصادر التعليمية والحلول النموذجية للطلاب والمعلمين.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">روابط سريعة</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-green-500 transition-colors">عن المنصة</a></li>
              <li><a href="#" className="hover:text-green-500 transition-colors">اتصل بنا</a></li>
              <li><a href="#" className="hover:text-green-500 transition-colors">سياسة الخصوصية</a></li>
              <li><a href="#" className="hover:text-green-500 transition-colors">خريطة الموقع</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">تواصل معنا</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors">
                𝕏
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors">
                f
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors">
                in
              </a>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} منصة المناهج السعودية. جميع الحقوق محفوظة.
        </div>
      </footer>

      <AIChatbot />
    </div>
  );
};

export default App;
