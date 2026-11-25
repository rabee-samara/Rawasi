import React from 'react'

function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-white px-6 py-20">
  <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">

    <div>
      <h2 className="text-3xl font-bold text-[#12302B]">قصة رواسي</h2>
      <div className="my-5 h-px w-16 bg-[#B8913F]"></div>

      <p className="leading-loose text-[#5E625D]">
        اسم «رواسي» مستوحى من الجبال الثابتة الراسخة، التي تقف شامخة عبر الزمن
        ولا تهزّها العواصف. ومن هذا المعنى انطلقنا لنبني شركة عقارية خليجية
        تقدّم لعملائها الأمان والاستقرار والفخامة.
      </p>
      <p className="mt-4 leading-loose text-[#5E625D]">
        نختار كل عقار بعناية في أبوظبي والرياض والدوحة، ونرافق عملاءنا من أول
        زيارة حتى تسليم المفتاح، بخدمة تحفظ استثمارهم وتليق بتطلعاتهم.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        <div className="border-t-2 border-[#B8913F] pt-4">
          <h3 className="font-bold text-[#12302B]">الأمان</h3>
          <p className="mt-1 text-sm text-[#5E625D]">استثمار محمي بشفافية وثقة في كل خطوة.</p>
        </div>
        <div className="border-t-2 border-[#B8913F] pt-4">
          <h3 className="font-bold text-[#12302B]">الاستقرار</h3>
          <p className="mt-1 text-sm text-[#5E625D]">علاقات طويلة الأمد وقيمة تدوم مع الزمن.</p>
        </div>
        <div className="border-t-2 border-[#B8913F] pt-4">
          <h3 className="font-bold text-[#12302B]">الفخامة</h3>
          <p className="mt-1 text-sm text-[#5E625D]">عقارات مختارة بعناية وخدمة بمستوى راقٍ.</p>
        </div>
      </div>
    </div>

    <div className="h-96 overflow-hidden rounded-xl border border-[#B8913F]/30">
  <img src="/images/about1.jpg" alt="جبال راسخة ترمز لاسم رواسي" className="h-full w-full object-cover" />
</div>

  </div>
</section>
  )
}

export default About
