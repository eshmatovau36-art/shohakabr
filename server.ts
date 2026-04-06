import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import axios from "axios";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // API routes
  app.get("/api/proxy-download", async (req, res) => {
    const { url, filename } = req.query;
    if (!url) {
      return res.status(400).send("URL is required");
    }

    try {
      const response = await axios({
        method: 'get',
        url: url as string,
        responseType: 'stream'
      });

      res.setHeader('Content-Disposition', `attachment; filename="${filename || 'download.pdf'}"`);
      res.setHeader('Content-Type', 'application/pdf');
      response.data.pipe(res);
    } catch (error) {
      console.error("Download proxy error:", error);
      res.status(500).send("Failed to download file");
    }
  });

  app.get("/api/stats", (req, res) => {
    res.json({
      students: "10,000+",
      courses: "150+",
      mentors: "50+",
      rating: "4.9/5"
    });
  });

  app.get("/api/categories", (req, res) => {
    res.json([
      { id: 2, name: "Dizayn", icon: "Palette", count: 32 },
      { id: 3, name: "Marketing", icon: "TrendingUp", count: 28 },
      { id: 5, name: "Biznes", icon: "Briefcase", count: 22 },
      { id: 6, name: "Shaxsiy rivojlanish", icon: "User", count: 18 }
    ]);
  });

  app.get("/api/featured-courses", (req, res) => {
    res.json([
      {
        id: 1,
        title: "Full-Stack Web Dasturlash",
        instructor: "Anvar Karimov",
        price: "1,200,000 so'm",
        rating: 4.8,
        students: 1200,
        image: "https://picsum.photos/seed/code/800/600"
      },
      {
        id: 2,
        title: "UI/UX Dizayn Asoslari",
        instructor: "Malika Ahmedova",
        price: "950,000 so'm",
        rating: 4.9,
        students: 850,
        image: "https://picsum.photos/seed/design/800/600"
      },
      {
        id: 3,
        title: "Python bilan Ma'lumotlar Tahlili",
        instructor: "Jasur Olimov",
        price: "1,100,000 so'm",
        rating: 4.7,
        students: 980,
        image: "https://picsum.photos/seed/data/800/600"
      }
    ]);
  });

  app.get("/api/textbooks", (req, res) => {
    res.json([
      {
        id: 1,
        title: "Marketing Asoslari",
        subtitle: "Amaliy mashg'ulotlar",
        authors: "H. Aybeshov, A. Ergashev, E. Yo'lchiyev, A. Ismoilov",
        publisher: "ILM ZIYO",
        year: 2013,
        category: "Marketing",
        description: "Kasb-hunar kollejlari uchun o'quv qo'llanma. Marketingning nazariy asoslari, strategiyasi va tadqiqotlarini o'z ichiga oladi.",
        image: "https://picsum.photos/seed/marketing-book/400/600",
        pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
        viewUrl: "https://kitob.sies.uz",
        chapters: [
          { id: 1, title: "Kirish", page: 3 },
          { id: 2, title: "1-amaliy mashg'ulot. Marketingning nazariy asoslari", page: 4 },
          { id: 3, title: "2-amaliy mashg'ulot. Marketing strategiyasi va uni rejalashtirish", page: 19 },
          { id: 4, title: "3-amaliy mashg'ulot. Marketingni tadqiq etish va ishlab chiqish", page: 30 },
          { id: 5, title: "4-amaliy mashg'ulot. Firmaning imkoniyatlarini tadqiq etish", page: 44 },
          { id: 6, title: "5-amaliy mashg'ulot. Narx marketingi", page: 53 },
          { id: 7, title: "6-amaliy mashg'ulot. Tashqi iqtisodiy sohada marketing", page: 62 },
          { id: 8, title: "7-amaliy mashg'ulot. Tovarlarning raqobatbardoshligi", page: 73 },
          { id: 9, title: "8-amaliy mashg'ulot. Sanoat tovarlari marketingi", page: 83 },
          { id: 10, title: "9-amaliy mashg'ulot. Mahsulot savdosi va taqsimoti", page: 91 },
          { id: 11, title: "10-amaliy mashg'ulot. Reklama va savdo-sotiq", page: 99 },
          { id: 12, title: "Test javoblari", page: 109 }
        ]
      },
      {
        id: 2,
        title: "Muvaffaqiyatli insonlarning 7 ko'nikmasi",
        subtitle: "Shaxsiy rivojlanish asosi",
        authors: "Stiven Kovi",
        publisher: "Yangi Asr Avlodi",
        year: 2021,
        category: "Shaxsiy rivojlanish",
        description: "Ushbu kitob shaxsiy samaradorlikni oshirish, xarakterni shakllantirish va hayotda muvaffaqiyatga erishishning fundamental tamoyillarini o'rgatadi.",
        image: "https://picsum.photos/seed/self-dev-book/400/600",
        pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
        viewUrl: "https://library-tsul.uz",
        chapters: [
          { id: 1, title: "Kirish: Ichkaridan tashqariga", page: 1 },
          { id: 2, title: "1-ko'nikma: Proaktiv bo'ling", page: 15 },
          { id: 3, title: "2-ko'nikma: Yakuniy maqsadni ko'zlab ish boshlang", page: 45 },
          { id: 4, title: "3-ko'nikma: Birinchi darajali ishlarni birinchi bajaring", page: 80 },
          { id: 5, title: "4-ko'nikma: 'G'alaba/G'alaba' tamoyili", page: 120 },
          { id: 6, title: "5-ko'nikma: Avval tushunishga, keyin tushunilishga intiling", page: 160 },
          { id: 7, title: "6-ko'nikma: Sinergiya yarating", page: 200 },
          { id: 8, title: "7-ko'nikma: Arrani o'tkirlang", page: 240 }
        ]
      },
      {
        id: 3,
        title: "Biznes va tadbirkorlik asoslari",
        subtitle: "O'quv qo'llanma",
        authors: "Q.J. Mirzayev, G'.S. Mustafoyev, N. Sattorova",
        publisher: "«FAN BULOG'I»",
        year: 2022,
        category: "Biznes",
        description: "Ushbu o'quv qo'llanma bakalavrlarga biznes va tadbirkorlik faoliyati bo'yicha chuqur bilimlar berish, bozor munosabatlari shakllanayotgan sharoitda biznesni prognozlash va rejalashtirish usullarini o'rgatadi.",
        image: "https://picsum.photos/seed/business-book/400/600",
        pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
        viewUrl: "https://kitob.sies.uz",
        chapters: [
          { id: 1, title: "Kirish", page: 3 },
          { id: 2, title: "1-bob. Kichik biznes va tadbirkorlik iqtisodiyotining mohiyati va mazmuni", page: 5 },
          { id: 3, title: "2-bob. Kichik biznes va tadbirkorlik iqtisodiyoti faoliyatining turlari va shakllari", page: 17 },
          { id: 4, title: "3-bob. Kichik biznes va tadbirkorlik iqtisodiy faoliyatini tashkil etish va boshqarish", page: 26 },
          { id: 5, title: "4-bob. Iqtisodiyotning kichik biznes va tadbirkorlik sub'ektlarida marketing faoliyatini tashkil etish", page: 39 },
          { id: 6, title: "5-bob. Kichik biznes va tadbirkorlik faoliyatini rejalashtirish", page: 47 },
          { id: 7, title: "6-bob. Iqtisodiyotning kichik biznes va tadbirkorlik sub'ektlariga xizmat ko'rsatuvchi bozor infratuzilmalari", page: 58 },
          { id: 8, title: "7-bob. Kichik biznes va tadbirkorlik iqtisodiyoti sub'ektlarida ishlab chiqarish xarajatlari va mahsulot tannarxi tahlili", page: 72 },
          { id: 9, title: "8-bob. Kichik biznes va tadbirkorlik sub'ektlarining moliyaviy faoliyati tahlili", page: 79 },
          { id: 10, title: "9-bob. Tadbirkorlik etikasi va madaniyati", page: 93 },
          { id: 11, title: "10-bob. Iqtisodiyotda faoliyat ko'rsatayotgan kichik biznes va tadbirkorlik sub'ektlarining eksport salohiyatini baholash", page: 100 },
          { id: 12, title: "11-bob. O'zbekistonda kichik biznes va tadbirkorlik iqtisodiyotini rivojlantirish istiqbollari", page: 107 },
          { id: 13, title: "Glossariy", page: 114 }
        ]
      }
    ]);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
