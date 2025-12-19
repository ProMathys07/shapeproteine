export default function Team() {
    const team = ["Kaci", "Mathys", "Maxime"];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 pt-32 min-h-[70vh] flex flex-col items-center justify-center">
            <h1 className="text-5xl font-black uppercase italic mb-12 dark:text-white">The Team</h1>

            <div className="space-y-8 text-center">
                {team.map((member) => (
                    <div key={member} className="p-8 border border-gray-200 dark:border-gray-800 rounded-lg w-64 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors">
                        <p className="text-2xl font-bold dark:text-white">{member}</p>
                        <p className="text-sm text-gray-500 mt-2 uppercase tracking-widest">Co-Founder</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
