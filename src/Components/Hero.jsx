function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[85vh] items-center justify-center bg-[#12302B] bg-[url('/hero.jpg')] bg-cover bg-center px-6 text-center"
    >
      <div className="absolute inset-0 bg-[#12302B]/75" />

      <div className="relative z-10 max-w-3xl">
        <h1 className="text-4xl font-bold leading-tight text-[#F5EFE6] md:text-6xl">
          رسوخ يدوم
          <span className="block text-[#B8913F]">وفخامة تليق بك</span>
        </h1>

        <div className="mx-auto my-6 h-px w-24 bg-[#B8913F]" />

        <p className="mx-auto max-w-2xl text-lg leading-relaxed text-[#F5EFE6]/80 md:text-xl">
          نقدّم لك أرقى العقارات في أبوظبي والرياض والدوحة، بخدمة تبني الثقة
          وتحفظ استثمارك.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#properties"
            className="w-full rounded bg-[#B8913F] px-8 py-3 font-bold text-[#12302B] transition hover:brightness-110 sm:w-auto"
          >
            استعرض العقارات
          </a>
          <a
            href="#contact"
            className="w-full rounded border border-[#B8913F] px-8 py-3 font-bold text-[#F5EFE6] transition hover:bg-[#B8913F]/15 sm:w-auto"
          >
            تواصل معنا
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero
