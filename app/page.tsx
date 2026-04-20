"use client";
import { motion } from "framer-motion";
export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 text-black">

      {/* HERO */}
     <section className="relative overflow-hidden bg-zinc-950 py-16 md:py-24 px-4 md:px-6 text-center">

  {/* ARKA PLAN GLOW (MOBİL OPTİMİZE) */}
  <div className="absolute inset-0">
    <div className="absolute w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-amber-500/20 blur-[120px] md:blur-[160px] rounded-full top-[-100px] left-[-100px]" />
    <div className="absolute w-[250px] h-[250px] md:w-[500px] md:h-[500px] bg-orange-500/20 blur-[100px] md:blur-[140px] rounded-full bottom-[-100px] right-[-100px]" />
  </div>

  {/* KAYAN YAZI */}
 <div className="overflow-hidden mb-6 md:mb-8">
  <motion.div
    animate={{ x: [0, -1000] }}
    transition={{
      x: {
        repeat: Infinity,
        repeatType: "loop",
        duration: 20,
        ease: "linear",
      },
    }}
    className="flex w-max gap-10 text-xs md:text-sm text-amber-400 font-medium"
  >
    {/* 3-4 kez tekrar = boşluk oluşmaz */}
    <span>%100 Ev Yapımı • Katkısız • Günlük Üretim • El Açması Mantı • Taze Sarma •</span>
    <span>%100 Ev Yapımı • Katkısız • Günlük Üretim • El Açması Mantı • Taze Sarma •</span>
    <span>%100 Ev Yapımı • Katkısız • Günlük Üretim • El Açması Mantı • Taze Sarma •</span>
    <span>%100 Ev Yapımı • Katkısız • Günlük Üretim • El Açması Mantı • Taze Sarma •</span>
  </motion.div>
</div>

  {/* İÇERİK */}
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7 }}
    className="relative z-10 max-w-xl md:max-w-2xl mx-auto"
  >
    {/* BAŞLIK */}
    <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4 tracking-tight bg-gradient-to-r from-amber-400 via-orange-300 to-yellow-400 bg-clip-text text-transparent leading-tight">
      Türkan Ev Yemekleri
    </h1>

    {/* AÇIKLAMA */}
    <p className="text-zinc-300 text-sm sm:text-base md:text-lg mb-6 md:mb-8 leading-relaxed">
      Ev yapımı mantı ve sarma siparişleriniz özenle hazırlanır.
      <br className="hidden sm:block" />
      Doğal, katkısız ve gerçek lezzet.
    </p>

    {/* BUTON */}
    <motion.a
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      href="https://wa.me/905011038583?text=Merhaba%20mant%C4%B1%20ve%20sarma%20sipari%C5%9Fi%20vermek%20istiyorum"
      className="inline-block bg-gradient-to-r from-amber-500 to-orange-400 text-white px-6 md:px-8 py-3 md:py-4 rounded-xl md:rounded-2xl font-semibold text-sm md:text-base shadow-lg hover:shadow-xl transition"
    >
      WhatsApp’tan Sipariş Ver
    </motion.a>

    {/* BADGE */}
   <div className="flex flex-wrap justify-center gap-3 md:gap-4 mt-8">

  {/* BADGE */}
  <div className="group flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full backdrop-blur-md text-white text-xs md:text-sm transition hover:bg-white/10 hover:border-amber-400/40 hover:shadow-[0_0_20px_rgba(251,191,36,0.15)]">
    <span className="text-amber-400">●</span>
    Günlük Üretim
  </div>

  <div className="group flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full backdrop-blur-md text-white text-xs md:text-sm transition hover:bg-white/10 hover:border-amber-400/40 hover:shadow-[0_0_20px_rgba(251,191,36,0.15)]">
    <span className="text-amber-400">●</span>
    Katkısız
  </div>

  <div className="group flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full backdrop-blur-md text-white text-xs md:text-sm transition hover:bg-white/10 hover:border-amber-400/40 hover:shadow-[0_0_20px_rgba(251,191,36,0.15)]">
    <span className="text-amber-400">●</span>
    El Yapımı
  </div>

</div>
  </motion.div>

  {/* ALT ÇİZGİ */}
  <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-amber-400/40 to-transparent" />

