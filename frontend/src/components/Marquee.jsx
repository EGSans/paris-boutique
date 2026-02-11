export default function Marquee({ text, speed = 40 }) {
    return (
        <div className="bg-slate-900 text-white overflow-hidden py-3 relative z-40">
            <div className="flex whitespace-nowrap overflow-hidden">
                <div
                    className="animate-marquee inline-block"
                    style={{ animationDuration: `${speed}s` }}
                >
                    <span className="text-xs font-bold uppercase tracking-[0.2em] mx-8">{text}</span>
                    <span className="text-xs font-bold uppercase tracking-[0.2em] mx-8">•</span>
                    <span className="text-xs font-bold uppercase tracking-[0.2em] mx-8">{text}</span>
                    <span className="text-xs font-bold uppercase tracking-[0.2em] mx-8">•</span>
                    <span className="text-xs font-bold uppercase tracking-[0.2em] mx-8">{text}</span>
                    <span className="text-xs font-bold uppercase tracking-[0.2em] mx-8">•</span>
                    <span className="text-xs font-bold uppercase tracking-[0.2em] mx-8">{text}</span>
                    <span className="text-xs font-bold uppercase tracking-[0.2em] mx-8">•</span>
                </div>
                <div
                    className="animate-marquee inline-block absolute top-3 left-0"
                    style={{ animationDuration: `${speed}s` }}
                >
                    <span className="text-xs font-bold uppercase tracking-[0.2em] mx-8">{text}</span>
                    <span className="text-xs font-bold uppercase tracking-[0.2em] mx-8">•</span>
                    <span className="text-xs font-bold uppercase tracking-[0.2em] mx-8">{text}</span>
                    <span className="text-xs font-bold uppercase tracking-[0.2em] mx-8">•</span>
                    <span className="text-xs font-bold uppercase tracking-[0.2em] mx-8">{text}</span>
                    <span className="text-xs font-bold uppercase tracking-[0.2em] mx-8">•</span>
                    <span className="text-xs font-bold uppercase tracking-[0.2em] mx-8">{text}</span>
                    <span className="text-xs font-bold uppercase tracking-[0.2em] mx-8">•</span>
                </div>
            </div>
        </div>
    );
}
