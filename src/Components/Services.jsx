import React from 'react'
import ServiceCard from './ServiceCard'
const SERVICES = [
    {
        id: 1,
        number: "01",
        title: "بيع وشراء العقارات الفاخرة",
        description: "نرافقك من اختيار العقار حتى تسليم المفتاح بتفاوض يحفظ حقك.",
    },
    {
        id: 2,
        number: "02",
        title: "الاستشارات الاستثمارية",
        description: "قراءة دقيقة للسوق الخليجي لنختار معك العقار الأنسب لأهدافك.",
    },
    {
        id: 3,
        number: "03",
        title: "إدارة الأملاك",
        description: "نتولى الصيانة والتأجير والمتابعة لتبقى قيمة عقارك محفوظة.",
    },
    {
        id: 4,
        number: "04",
        title: "التقييم العقاري",
        description: "تقييم موثوق لقيمة عقارك بناءً على بيانات السوق.",
    },
];
function Services() {
    return (
        <section id="services" className="scroll-mt-24 bg-[#12302B] px-6 py-20">
            <div className="mx-auto max-w-6xl">
                <h2 className="text-center text-3xl font-bold text-[#F5EFE6]">خدماتنا</h2>
                <div className="mx-auto my-5 h-px w-16 bg-[#B8913F]"></div>
                <p className="mx-auto max-w-2xl text-center text-[#F5EFE6]/80">
                    خدمات متكاملة ترافقك في كل مرحلة، من اختيار العقار حتى استقرار استثمارك.
                </p>

                <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {SERVICES.map((service) => (
                    <ServiceCard key={service.id} number={service.number} title={service.title} description={service.description} />
                ))}
            </div>
            </div>
        </section>
    )
}

export default Services
