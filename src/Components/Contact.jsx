import React from 'react'

function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 bg-[#F5EFE6] px-6 py-20">
  <div className="mx-auto max-w-6xl">
    <h2 className="text-center text-3xl font-bold text-[#12302B]">تواصل معنا</h2>
    <div className="mx-auto my-5 h-px w-16 bg-[#B8913F]"></div>
    <p className="mx-auto max-w-2xl text-center text-[#5E625D]">
      دعنا نساعدك في إيجاد منزلك القادم.
    </p>

    <div className="mt-12 grid gap-10 md:grid-cols-2">
      <div className="space-y-6">
        <div>
          <h3 className="font-bold text-[#12302B]">المكتب الرئيسي</h3>
          <p className="mt-1 text-[#5E625D]">دبي، الإمارات العربية المتحدة</p>
        </div>
        <div>
          <h3 className="font-bold text-[#12302B]">الهاتف</h3>
          <p dir="ltr" className="mt-1 text-[#5E625D] rtl:text-right">
            +971 50 785 0904
          </p>
        </div>
        <div>
          <h3 className="font-bold text-[#12302B]">البريد الإلكتروني</h3>
          <p className="mt-1 text-[#5E625D]">info@rawasi.com</p>
        </div>
      </div>

      <form className="space-y-4 rounded-xl border border-[#B8913F]/30 bg-white p-6 shadow-md">
        <input type="text" placeholder="الاسم" aria-label="الاسم"
          className="w-full rounded border border-[#5E625D]/30 px-4 py-3 placeholder:text-[#5E625D] focus:border-[#B8913F] focus:outline-none" />
        <input type="tel" placeholder="رقم الهاتف" aria-label="رقم الهاتف"
          className="w-full rounded border border-[#5E625D]/30 px-4 py-3 placeholder:text-[#5E625D] focus:border-[#B8913F] focus:outline-none" />
        <select aria-label="نوع العقار"
          className="w-full rounded border border-[#5E625D]/30 px-4 py-3 text-[#5E625D] focus:border-[#B8913F] focus:outline-none">
          <option>نوع العقار</option>
          <option>فيلا</option>
          <option>بنتهاوس</option>
          <option>قصر</option>
        </select>
        <textarea rows={4} placeholder="رسالتك" aria-label="رسالتك"
          className="w-full rounded border border-[#5E625D]/30 px-4 py-3 placeholder:text-[#5E625D] focus:border-[#B8913F] focus:outline-none"></textarea>
        <button type="button"
          className="w-full rounded bg-[#B8913F] px-6 py-3 font-bold text-[#12302B] transition hover:brightness-110">
          إرسال
        </button>
      </form>
    </div>
  </div>
</section>
  )
}

export default Contact
