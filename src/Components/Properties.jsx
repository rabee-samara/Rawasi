import React from 'react'
import PropertyCard from './PropertyCard'
const PROPERTIES = [
  {
    id: 1,
    title: "فيلا بانوراما السعديات",
    location: "أبوظبي، الإمارات",
    price: "12,500,000 درهم",
    beds: 5,
    baths: 6,
    tag: "للبيع",
    image: "/images/property-1.jpg"
  },
  {
    id: 2,
    title: "بنتهاوس برج الماسة",
    location: "الرياض، السعودية",
    price: "8,000,000 ريال",
    beds: 3,
    baths: 4,
    tag: "مباع",
    image: "/images/property-2.jpg"

  },
  {
    id: 3,
    title: "قصر اللؤلؤة",
    location: "الدوحة، قطر",
    price: "25,000,000 ريال",
    beds: 7,
    baths: 8,
    tag: "للبيع",
    image: "/images/property-3.jpg"
  },
];
function Properties() {
  return (

    <section id="properties" className=" scroll-mt-24 bg-[#F5EFE6] px-6 py-20">
      <h2 className="text-center text-3xl font-bold text-[#12302B]">عقاراتنا المميزة</h2>

      <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {PROPERTIES.map((item) =>
          <PropertyCard key={item.id} title={item.title} location={item.location} price={item.price} beds={item.beds} baths={item.baths} tag={item.tag} image={item.image}/>

        )}
      </div>
    </section>
  )
}

export default Properties
