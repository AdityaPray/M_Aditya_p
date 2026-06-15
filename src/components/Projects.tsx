const projects = [
{
icon: "🤖",
    title: "StagingAI (Capstone Project)",
    description:
      "Sistem dan chatbot AI untuk visualisasi interior serta perawatan furnitur. Melibatkan fine-tuning Large Language Model (Gemma & Qwen) menggunakan Unsloth.",
    tech: ["Python", "Flask", "LLM", "Unsloth"],
    github: "https://github.com/AdityaPray/Visualisasi_Interior.git",
},
{
icon: "🏔️",
    title: "Summit Guide System",
    description:
      "Sistem informasi komprehensif untuk manajemen pendakian gunung dan pemesanan sewa perlengkapan, didukung oleh perancangan skema relasi basis data (SQL) yang terstruktur.",
    tech: ["SQL", "Backend", "Database Architecture"],
    github: "https://github.com/AdityaPray/summiteguide.git",
},
{
icon: "🍱",
    title: "Aplikasi Pemesanan Catering",
    description:
      "Platform digital untuk mempermudah proses transaksi pemesanan menu catering, manajemen data pelanggan, dan pelacakan status pesanan secara real-time.",
    tech: ["Laravel", "Flutter", "REST API"],
    github: "https://github.com/mfaizyudhi/catering.git",
},
{
icon: "🏎️",
    title: "Car Drift Game",
    description:
      "Game simulasi balapan yang berfokus pada mekanik kontrol drifting kendaraan, interaksi fisika yang dinamis, dan sistem pencatatan skor lintasan.",
    tech: ["Unity", "C#", "Game Design"],
    github: "https://github.com/AdityaPray/Car_drift.git",
},
];

export default function Projects() {
return (
<section
    id="projects"
    className="max-w-6xl mx-auto py-28 px-6"
>
    <div className="text-center mb-16">
    <p className="text-blue-500 mb-3 font-medium">
        Portfolio
    </p>

    <h2 className="text-5xl font-bold mb-4">
        Featured Projects
    </h2>

    <p className="text-zinc-400">
        Beberapa project yang pernah saya kerjakan.
    </p>
    </div>

    <div className="grid md:grid-cols-2 gap-8">
    {projects.map((project) => (
        <div
        key={project.title}
        className="
            group
            bg-gradient-to-br
            from-zinc-900
            to-zinc-950
            border
            border-zinc-800
            rounded-3xl
            p-8
            hover:border-blue-500
            hover:-translate-y-2
            hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]
            transition-all
            duration-300
        "
        >
        <div className="text-7xl mb-6">
            {project.icon}
        </div>

        <h3 className="text-2xl font-bold mb-4">
            {project.title}
        </h3>

        <p className="text-zinc-400 leading-7 mb-6">
            {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-8">
            {project.tech.map((tech) => (
            <span
                key={tech}
                className="
                px-3
                py-1
                rounded-full
                bg-blue-500/10
                border
                border-blue-500/20
                text-blue-400
                text-sm
                "
            >
                {tech}
            </span>
            ))}
        </div>

        <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="
            inline-flex
            items-center
            gap-2
            px-5
            py-3
            rounded-xl
            bg-blue-600
            hover:bg-blue-700
            transition
            font-medium
            "
        >
            View Project →
        </a>
        </div>
    ))}
    </div>
</section>
);
}