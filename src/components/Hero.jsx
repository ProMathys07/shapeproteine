export default function Hero() {
    return (
        <div className="relative h-[60vh] w-full bg-gray-900 overflow-hidden mt-16">
            <img
                src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1920&auto=format&fit=crop"
                alt="Workout"
                className="absolute inset-0 w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                <h1 className="text-5xl md:text-7xl font-black text-white uppercase italic tracking-tighter mb-4 animate-in fade-in slide-in-from-bottom-8 duration-700">
                    Fuel Your <span className="text-red-500">Ampibition</span>
                </h1>
                <p className="text-lg md:text-xl text-gray-200 max-w-2xl font-light mb-8">
                    Premium nutrition for elite performance. Clean ingredients, unmatched taste.
                </p>
                <button className="bg-white text-black px-8 py-3 font-bold uppercase tracking-wider hover:bg-gray-100 transition-colors">
                    Shop Now
                </button>
            </div>
        </div>
    );
}
