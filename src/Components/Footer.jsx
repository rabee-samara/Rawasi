import React from 'react'

function Footer() {
  return (
    <footer className="bg-[#12302B] px-6 pt-16 pb-8 text-[#F5EFE6]">
  <div className="mx-auto max-w-6xl">
    <div className="grid gap-10 md:grid-cols-3">

      <div>
        <img src="./images/logo.png" alt="رواسي" className="h-16 w-auto" />
        <p className="mt-4 leading-relaxed text-[#F5EFE6]/75">
          شركة عقارية خليجية تقدّم الأمان والاستقرار والفخامة.
        </p>
      </div>

      <div>
        <h3 className="font-bold text-[#B8913F]">روابط سريعة</h3>
        <ul className="mt-4 space-y-2 text-[#F5EFE6]/75">
          <li><a href="#about" className="transition hover:text-[#B8913F]">من نحن</a></li>
          <li><a href="#properties" className="transition hover:text-[#B8913F]">العقارات</a></li>
          <li><a href="#services" className="transition hover:text-[#B8913F]">خدماتنا</a></li>
          <li><a href="#contact" className="transition hover:text-[#B8913F]">تواصل معنا</a></li>
        </ul>
      </div>

      <div>
        <h3 className="font-bold text-[#B8913F]">تواصل معنا</h3>
        <ul className="mt-4 space-y-2 text-[#F5EFE6]/75">
          <li>دبي، الإمارات العربية المتحدة</li>
          <li dir="ltr" className="text-lg font-bold  rtl:text-right">
            +971 50 785 0904
          </li>
          <li>info@rawasi.com</li>
        </ul>
      </div>

    </div>

    <div className="mt-12 border-t border-[#B8913F]/30 pt-6 text-center text-sm text-[#F5EFE6]/60">
      © {new Date().getFullYear()} رواسي. جميع الحقوق محفوظة.
    </div>
  </div>
</footer>
  )
}

export default Footer
