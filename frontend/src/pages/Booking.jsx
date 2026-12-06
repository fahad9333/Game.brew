import { useEffect } from "react";
import { ExternalLink, Zap } from "lucide-react";
import { BOOKING_URL } from "@/lib/api";

export default function Booking() {
    useEffect(() => {
        window.location.replace(BOOKING_URL);
    }, []);

    return (
        <div className="min-h-screen flex items-center justify-center px-6 py-24" data-testid="booking-redirect-page">
            <div className="glass neon-border p-8 md:p-12 max-w-lg w-full text-center space-y-6">
                <div className="font-display text-xs tracking-[0.4em] text-neon-red uppercase">
                    // Advance Slot Booking
                </div>
                <h1 className="font-display text-3xl md:text-4xl font-black">
                    Redirecting to <span className="neon-red">GameBiller</span>
                </h1>
                <p className="text-white/70 text-sm leading-relaxed">
                    Book your gaming slot in advance on our booking portal. If you are not redirected automatically, click below.
                </p>
                <a
                    href={BOOKING_URL}
                    rel="noreferrer"
                    className="btn-clip bg-neon-red hover:bg-neon-redSoft text-white font-display uppercase tracking-widest text-sm px-8 py-4 inline-flex items-center gap-2 shadow-[0_0_25px_rgba(255,0,51,0.35)] transition-colors"
                >
                    <Zap size={16} /> Book Your Slot <ExternalLink size={15} />
                </a>
            </div>
        </div>
    );
}