</section>

      {/* ÜRÜNLER */}
     <section className="relative bg-zinc-950 py-16 md:py-24 px-4 md:px-6 text-center overflow-hidden">

  {/* ARKA PLAN GLOW */}
  <div className="absolute inset-0">
    <div className="absolute w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-amber-500/10 blur-[120px] md:blur-[160px] rounded-full top-[-100px] left-[-100px]" />
    <div className="absolute w-[250px] h-[250px] md:w-[400px] md:h-[400px] bg-orange-500/10 blur-[100px] md:blur-[140px] rounded-full bottom-[-100px] right-[-100px]" />
  </div>

  {/* BAŞLIK */}
  <h2 className="relative z-10 text-2xl md:text-4xl font-semibold mb-10 md:mb-14 bg-gradient-to-r from-amber-400 via-orange-300 to-yellow-400 bg-clip-text text-transparent">
    Ürünlerimiz
  </h2>

  {/* GRID */}
  <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 max-w-5xl mx-auto">

    {/* KART */}
    <div className="group bg-white/5 border border-white/10 rounded-2xl p-4 md:p-6 backdrop-blur-md transition duration-300 hover:bg-white/10 hover:border-amber-400/30 hover:shadow-[0_0_30px_rgba(251,191,36,0.15)]">

      <div className="overflow-hidden rounded-xl">
  <img
    src="/manti.jpg"
    alt="Mantı"
    className="w-full h-[180px] md:h-[240px] object-cover transition duration-500 group-hover:scale-110"
  />
</div>

      <h3 className="text-lg md:text-xl font-semibold mt-4 mb-2 text-white">
        Ev Yapımı Mantı
      </h3>

      <p className="text-zinc-400 text-sm md:text-base mb-4 leading-relaxed">
        Günlük hazırlanır. İncecik hamur, bol iç harç.
      </p>

     <a
  href="https://wa.me/905011038583?text=Merhaba%20mant%C4%B1%20sipari%C5%9Fi%20vermek%20istiyorum"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-block mt-2 bg-gradient-to-r from-amber-500 to-orange-400 text-white px-5 py-2.5 rounded-xl text-sm md:text-base font-semibold shadow-md hover:shadow-lg transition hover:scale-105"
>
  Mantı Siparişi Ver
</a>
    </div>

    {/* KART */}
    <div className="group bg-white/5 border border-white/10 rounded-2xl p-4 md:p-6 backdrop-blur-md transition duration-300 hover:bg-white/10 hover:border-amber-400/30 hover:shadow-[0_0_30px_rgba(251,191,36,0.15)]">

      <div className="overflow-hidden rounded-xl">
        <img
          src="sarma.jpg"
          alt="Sarma"
          className="w-full h-[180px] md:h-[240px] object-cover transition duration-500 group-hover:scale-110"
        />
      </div>

      <h3 className="text-lg md:text-xl font-semibold mt-4 mb-2 text-white">
        Yaprak Sarma
      </h3>

      <p className="text-zinc-400 text-sm md:text-base mb-4 leading-relaxed">
        Zeytinyağlı, tam kıvamında, el sarımı.
      </p>
<a
  href="https://wa.me/905011038583?text=Merhaba%20sarma%20sipari%C5%9Fi%20vermek%20istiyorum"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-block mt-2 bg-gradient-to-r from-amber-500 to-orange-400 text-white px-5 py-2.5 rounded-xl text-sm md:text-base font-semibold shadow-md hover:shadow-lg transition hover:scale-105"
>
  Sarma Siparişi Ver
</a>
    </div>

  </div>
