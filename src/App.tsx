import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { useAuth } from "./context/AuthContext";
import { 
  BookOpen, 
  Users, 
  Star, 
  Code, 
  Palette, 
  TrendingUp, 
  Languages, 
  Briefcase, 
  User, 
  Search, 
  ChevronRight, 
  Play,
  CheckCircle2,
  ArrowRight,
  Menu,
  X
} from "lucide-react";

interface Stats {
  students: string;
  courses: string;
  mentors: string;
  rating: string;
}

interface Category {
  id: number;
  name: string;
  icon: string;
  count: number;
}

interface Course {
  id: number;
  title: string;
  instructor: string;
  price: string;
  rating: number;
  students: number;
  image: string;
}

interface Chapter {
  id: number;
  title: string;
  page: number;
}

interface Textbook {
  id: number;
  title: string;
  subtitle: string;
  authors: string;
  publisher: string;
  year: number;
  category: string;
  description: string;
  image: string;
  pdfUrl: string;
  viewUrl: string;
  chapters?: Chapter[];
}

const IconMap: Record<string, any> = {
  Code,
  Palette,
  TrendingUp,
  Languages,
  Briefcase,
  User
};

export default function App() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [textbooks, setTextbooks] = useState<Textbook[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Textbook | null>(null);
  const [isViewerOpen, setIsViewerOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [isDownloading, setIsDownloading] = useState(false);
  const { user, signInWithGoogle, logout } = useAuth();

  useEffect(() => {
    Promise.all([
      fetch("/api/stats").then(res => res.json()),
      fetch("/api/categories").then(res => res.json()),
      fetch("/api/featured-courses").then(res => res.json()),
      fetch("/api/textbooks").then(res => res.json())
    ]).then(([statsData, categoriesData, coursesData, textbooksData]) => {
      setStats(statsData);
      setCategories(categoriesData);
      setCourses(coursesData);
      setTextbooks(textbooksData);
    });
  }, []);

  const handleCategoryClick = (categoryName: string) => {
    if (categoryName === "Marketing") {
      const marketingBook = textbooks.find(b => b.category === "Marketing");
      if (marketingBook) {
        setSelectedBook(marketingBook);
      }
    } else if (categoryName === "Shaxsiy rivojlanish") {
      const selfDevBook = textbooks.find(b => b.category === "Shaxsiy rivojlanish");
      if (selfDevBook) {
        setSelectedBook(selfDevBook);
      }
    } else if (categoryName === "Biznes") {
      const businessBook = textbooks.find(b => b.category === "Biznes");
      if (businessBook) {
        setSelectedBook(businessBook);
      }
    }
  };

  const handleDownload = async (url: string, filename: string) => {
    setIsDownloading(true);
    try {
      const proxyUrl = `/api/proxy-download?url=${encodeURIComponent(url)}&filename=${encodeURIComponent(filename)}`;
      const link = document.createElement('a');
      link.href = proxyUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error("Download failed:", error);
    } finally {
      setTimeout(() => setIsDownloading(false), 2000);
    }
  };

  const goToPage = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-700">
      {/* Immersive Book Reader */}
      {isViewerOpen && selectedBook && (
        <div className="fixed inset-0 z-[110] bg-slate-950 flex flex-col md:flex-row overflow-hidden">
          {/* Reader Sidebar */}
          <div className="w-full md:w-80 bg-slate-900 border-r border-slate-800 flex flex-col h-1/3 md:h-full">
            <div className="p-6 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-4 h-4 text-white" />
                </div>
                <span className="text-white font-bold text-sm">Mundarija</span>
              </div>
              <button 
                onClick={() => setIsViewerOpen(false)}
                className="md:hidden p-2 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-1 custom-scrollbar">
              {selectedBook.chapters?.map((chapter) => (
                <button
                  key={chapter.id}
                  onClick={() => goToPage(chapter.page)}
                  className={`w-full text-left p-3 rounded-xl text-xs transition-all flex justify-between items-center group ${
                    currentPage === chapter.page 
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/20' 
                      : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                  }`}
                >
                  <span className="flex-1 pr-4 leading-relaxed">{chapter.title}</span>
                  <span className={`text-[10px] font-mono ${currentPage === chapter.page ? 'text-indigo-200' : 'text-slate-600 group-hover:text-slate-400'}`}>
                    {chapter.page}-bet
                  </span>
                </button>
              ))}
            </div>
            <div className="p-6 border-t border-slate-800 hidden md:block">
              <button 
                onClick={() => setIsViewerOpen(false)}
                className="w-full py-3 rounded-xl bg-slate-800 text-slate-300 text-sm font-bold hover:bg-slate-700 hover:text-white transition-all flex items-center justify-center gap-2"
              >
                <ArrowRight className="w-4 h-4 rotate-180" /> Chiqish
              </button>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 flex flex-col relative bg-slate-950">
            {/* Reader Header */}
            <div className="h-16 bg-slate-900/50 backdrop-blur-md border-b border-slate-800/50 flex items-center justify-between px-6 absolute top-0 w-full z-10">
              <div className="flex items-center gap-4">
                <h3 className="text-white font-semibold text-sm hidden sm:block">{selectedBook.title}</h3>
                <div className="h-4 w-px bg-slate-800 hidden sm:block"></div>
                <div className="flex items-center gap-2 bg-black/40 px-3 py-1 rounded-full border border-slate-800">
                  <span className="text-xs text-slate-500">Sahifa:</span>
                  <span className="text-xs font-mono text-indigo-400">{currentPage}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => handleDownload(selectedBook.pdfUrl, `${selectedBook.title}.pdf`)}
                  disabled={isDownloading}
                  className={`p-2 rounded-lg transition-colors ${isDownloading ? 'bg-indigo-600 text-white animate-pulse' : 'bg-slate-800 hover:bg-slate-700 text-slate-300'}`}
                  title={isDownloading ? "Yuklanmoqda..." : "Yuklab olish"}
                >
                  {isDownloading ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <ArrowRight className="w-4 h-4 rotate-90" />
                  )}
                </button>
                <button 
                  onClick={() => setIsViewerOpen(false)}
                  className="hidden md:flex p-2 rounded-lg bg-slate-800 hover:bg-red-500/20 hover:text-red-400 text-slate-300 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Book Content */}
            <div className="flex-1 pt-16 overflow-y-auto bg-slate-950 flex justify-center p-4 sm:p-8 md:p-12">
              <motion.div 
                key={currentPage}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-3xl w-full bg-white shadow-2xl rounded-sm min-h-[1000px] p-8 sm:p-16 relative"
              >
                {/* Simulated Page Content based on OCR */}
                <div className="absolute top-8 right-12 text-slate-300 font-mono text-sm">{currentPage}</div>
                
                {currentPage === 1 && (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-8 py-20">
                    <div className="text-slate-500 text-sm font-medium tracking-widest uppercase">O'zbekiston Respublikasi Oliy va O'rta Maxsus Ta'lim Vazirligi</div>
                    <div className="w-24 h-px bg-slate-200"></div>
                    <h1 className="text-5xl font-black text-slate-900 tracking-tighter">MARKETING ASOSLARI</h1>
                    <p className="text-xl text-slate-500 italic">(Amaliy mashg'ulotlar)</p>
                    <div className="text-slate-400 text-sm">Kasb-hunar kollejlari uchun o'quv qo'llanma</div>
                    <div className="pt-20 text-slate-600 font-bold">Toshkent — «ILM ZIYO» — 2013</div>
                  </div>
                )}

                {currentPage === 3 && (
                  <div className="space-y-6 text-slate-800 leading-relaxed text-justify">
                    <h2 className="text-3xl font-bold text-center mb-12 text-slate-900">KIRISH</h2>
                    <p>
                      Iqtisodiyotni erkinlashtirish sharoitida mamlakatimizda olib borilayotgan chuqur iqtisodiy islohotlarning tub maqsadi mavjud imkoniyatlardan oqilona foydalangan holda ishlab chiqarishni yuqori sur'atlar bilan rivojlantirish, ishlab chiqarilayotgan mahsulotlarni bozor talablaridan kelib chiqib, raqobatbardoshligini ta'minlashdan iboratdir.
                    </p>
                    <p>
                      «Marketing asoslari» (Amaliy mashg'ulotlar) o'quv qo'llanmasi O'zbekiston Respublikasi Oliy va o'rta maxsus ta'lim vazirligi tomonidan tasdiqlangan namunaviy dastur asosida tayyorlangan. Unda har bir mavzu bo'yicha talabalar tasavvurga ega bo'lishi kerak bo'lgan (boshlang'ich) ma'lumotlar, mavzu yuzasidan zarur bilimlarni mustahkamlashni ta'minlovchi qo'shimcha adabiyotlar ro'yxati, aniq topshiriqlar, mavzular bo'yicha ko'rgazmali qurollar namunasi berilgan.
                    </p>
                  </div>
                )}

                {currentPage !== 1 && currentPage !== 3 && (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mb-4">
                      <BookOpen className="w-10 h-10 text-indigo-600" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">Sahifa yuklanmoqda...</h3>
                    <p className="text-slate-500 max-w-xs mx-auto">
                      Siz hozirda {currentPage}-betni o'qiyapsiz. To'liq PDF formatini ko'rish uchun "Yuklab olish" tugmasidan foydalaning.
                    </p>
                    <div className="pt-8 flex gap-2">
                      <button onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))} className="p-3 rounded-full bg-slate-100 hover:bg-slate-200 transition-colors"><ArrowRight className="w-5 h-5 rotate-180" /></button>
                      <button onClick={() => setCurrentPage(prev => prev + 1)} className="p-3 rounded-full bg-slate-100 hover:bg-slate-200 transition-colors"><ArrowRight className="w-5 h-5" /></button>
                    </div>
                  </div>
                )}

                {/* Page Footer */}
                <div className="absolute bottom-12 left-0 w-full text-center text-[10px] text-slate-300 font-mono tracking-widest">
                  EDUHUB DIGITAL LIBRARY • 2026
                </div>
              </motion.div>
            </div>

            {/* Reader Controls */}
            <div className="h-20 bg-slate-900/80 backdrop-blur-md border-t border-slate-800/50 flex items-center justify-center gap-6 px-6">
              <button 
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="flex items-center gap-2 text-slate-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ArrowRight className="w-5 h-5 rotate-180" /> <span className="hidden sm:inline">Oldingi</span>
              </button>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => {
                  const p = Math.max(1, currentPage - 2 + i);
                  return (
                    <button 
                      key={i}
                      onClick={() => goToPage(p)}
                      className={`w-8 h-8 rounded-lg text-[10px] font-mono transition-all ${
                        currentPage === p ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:bg-slate-800'
                      }`}
                    >
                      {p}
                    </button>
                  );
                })}
              </div>
              <button 
                onClick={() => setCurrentPage(prev => prev + 1)}
                className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
              >
                <span className="hidden sm:inline">Keyingi</span> <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      {selectedBook && !isViewerOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="bg-white rounded-[2.5rem] shadow-2xl max-w-4xl w-full overflow-hidden relative"
          >
            <button 
              onClick={() => setSelectedBook(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 hover:bg-slate-200 transition-colors z-10"
            >
              <X className="w-6 h-6 text-slate-600" />
            </button>

            <div className="flex flex-col md:flex-row">
              <div className="md:w-2/5 bg-indigo-50 p-12 flex items-center justify-center">
                <motion.div 
                  initial={{ rotateY: -20 }}
                  animate={{ rotateY: 0 }}
                  transition={{ duration: 0.8 }}
                  className="shadow-2xl shadow-indigo-200 rounded-lg overflow-hidden border-4 border-white"
                >
                  <img 
                    src={selectedBook.image} 
                    alt={selectedBook.title} 
                    className="w-full h-auto"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              </div>
              <div className="md:w-3/5 p-12">
                <div className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-[10px] font-bold uppercase tracking-wider mb-4">
                  Asosiy Darslik
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-2">{selectedBook.title}</h2>
                <p className="text-xl text-indigo-600 font-medium mb-6">{selectedBook.subtitle}</p>
                
                <div className="space-y-6 mb-8">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 mb-2">Kitob haqida</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {selectedBook.description}
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                      <div className="text-[10px] uppercase text-slate-400 font-bold mb-1">Mualliflar</div>
                      <div className="text-xs text-slate-700 font-semibold">{selectedBook.authors}</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                      <div className="text-[10px] uppercase text-slate-400 font-bold mb-1">Nashriyot</div>
                      <div className="text-xs text-slate-700 font-semibold">{selectedBook.publisher}, {selectedBook.year}</div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button 
                    onClick={() => window.open(selectedBook.viewUrl, '_blank')}
                    className="flex-1 bg-indigo-600 text-white py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 flex items-center justify-center gap-2"
                  >
                    <Play className="w-5 h-5 fill-current" /> Kitobni ko'rish
                  </button>
                  <button 
                    onClick={() => handleDownload(selectedBook.pdfUrl, `${selectedBook.title}.pdf`)}
                    disabled={isDownloading}
                    className={`px-6 py-4 rounded-2xl font-bold transition-all flex items-center gap-2 ${isDownloading ? 'bg-indigo-50 text-indigo-400' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                  >
                    {isDownloading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-indigo-400/30 border-t-indigo-400 rounded-full animate-spin" />
                        Yuklanmoqda...
                      </>
                    ) : (
                      'Yuklab olish'
                    )}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}


      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-slate-900">EduHub</span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <a href="#" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Kurslar</a>
              <a href="#" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Mentorlar</a>
              <a href="#" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Biz haqimizda</a>
              <a href="#" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Blog</a>
            </div>

            <div className="hidden md:flex items-center gap-4">
              {user ? (
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <img src={user.photoURL || ""} alt={user.displayName || ""} className="w-8 h-8 rounded-full border border-slate-200" referrerPolicy="no-referrer" />
                    <span className="text-sm font-semibold text-slate-700">{user.displayName}</span>
                  </div>
                  <button onClick={logout} className="text-sm font-semibold text-red-600 hover:text-red-700 px-4 py-2">Chiqish</button>
                </div>
              ) : (
                <>
                  <button onClick={signInWithGoogle} className="text-sm font-semibold text-slate-700 hover:text-indigo-600 px-4 py-2">Kirish</button>
                  <button onClick={signInWithGoogle} className="bg-indigo-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">Ro'yxatdan o'tish</button>
                </>
              )}
            </div>

            <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed inset-0 z-40 bg-white pt-20 px-6 md:hidden"
        >
          <div className="flex flex-col gap-6 text-lg font-medium">
            <a href="#" onClick={() => setIsMenuOpen(false)}>Kurslar</a>
            <a href="#" onClick={() => setIsMenuOpen(false)}>Mentorlar</a>
            <a href="#" onClick={() => setIsMenuOpen(false)}>Biz haqimizda</a>
            <a href="#" onClick={() => setIsMenuOpen(false)}>Blog</a>
            <hr />
            {user ? (
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3 p-2">
                  <img src={user.photoURL || ""} alt={user.displayName || ""} className="w-10 h-10 rounded-full border border-slate-200" referrerPolicy="no-referrer" />
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-slate-900">{user.displayName}</span>
                    <span className="text-xs text-slate-500">{user.email}</span>
                  </div>
                </div>
                <button onClick={() => { logout(); setIsMenuOpen(false); }} className="w-full py-4 rounded-xl border border-red-200 text-red-600 font-bold">Chiqish</button>
              </div>
            ) : (
              <>
                <button onClick={() => { signInWithGoogle(); setIsMenuOpen(false); }} className="w-full py-4 rounded-xl border border-slate-200 font-bold">Kirish</button>
                <button onClick={() => { signInWithGoogle(); setIsMenuOpen(false); }} className="w-full py-4 rounded-xl bg-indigo-600 text-white font-bold">Ro'yxatdan o'tish</button>
              </>
            )}
          </div>
        </motion.div>
      )}

      {/* Hero Section */}
      <section className="pt-32 pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                </span>
                Yangi imkoniyatlar davri
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-8">
                Kelajak bilimini <span className="text-indigo-600">EduHub</span> bilan o'rganing
              </h1>
              <p className="text-lg text-slate-600 mb-10 leading-relaxed max-w-xl">
                Bizning platforma orqali eng talabgir sohalarni o'rganing va o'z karyerangizni yangi bosqichga olib chiqing. 150 dan ortiq professional kurslar sizni kutmoqda.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input 
                    type="text" 
                    placeholder="Qanday kurs qidiryapsiz?" 
                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-sm"
                  />
                </div>
                <button className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 flex items-center justify-center gap-2">
                  Boshlash <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {stats && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
                  <div>
                    <div className="text-2xl font-bold text-slate-900">{stats.students}</div>
                    <div className="text-sm text-slate-500">O'quvchilar</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-slate-900">{stats.courses}</div>
                    <div className="text-sm text-slate-500">Kurslar</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-slate-900">{stats.mentors}</div>
                    <div className="text-sm text-slate-500">Mentorlar</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-slate-900">{stats.rating}</div>
                    <div className="text-sm text-slate-500">Reyting</div>
                  </div>
                </div>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl shadow-indigo-200 border-8 border-white">
                <img 
                  src="https://picsum.photos/seed/education/1000/1200" 
                  alt="Education" 
                  className="w-full h-auto object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/40 to-transparent"></div>
                <button className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform group">
                  <Play className="w-8 h-8 text-indigo-600 fill-indigo-600 group-hover:scale-110 transition-transform" />
                </button>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-100 rounded-full blur-3xl -z-10"></div>
              <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-purple-100 rounded-full blur-3xl -z-10"></div>
              
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-6 top-1/4 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 z-20"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Muvaffaqiyatli yakunlandi</div>
                    <div className="text-sm font-bold text-slate-900">Sertifikat berildi</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Yo'nalishlar bo'yicha o'rganing</h2>
              <p className="text-slate-600 max-w-xl">Eng mashhur va talabgir sohalar bo'yicha kurslarimizni ko'rib chiqing.</p>
            </div>
            <button className="text-indigo-600 font-bold flex items-center gap-2 group">
              Barcha yo'nalishlar <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
            {categories.map((cat, idx) => {
              const Icon = IconMap[cat.icon] || Code;
              return (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  onClick={() => handleCategoryClick(cat.name)}
                  className="bg-white p-6 rounded-3xl border border-slate-100 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/5 transition-all cursor-pointer group"
                >
                  <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-indigo-50 transition-colors">
                    <Icon className="w-6 h-6 text-slate-600 group-hover:text-indigo-600 transition-colors" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-1">{cat.name}</h3>
                  <p className="text-xs text-slate-500">{cat.count} ta kurs</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Eng sara kurslarimiz</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">O'quvchilarimiz tomonidan eng yuqori baholangan va ko'p tanlangan kurslar.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course, idx) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl overflow-hidden border border-slate-100 hover:shadow-2xl hover:shadow-indigo-500/10 transition-all group"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img 
                    src={course.image} 
                    alt={course.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-indigo-600 shadow-sm">
                    {course.price}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center text-amber-400">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-sm font-bold ml-1 text-slate-900">{course.rating}</span>
                    </div>
                    <span className="text-slate-300">•</span>
                    <span className="text-xs text-slate-500">{course.students} o'quvchi</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">{course.title}</h3>
                  <p className="text-sm text-slate-500 mb-6 flex items-center gap-2">
                    <Users className="w-4 h-4" /> {course.instructor}
                  </p>
                  <button className="w-full py-3 rounded-xl bg-slate-50 text-slate-900 font-bold hover:bg-indigo-600 hover:text-white transition-all flex items-center justify-center gap-2">
                    Batafsil <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Textbooks Section */}
      <section className="py-24 bg-indigo-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">O'quv darsliklari va qo'llanmalar</h2>
              <p className="text-slate-600 max-w-xl">Mutaxassislarimiz tomonidan tavsiya etilgan eng sara adabiyotlar to'plami.</p>
            </div>
            <button className="text-indigo-600 font-bold flex items-center gap-2 group">
              Barcha kitoblar <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {textbooks.map((book, idx) => (
              <motion.div
                key={book.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-indigo-500/5 flex flex-col md:flex-row gap-8 items-center md:items-start"
              >
                <div className="w-48 shrink-0 shadow-2xl shadow-indigo-200 rounded-lg overflow-hidden border-4 border-white">
                  <img 
                    src={book.image} 
                    alt={book.title} 
                    className="w-full h-auto"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <div className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-[10px] font-bold uppercase tracking-wider mb-4">
                    {book.category}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-1">{book.title}</h3>
                  <p className="text-indigo-600 font-medium mb-4">{book.subtitle}</p>
                  <p className="text-slate-500 text-sm mb-6 leading-relaxed">
                    {book.description}
                  </p>
                  <div className="space-y-2 mb-8">
                    <div className="text-xs text-slate-400">Mualliflar: <span className="text-slate-600 font-medium">{book.authors}</span></div>
                    <div className="text-xs text-slate-400">Nashriyot: <span className="text-slate-600 font-medium">{book.publisher}, {book.year}-yil</span></div>
                  </div>
                  <button 
                    onClick={() => window.open(book.viewUrl, '_blank')}
                    className="inline-flex items-center gap-2 text-indigo-600 font-bold hover:gap-3 transition-all"
                  >
                    Kitobni o'qish <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto bg-indigo-600 rounded-[3rem] p-12 md:p-20 relative overflow-hidden text-center">
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">O'rganishni bugunoq boshlang</h2>
            <p className="text-indigo-100 text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
              Minglab o'quvchilar safiga qo'shiling va o'z kelajagingizni biz bilan quring. Birinchi dars bepul!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-indigo-600 px-10 py-4 rounded-2xl font-bold hover:bg-indigo-50 transition-all shadow-xl">
                Ro'yxatdan o'tish
              </button>
              <button className="bg-indigo-500 text-white border border-indigo-400 px-10 py-4 rounded-2xl font-bold hover:bg-indigo-400 transition-all">
                Kurslar bilan tanishish
              </button>
            </div>
          </div>
          
          {/* Decorative circles */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-400/20 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl"></div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold tracking-tight text-white">EduHub</span>
              </div>
              <p className="max-w-xs mb-8 leading-relaxed">
                Zamonaviy ta'lim platformasi. Bilim olish endi yanada oson va qiziqarli.
              </p>
              <div className="flex gap-4">
                {/* Social icons placeholder */}
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-indigo-600 transition-colors cursor-pointer">
                    <div className="w-4 h-4 bg-slate-400 rounded-sm"></div>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6">Platforma</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Kurslar</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Mentorlar</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Sertifikatlar</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Narxlar</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Kompaniya</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Biz haqimizda</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Karyera</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Kontakt</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Yordam</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Qo'llab-quvvatlash</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Maxfiylik</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Shartlar</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-800 text-sm flex flex-col md:flex-row justify-between items-center gap-4">
            <p>© 2026 EduHub. Barcha huquqlar himoyalangan.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Maxfiylik siyosati</a>
              <a href="#" className="hover:text-white transition-colors">Foydalanish shartlari</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
