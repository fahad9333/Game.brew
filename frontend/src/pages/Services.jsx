import { useEffect, useState } from "react";
import { Coffee, CupSoda, Flame, Sandwich, Soup, Utensils } from "lucide-react";
import { api } from "@/lib/api";
import { CAFE_MENU, DEFAULT_SERVICES } from "@/lib/data";
import ServiceCard from "@/components/ServiceCard";

// Since the image is in the public folder, we can reference its absolute path directly
const redbullImage = "/assets/images/REDBULL.png";

const cafeIconMap = {
    "cup-soda": CupSoda,
    flame: Flame,
    utensils: Utensils,
    sandwich: Sandwich,
    soup: Soup,
    coffee: Coffee,
};

export default function Services() {
    const [services, setServices] = useState(DEFAULT_SERVICES);
    useEffect(() => {
        api.get("/services")
            .then((r) => {
                if (r.data?.services?.length) setServices(r.data.services);
            })
            .catch(() => {});
    }, []);
    return (
        <div data-testid="services-page" className="min-h-screen">
            <section className="py-16 bg-black gb-noise relative">
                <div className="absolute inset-0 gb-grid opacity-40" />
                <div className="max-w-7xl mx-auto px-6 relative">
                    <div className="font-display text-xs tracking-[0.5em] text-neon-red uppercase mb-3">// Pick your battle</div>
                    <h1 className="font-display text-5xl md:text-7xl font-black mb-4">Gaming <span className="neon-red">Services</span></h1>
                    <p className="text-white/70 text-lg max-w-2xl">Four worlds under one roof. Pricing is transparent, slots are real-time.</p>
                </div>
            </section>

            <section className="py-16">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {services.map((s, i) => <ServiceCard key={s.id} service={s} index={i} />)}
                    </div>
                </div>
            </section>

            {/* Food & Café Menu Section */}
            <section className="py-16 bg-black/60 border-y border-white/10" data-testid="cafe-menu-section">
                <div className="max-w-7xl mx-auto px-6 space-y-8">
                    <div className="glass neon-border p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <div className="font-display text-xs tracking-[0.4em] text-neon-red uppercase mb-1">
                                // Play · Eat · Repeat
                            </div>
                            <h2 className="font-display text-3xl md:text-4xl font-bold">
                                Food &amp; <span className="neon-red">Café Menu</span>
                            </h2>
                        </div>
                        <div className="font-display text-xs tracking-widest uppercase text-white/60">
                            Freshly prepared · Served at your station
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {CAFE_MENU.map((section, idx) => {
                            const Icon = cafeIconMap[section.icon] || Utensils;
                            return (
                                <div
                                    key={section.category}
                                    className="glass glass-hover rounded-xl overflow-hidden rise-in flex flex-col"
                                    style={{ animationDelay: `${idx * 60}ms` }}
                                >
                                    {section.image && (
                                        <div className="relative h-44 overflow-hidden">
                                            <img
                                                src={section.image}
                                                alt={section.category}
                                                className="w-full h-full object-cover opacity-85 hover:scale-105 transition-transform duration-700"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                                            <div className="absolute bottom-3 left-5 right-5 flex items-center justify-between">
                                                <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white">
                                                    {section.category}
                                                </h3>
                                                <div className="w-8 h-8 flex items-center justify-center bg-black/70 border border-neon-red/50 text-neon-red rounded-md">
                                                    <Icon size={16} />
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                    <div className="p-6 flex-1 flex flex-col">
                                        <ul className="space-y-3 flex-1">
                                            {section.items.map((item) => (
                                                <li
                                                    key={item.name}
                                                    className="flex items-baseline justify-between gap-3 text-sm md:text-base"
                                                >
                                                    <span className="text-white/85 font-medium">{item.name}</span>
                                                    <span className="flex-1 border-b border-dotted border-white/15 mx-1" />
                                                    <span className="font-display font-bold neon-red whitespace-nowrap">
                                                        ₹{item.price}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Ad Banner Section */}
            <section className="py-12">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="glass neon-border rounded-xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-r from-[#ff0033]/20 to-[#00e5ff]/20 opacity-30 group-hover:opacity-50 transition-opacity" />
                        <div className="relative z-10 flex-1">
                            <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">Fuel Your <span className="neon-red">Game</span></h2>
                            <p className="text-white/80 text-lg mb-6 max-w-lg">
                                Stay sharp and energized. We stock ice-cold Monster Energy and Redbull to keep you carrying the team all night.
                            </p>
                        </div>
                        <div className="relative z-10 flex gap-4 md:gap-8 items-center justify-center">
                            <div className="w-48 h-72 md:w-80 md:h-[450px] rounded-lg overflow-hidden glass-hover shadow-lg">
                                <img src={redbullImage} alt="Red Bull" className="w-full h-full object-cover object-center" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
