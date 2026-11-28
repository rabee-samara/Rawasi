import React from 'react'

function PropertyCard({ title, location, price, beds, baths, tag , image}) {
    return (
        <div className="overflow-hidden rounded-xl border border-[#B8913F]/30 bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl">
            <div className="relative h-56 bg-linear-to-br from-[#12302B] to-[#2A5A50]">
                <img src={image} alt={title} className="h-full w-full object-cover" />
                <span className={`absolute top-4 right-4 rounded px-3 py-1 text-sm font-bold ${tag === "للبيع" ? "bg-[#B8913F] text-[#12302B] " : "bg-[#FFFFFF] text-[#A0522D]"}`}>
                    {tag}
                </span>
            </div>
            <div className="p-6">
                <h3 className="text-xl font-bold text-[#12302B]">{title}</h3>
                <p className="mt-1 text-sm text-[#5E625D]">{location}</p>
                <p className="mt-4 text-2xl font-bold text-[#12302B]">{price}</p>
                <div className="mt-4 flex gap-6 border-t border-[#B8913F]/30 pt-4 text-sm text-[#5E625D]">
                    <span>🛏️ {beds} غرف</span>
                    <span>🛁 {baths} حمامات</span>
                </div>
            </div>
        </div>
    )
}

export default PropertyCard
