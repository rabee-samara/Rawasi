import React from 'react'

function ServiceCard({ number, title, description }) {
    return (

        <div className="rounded-xl border border-[#B8913F]/30 bg-white/5 p-6 transition hover:-translate-y-1 hover:bg-white/10">
            <span className="text-3xl font-bold text-[#B8913F]">{number}</span>
            <h3 className="mt-4 text-xl font-bold text-[#F5EFE6]">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#F5EFE6]/75">
                {description}
            </p>
        </div>



    )
}

export default ServiceCard