</section>

      {/* NEDEN BİZ */}
    <section className="relative bg-zinc-950 py-16 md:py-24 px-4 md:px-6 text-center overflow-hidden">

  {/* ARKA PLAN GLOW */}
  <div className="absolute inset-0">
    <div className="absolute w-[400px] h-[400px] bg-amber-500/10 blur-[140px] rounded-full top-[-120px] left-[-120px]" />
    <div className="absolute w-[350px] h-[350px] bg-orange-500/10 blur-[120px] rounded-full bottom-[-120px] right-[-120px]" />
  </div>

  {/* BAŞLIK */}
  <h2 className="relative z-10 text-2xl md:text-4xl font-semibold mb-6 md:mb-8 bg-gradient-to-r from-amber-400 via-orange-300 to-yellow-400 bg-clip-text text-transparent">
    Bir Kez Deneyen Neden Tekrar Sipariş Veriyor?
  </h2>

  {/* ALT AÇIKLAMA */}
  <p className="relative z-10 text-zinc-400 max-w-xl mx-auto mb-10 md:mb-14 text-sm md:text-base leading-relaxed">
    Çünkü burada yemek değil, <span className="text-white font-medium">evde yapılmış gerçek lezzet</span> var.  
    Katkı yok, stok yok, bekleme yok. Sadece taze ve özenli hazırlık.
  </p>

  {/* KARTLAR */}
  <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-8 max-w-5xl mx-auto">

    {/* 1 */}
    <div className="group bg-white/5 border border-white/10 rounded-2xl p-5 md:p-6 backdrop-blur-md transition hover:bg-white/10 hover:border-amber-400/30 hover:shadow-[0_0_30px_rgba(251,191,36,0.15)]">
      <div className="text-amber-400 text-2xl mb-3">🍲</div>
      <h3 className="text-white font-semibold mb-2 text-lg">Gerçek Ev Yemeği</h3>
      <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
        Fabrikasyon değil. Her ürün tek tek hazırlanır.  
        Yediğinde farkı direkt anlarsın.
      </p>
    </div>

    {/* 2 */}
    <div className="group bg-white/5 border border-white/10 rounded-2xl p-5 md:p-6 backdrop-blur-md transition hover:bg-white/10 hover:border-amber-400/30 hover:shadow-[0_0_30px_rgba(251,191,36,0.15)]">
      <div className="text-amber-400 text-2xl mb-3">⏱️</div>
      <h3 className="text-white font-semibold mb-2 text-lg">Siparişe Özel Tazelik</h3>
      <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
        Önceden hazırlanıp bekleyen ürün yok.  
        Siparişin geldiği anda yapılır.
      </p>
    </div>

    {/* 3 */}
    <div className="group bg-white/5 border border-white/10 rounded-2xl p-5 md:p-6 backdrop-blur-md transition hover:bg-white/10 hover:border-amber-400/30 hover:shadow-[0_0_30px_rgba(251,191,36,0.15)]">
      <div className="text-amber-400 text-2xl mb-3">⭐</div>
      <h3 className="text-white font-semibold mb-2 text-lg">Memnuniyet Garantisi</h3>
      <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
        İlk siparişten sonra çoğu kişi tekrar geliyor.  
        Çünkü lezzet gerçekten fark yaratıyor.
      </p>
    </div>

  </div>

  {/* ALT CTA */}
  <div className="relative z-10 mt-10 md:mt-14">
    <a
      href="https://wa.me/905011038583?text=Merhaba%20sipari%C5%9F%20vermek%20istiyorum"
      target="_blank"
      className="inline-block bg-gradient-to-r from-amber-500 to-orange-400 text-white px-6 md:px-8 py-3 md:py-4 rounded-xl md:rounded-2xl font-semibold text-sm md:text-base shadow-lg hover:shadow-xl transition hover:scale-105"
    >
      İlk Siparişini Ver
    </a>
  </div>

</section>

      {/* SİPARİŞ */}
     <section className="relative bg-zinc-950 py-16 md:py-24 px-4 md:px-6 text-center overflow-hidden">

  {/* GLOW */}
  <div className="absolute inset-0">
    <div className="absolute w-[350px] h-[350px] md:w-[500px] md:h-[500px] bg-amber-500/20 blur-[140px] rounded-full top-[-120px] left-[-120px]" />
    <div className="absolute w-[300px] h-[300px] md:w-[450px] md:h-[450px] bg-orange-500/20 blur-[120px] rounded-full bottom-[-120px] right-[-120px]" />
  </div>

  {/* İÇERİK */}
  <div className="relative z-10 max-w-xl mx-auto">

    <h2 className="text-2xl md:text-4xl font-semibold mb-4 bg-gradient-to-r from-amber-400 via-orange-300 to-yellow-400 bg-clip-text text-transparent">
      Şimdi Sipariş Ver, Taze Hazırlansın
    </h2>

    <p className="text-zinc-400 text-sm md:text-base mb-8 leading-relaxed">
      Siparişin geldiği anda hazırlanır.  
      Beklemiş ürün gönderilmez.
    </p>

    {/* BUTON */}
    <a
      href="https://wa.me/905011038583?text=Merhaba%20sipari%C5%9F%20vermek%20istiyorum"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block w-full sm:w-auto bg-gradient-to-r from-amber-500 to-orange-400 text-white px-8 py-4 rounded-2xl font-semibold text-sm md:text-base shadow-lg hover:shadow-xl transition hover:scale-105"
    >
      WhatsApp’tan Sipariş Ver
    </a>

    {/* ALT GÜVEN */}
    <p className="text-zinc-500 text-xs md:text-sm mt-4">
      Ortalama cevap süresi: 2-5 dakika ⚡
    </p>

  </div>

</section>

      {/* FOOTER */}
      <footer className="bg-black text-zinc-400 py-8 text-center text-sm">
        © 2026 Türkan Ev Yemekleri – Tüm hakları saklıdır.
      </footer>

    </div>
  );
}