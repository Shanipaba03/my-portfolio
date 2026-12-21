import Image from "next/image";
import MobileNav from "./components/MobileNav";

function GitHubIcon({ size = 24 }: { size?: number }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
        >
            <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.76 2.2 3.28 1.56.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.23-5.1 5.51.4.35.75 1.02.75 2.06V22c0 .29.2.63.77.52A11.1 11.1 0 0 0 12 .9Z" />
        </svg>
    );
}

const projects = [
    {
        number: "01",
        title: "Ryzera POS",
        image: "/Projects/ryzera-pos.png",
        category: "Software Development",
        description:
            "Contributed to the POS Billing and Returns module of a point-of-sale and inventory management system as part of a university software development project.",
        skills: ["Next.js", "NestJS", "React", "TypeScript", "Tailwind CSS", "PostgreSQL"],
        github: "https://github.com/Ryzera/Ryzera-POS",
        demo: "",
    },
    {
        number: "02",
        title: "Spice Production & Business Management System",
        image: "/Projects/spice-system.png",
        category: "Software Development",
        description:
            "An ongoing individual academic project proposing a web-based system to streamline a small-scale spice production business, covering orders, inventory, production, packaging, payments and deliveries, with demand forecasting and profitability analytics.",
        skills: ["Next.js", "NestJS", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma"],
        github: "https://github.com/Shanipaba03/Spice-production-business-management-system",
        demo: "",
    },
    {
        number: "03",
        title: "MoraBlog",
        image: "/Projects/morablog.jpg",
        category: "Web Development",
        description:
            "A web-based blog application with user authentication and post management features, allowing users to create, edit and delete blog posts.",
        skills: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
        github: "https://github.com/Shanipaba03/morablog",
        demo: "https://morablog.infinityfree.me",
    },
    {
        number: "04",
        title: "SealMaster",
        image: "/Projects/sealmaster.jpg",
        category: "Microcontroller Project",
        description:
            "A university team project focused on automating paper sealing using a touchscreen, microcontroller, sensor and actuator.",
        skills: ["Arduino", "Sensors", "Automation"],
        github: "",
        demo: "",
    },
];

export default function Home() {
    return (
        <main className="min-h-screen bg-[#050907] text-white">
            {/* Navigation */}
            <MobileNav />

            {/* Hero */}
            <section id="home" className="relative isolate overflow-hidden bg-[#030806] text-white">
                <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_45%,rgba(0,180,100,0.09),transparent_40%)]" />
                <div className="pointer-events-none absolute right-0 top-0 -z-10 h-full w-1/2 opacity-[0.06] [background-image:linear-gradient(rgba(16,185,129,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.5)_1px,transparent_1px)] [background-size:40px_40px]" />
                <div className="mx-auto grid min-h-[calc(100vh-70px)] max-w-[1400px] items-center gap-12 px-5 py-12 sm:gap-14 sm:px-10 sm:py-20 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10 lg:px-14">
                    <div className="relative z-10 max-w-2xl">
                        <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-emerald-500/30 bg-emerald-400/5 px-4 py-2">
                            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                            <span className="text-sm font-medium text-emerald-300">Aspiring Software Engineer</span>
                        </div>
                        <p className="mb-5 text-xs font-medium tracking-[0.3em] text-gray-400 sm:text-sm">HELLO, WELCOME TO MY PORTFOLIO</p>
                        <h1 className="text-5xl font-bold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
                            Hi, I&apos;m <span className="mt-2 block text-emerald-400">Apna Shanipaba.</span>
                        </h1>
                        <h2 className="mt-7 max-w-xl text-xl font-medium leading-relaxed text-gray-200 sm:text-2xl">
                            Building modern web applications through <span className="text-emerald-400">clean code</span> and{" "}
                            <span className="text-emerald-400">practical solutions.</span>
                        </h2>
                        <p className="mt-6 max-w-xl text-sm leading-7 text-gray-400 sm:text-base sm:leading-8">
                            I&apos;m an Information Technology and Management undergraduate at the University of Moratuwa, passionate about software development, web technologies and creating real-world solutions. I enjoy learning new technologies and building applications that make an impact.
                        </p>
                        <div className="mt-9 flex flex-wrap gap-4">
                            <a href="#projects" className="inline-flex items-center gap-3 rounded-xl bg-emerald-400 px-6 py-3.5 font-semibold text-black transition hover:-translate-y-1 hover:bg-emerald-300">
                                View My Projects <span aria-hidden="true">↗</span>
                            </a>
                            <a href="/Apna_Shanipaba_CV.pdf" download="Software-Engineering-CV.pdf" className="inline-flex items-center gap-3 rounded-xl border border-emerald-800 px-6 py-3.5 font-semibold text-white transition hover:-translate-y-1 hover:border-emerald-400 hover:text-emerald-300">
                                Download My CV <span aria-hidden="true">↓</span>
                            </a>
                        </div>
                        <div className="mt-10 flex items-center gap-3 text-sm text-gray-500">
                            <span className="h-px w-10 bg-emerald-500/60" />Information Technology &amp; Management
                        </div>
                    </div>

                    {/* Profile */}
                    <div className="relative mx-auto w-full max-w-[350px] pb-12 sm:max-w-[370px] sm:pb-0 lg:ml-auto lg:mr-8 lg:max-w-[360px] xl:mr-14">
                        <div className="absolute -inset-4 rounded-[2rem] border border-emerald-500/10" />
                        <div className="absolute -inset-3 rounded-[2rem] bg-emerald-500/10 blur-2xl" />
                        <div className="absolute -right-4 -top-5 aspect-square w-3/4 rounded-full border border-emerald-500/30" />

                        {/* Profile Image */}
                        <div className="relative rounded-[1.8rem] border border-emerald-500/30 bg-[#07100b] p-3 shadow-2xl shadow-emerald-950/30">
                            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.3rem] bg-[#111914]">
                                <Image
                                    src="/profile.png"
                                    alt="Apna Shanipaba - Aspiring Software Engineer"
                                    width={680}
                                    height={850}
                                    priority
                                    className="h-full w-full object-cover object-center"
                                />

                                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/60 to-transparent px-5 pb-6 pt-24">
                                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-emerald-400">
                                        My Developer Journey
                                    </p>
                                    <h3 className="mt-2 text-lg font-semibold text-white">
                                        Software Development
                                    </h3>
                                </div>
                            </div>
                        </div>

                        {/* Career Focus Card */}
                        <div className="absolute right-0 top-8 z-20 w-fit max-w-[85%] rounded-xl border border-emerald-500/30 bg-[#0b120e]/95 px-4 py-3 shadow-xl backdrop-blur sm:-right-8">
                            <p className="text-xs text-gray-400">Career Focus</p>
                            <p className="mt-1 text-sm font-semibold text-emerald-300">
                                Software Engineering
                            </p>
                        </div>

                        {/* Education Card */}
                        <div className="absolute bottom-0 left-0 z-20 w-fit max-w-[95%] rounded-xl border border-emerald-500/30 bg-[#0b120e]/95 p-4 shadow-xl backdrop-blur sm:-bottom-5 sm:-left-8">
                            <p className="text-xs text-gray-400">Currently studying at</p>
                            <p className="mt-1 text-sm font-semibold text-white">
                                University of Moratuwa
                            </p>
                            <p className="mt-1 text-xs text-emerald-400">
                                BSc (Hons) IT &amp; Management
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* About */}
            <section id="about" className="relative overflow-hidden bg-[#050907] px-6 py-24 text-white sm:px-10 lg:px-14 border-t border-emerald-500/20 pt-16 mt-16">
                <div className="mx-auto max-w-6xl">
                    <div className="mb-12 max-w-2xl">
                        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-emerald-400">Get to know me</p>
                        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">About <span className="text-emerald-400">Me</span></h2>
                        <div className="mt-5 h-1 w-16 rounded-full bg-emerald-400" />
                    </div>
                    <div className="grid items-start gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
                        <div>
                            <h3 className="mb-5 text-xl font-semibold leading-relaxed text-gray-100 sm:text-2xl">An IT &amp; Management undergraduate passionate about software development and practical technology solutions.</h3>
                            <p className="mb-5 text-sm leading-8 text-gray-400 sm:text-base">I&apos;m an Information Technology and Management undergraduate at the University of Moratuwa, interested in building useful, reliable, and user-friendly software applications.</p>
                            <p className="mb-5 text-sm leading-8 text-gray-400 sm:text-base">Through academic and team projects, I&apos;ve gained experience in web development, database management, and developing application features to address practical requirements.</p>
                            <p className="text-sm leading-8 text-gray-400 sm:text-base">I&apos;m continuously improving my technical skills, exploring modern web technologies, and working towards my goal of becoming a Software Engineer.</p>
                            <a href="#projects" className="mt-8 inline-flex items-center gap-2 rounded-lg border border-emerald-500/40 px-5 py-3 text-sm font-semibold text-emerald-300 transition hover:border-emerald-400 hover:bg-emerald-400/10">Explore My Projects <span aria-hidden="true">↗</span></a>
                        </div>
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                            {[{ number: "01", title: "Software Development", description: "Developing practical applications and useful features." }, { number: "02", title: "Web Technologies", description: "Exploring modern frontend, backend, and database technologies." }, { number: "03", title: "Problem Solving", description: "Understanding requirements and finding effective solutions." }, { number: "04", title: "Continuous Learning", description: "Strengthening technical knowledge through projects and practice." }].map((item) => (
                                <div key={item.number} className="group rounded-xl border border-emerald-900/60 bg-[#09110c] p-5 transition duration-300 hover:-translate-y-1 hover:border-emerald-500/50">
                                    <div className="flex items-start gap-4">
                                        <span className="pt-1 text-sm font-bold text-emerald-400">{item.number}</span>
                                        <div><h4 className="font-semibold text-gray-100 transition group-hover:text-emerald-300">{item.title}</h4><p className="mt-2 text-sm leading-6 text-gray-400">{item.description}</p></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Projects */}
            <section id="projects" className="scroll-mt-24 bg-[#08110c]">
                <div className="mx-auto max-w-6xl px-6 py-20">
                    <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">What I&apos;ve Worked On</p>
                    <h2 className="mt-3 text-3xl font-bold md:text-4xl">Featured Projects</h2>
                    <p className="mt-4 max-w-2xl leading-7 text-gray-400">A selection of university and personal projects that demonstrate my technical knowledge and problem-solving skills.</p>
                    <div className="mt-10 grid gap-6 md:grid-cols-2">
                        {projects.map((project) => (
                            <article key={project.number} className="group flex flex-col rounded-2xl border border-emerald-900/60 bg-[#050907] p-6 transition duration-300 hover:-translate-y-2 hover:border-emerald-500">
                                <div className="relative mb-5 h-48 overflow-hidden rounded-xl border border-emerald-900/50 bg-[#10281a]">
                                    <Image src={project.image} alt={`${project.title} project preview`} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition duration-500 group-hover:scale-105" />
                                    <div className="absolute left-3 top-3 rounded-lg border border-emerald-500/30 bg-black/75 px-3 py-1.5 text-sm font-bold text-emerald-400 backdrop-blur-sm">{project.number}</div>
                                </div>
                                <p className="text-xs font-medium uppercase tracking-wider text-emerald-300">{project.category}</p>
                                <h3 className="mt-6 text-2xl font-semibold transition group-hover:text-emerald-400">{project.title}</h3>
                                <p className="mt-4 flex-1 leading-7 text-gray-400">{project.description}</p>
                                <div className="mt-5 flex flex-wrap gap-2">
                                    {project.skills.map((skill) => <span key={skill} className="rounded-md bg-emerald-950/70 px-3 py-1.5 text-xs text-emerald-200">{skill}</span>)}
                                </div>
                                <div className="mt-6 flex flex-wrap gap-3">
                                    {project.github && (
                                        <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} on GitHub`} className="inline-flex items-center gap-2 rounded-lg border border-emerald-500 px-4 py-2.5 text-sm font-medium text-emerald-400 transition hover:bg-emerald-500 hover:text-black">
                                            <GitHubIcon size={17} /> GitHub <span aria-hidden="true"></span>
                                        </a>
                                    )}
                                    {project.demo && (
                                        <a
                                            href={project.demo}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 rounded-lg border border-emerald-500 px-4 py-2.5 text-sm font-medium text-emerald-400 transition duration-300 hover:-translate-y-0.5 hover:bg-emerald-500 hover:text-black"
                                        >
                                            <span>🌐</span>
                                            Live Demo
                                            <span aria-hidden="true"></span>
                                        </a>
                                    )}
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Skills */}
            <section id="skills" className="scroll-mt-24 border-t border-white/10 bg-[#050907]">
                <div className="mx-auto max-w-6xl px-6 py-24">
                    <div className="mb-12">
                        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-400">My Expertise</p>
                        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Skills <span className="text-emerald-400">&amp; Tools</span></h2>
                        <p className="mt-5 max-w-2xl leading-8 text-gray-400">A blend of technical knowledge, business understanding and collaboration skills that help me contribute to meaningful digital solutions.</p>
                    </div>
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        <div className="group rounded-2xl border border-emerald-900/50 bg-gradient-to-br from-emerald-950/40 to-[#080d0a] p-6 transition duration-300 hover:-translate-y-1 hover:border-emerald-500/70">
                            <div className="flex items-center gap-4"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-400/10 text-2xl">💻</div><div><h3 className="text-lg font-semibold text-white">Web Development</h3><p className="mt-1 text-sm text-gray-500">Technical foundations</p></div></div>
                            <div className="mt-6 flex flex-wrap gap-2">{["HTML", "CSS", "JavaScript", "PHP", "C", "Python", "Java"].map((skill) => <span key={skill} className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-gray-300 transition hover:border-emerald-500/50 hover:text-emerald-300">{skill}</span>)}</div>
                        </div>
                        <div className="group rounded-2xl border border-emerald-900/50 bg-gradient-to-br from-emerald-950/40 to-[#080d0a] p-6 transition duration-300 hover:-translate-y-1 hover:border-emerald-500/70">
                            <div className="flex items-center gap-4"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-400/10 text-2xl">⚙️</div><div><h3 className="text-lg font-semibold text-white">Frameworks &amp; Tools</h3><p className="mt-1 text-sm text-gray-500">Technologies I work with</p></div></div>
                            <div className="mt-6 flex flex-wrap gap-2">{["Next.js", "NestJS", "React", "Node.js", "TypeScript", "Tailwind CSS", "MySQL", "PostgreSQL", "GitHub", "WebStorm", "Microsoft Office"].map((skill) => <span key={skill} className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-gray-300 transition hover:border-emerald-500/50 hover:text-emerald-300">{skill}</span>)}</div>
                        </div>
                        <div className="group rounded-2xl border border-emerald-900/50 bg-gradient-to-br from-emerald-950/40 to-[#080d0a] p-6 transition duration-300 hover:-translate-y-1 hover:border-emerald-500/70 md:col-span-2 lg:col-span-1">
                            <div className="flex items-center gap-4"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-400/10 text-2xl">📊</div><div><h3 className="text-lg font-semibold text-white">Business &amp; Professional</h3><p className="mt-1 text-sm text-gray-500">Business-focused skills</p></div></div>
                            <div className="mt-6 flex flex-wrap gap-2">{["Business Analysis", "Project Coordination", "Teamwork", "Communication", "Problem Solving", "UI/UX Fundamentals"].map((skill) => <span key={skill} className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-gray-300 transition hover:border-emerald-500/50 hover:text-emerald-300">{skill}</span>)}</div>
                        </div>
                    </div>
                    <div className="mt-10 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 border-t border-white/10 pt-8 text-center text-sm text-gray-500"><span className="h-2 w-2 rounded-full bg-emerald-400" /><p>Continuously learning, improving and exploring new technologies.</p></div>
                </div>
            </section>


            {/* Education & Certificates */}
            <section
                id="education"
                className="scroll-mt-24 bg-[#050807] px-6 py-20 text-white sm:px-10 lg:px-14 border-t border-emerald-500/20 pt-16 mt-16">
                <div className="mx-auto max-w-6xl">

                    {/* Section Heading */}
                    <div className="mb-12">
                        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-emerald-400">
                            My Journey
                        </p>

                        <h2 className="text-3xl font-bold sm:text-4xl">
                            Education <span className="text-emerald-400">& Achievements</span>
                        </h2>

                        <div className="mt-4 h-1 w-14 rounded-full bg-emerald-400" />
                    </div>

                    {/* Education */}
                    <div>
                        <h3 className="mb-6 text-2xl font-semibold">
                            Education
                        </h3>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                            {/* University */}
                            <article className="rounded-xl border border-emerald-900/60 bg-[#0b110e] p-5 transition hover:border-emerald-500/60">
                                <div className="flex items-start gap-3">
                                    <span className="text-2xl">🎓</span>

                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                                            Undergraduate
                                        </p>

                                        <h4 className="mt-2 text-lg font-bold leading-snug">
                                            BSc (Hons) in Information Technology and Management
                                        </h4>

                                        <p className="mt-2 text-sm text-gray-300">
                                            University of Moratuwa
                                        </p>

                                        <p className="mt-1 text-xs text-gray-500">
                                            Faculty of Information Technology · Level 3
                                        </p>
                                    </div>
                                </div>
                            </article>

                            {/* AAT */}
                            <article className="rounded-xl border border-emerald-900/60 bg-[#0b110e] p-5 transition hover:border-emerald-500/60">
                                <div className="flex items-start gap-3">
                                    <span className="text-2xl">📊</span>

                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                                            Accounting Qualification
                                        </p>

                                        <h4 className="mt-2 text-lg font-bold">
                                            AAT Sri Lanka
                                        </h4>

                                        <p className="mt-2 text-sm text-gray-300">
                                            Passed Finalist
                                        </p>
                                    </div>
                                </div>
                            </article>

                            {/* School */}
                            <article className="rounded-xl border border-emerald-900/60 bg-[#0b110e] p-5 transition hover:border-emerald-500/60">
                                <div className="flex items-start gap-3">
                                    <span className="text-2xl">🏫</span>

                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                                            School Education
                                        </p>

                                        <h4 className="mt-2 text-lg font-bold">
                                            Sumana Balika Vidyalaya, Ratnapura
                                        </h4>

                                        <p className="mt-2 text-sm text-gray-300">
                                            G.C.E. Advanced Level
                                        </p>

                                        <p className="mt-1 text-xs text-gray-500">
                                            Commerce Stream
                                        </p>
                                    </div>
                                </div>
                            </article>

                            {/* Chartered Accountancy */}
                            <article className="rounded-xl border border-emerald-900/60 bg-[#0b110e] p-5 transition hover:border-emerald-500/60">
                                <div className="flex items-start gap-3">
                                    <span className="text-2xl">📚</span>

                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                                            Professional Studies
                                        </p>

                                        <h4 className="mt-2 text-lg font-bold">
                                            Chartered Accountancy
                                        </h4>

                                        <p className="mt-2 text-sm text-gray-300">
                                            CA Sri Lanka
                                        </p>

                                        <span className="mt-3 inline-flex rounded-full border border-emerald-500/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
                                Currently Pursuing
                            </span>
                                    </div>
                                </div>
                            </article>

                        </div>
                    </div>

                    {/* Certificates */}
                    <div className="mt-24">
                        <div className="mb-6">
                            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-emerald-400">
                                Additional Learning
                            </p>

                            <h3 className="text-2xl font-semibold">
                                Certificates
                            </h3>
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                            {/* Python Certificate */}
                            <article className="group rounded-xl border border-emerald-900/60 bg-[#0b110e] p-6 transition duration-300 hover:-translate-y-1 hover:border-emerald-500/60">
                                <div className="flex items-start gap-4">

                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10 text-2xl">
                            💻
                        </span>

                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                                            Certificate
                                        </p>

                                        <h4 className="mt-2 text-lg font-bold transition group-hover:text-emerald-300">
                                            Python for Beginners
                                        </h4>

                                        <p className="text-xs text-gray-400 mt-1">
                                            E-Certificate · University of Moratuwa
                                        </p>

                                        <p className="mt-2 text-sm leading-6 text-gray-400">
                                            Introduction to Python programming and fundamental concepts.
                                        </p>

                                        <a
                                            href="/certificates/python-for-beginners.pdf"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="mt-4 inline-flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-400 transition-all duration-300 hover:bg-emerald-500 hover:text-white hover:shadow-lg hover:shadow-emerald-500/20"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                width="16"
                                                height="16"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            >
                                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                                <path d="M14 2v6h6" />
                                                <path d="M12 18v-6" />
                                                <path d="m9 15 3 3 3-3" />
                                            </svg>
                                            View Certificate
                                        </a>
                                    </div>

                                </div>
                            </article>

                            {/* Web Design Certificate */}
                            <article className="group rounded-xl border border-emerald-900/60 bg-[#0b110e] p-6 transition duration-300 hover:-translate-y-1 hover:border-emerald-500/60">
                                <div className="flex items-start gap-4">

                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10 text-2xl">
                            🎨
                        </span>

                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                                            Certificate
                                        </p>

                                        <h4 className="mt-2 text-lg font-bold transition group-hover:text-emerald-300">
                                            Web Design for Beginners
                                        </h4>

                                        <p className="text-xs text-gray-400 mt-1">
                                            E-Certificate · University of Moratuwa
                                        </p>

                                        <p className="mt-2 text-sm leading-6 text-gray-400">
                                            Introduction to web design concepts and website development fundamentals.
                                        </p>

                                        <a
                                            href="/certificates/web-design-for-beginners.pdf"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="mt-4 inline-flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-400 transition-all duration-300 hover:bg-emerald-500 hover:text-white hover:shadow-lg hover:shadow-emerald-500/20"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                width="16"
                                                height="16"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            >
                                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                                <path d="M14 2v6h6" />
                                                <path d="M12 18v-6" />
                                                <path d="m9 15 3 3 3-3" />
                                            </svg>
                                            View Certificate
                                        </a>
                                    </div>

                                </div>
                            </article>

                        </div>
                    </div>

                </div>
            </section>

            {/* Contact */}
            <section id="contact" className="scroll-mt-24 border-t border-emerald-900/40 bg-[#050807] px-6 py-20 text-white sm:px-10 lg:px-14">
                <div className="mx-auto max-w-6xl">
                    <div className="mb-10 max-w-2xl"><p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-emerald-400">Get In Touch</p><h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl">Let&apos;s Connect <span className="text-emerald-400">Together.</span></h2><p className="mt-4 text-sm leading-7 text-gray-400 sm:text-base">I&apos;m interested in opportunities where technology and business come together. Feel free to connect with me about internships, projects, or professional opportunities.</p></div>
                    <div className="grid gap-5 lg:grid-cols-[1fr_1.2fr]">
                        <div className="rounded-2xl border border-emerald-900/60 bg-[#0a110d] p-5 sm:p-6">
                            <h3 className="text-lg font-semibold">Contact Information</h3><p className="mt-2 text-sm leading-6 text-gray-400">You can reach me through the following platforms.</p>
                            <div className="mt-6 space-y-3">
                                <a href="https://mail.google.com/mail/?view=cm&fs=1&to=apnashanipaba17@gmail.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-xl border border-white/10 p-4 transition hover:border-emerald-500/50 hover:bg-emerald-400/5">
                                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-emerald-400/10 text-xl text-emerald-400">✉</span><span className="min-w-0"><span className="block text-xs text-gray-500">Email</span><span className="mt-1 block break-all text-sm text-gray-200">apnashanipaba17@gmail.com</span></span><span className="ml-auto text-emerald-400">↗</span>
                                </a>
                                <a href="https://www.linkedin.com/in/apna-shanipaba/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-xl border border-white/10 p-4 transition hover:border-emerald-500/50 hover:bg-emerald-400/5">
                                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-emerald-400/10 text-lg font-bold text-emerald-400">in</span><span><span className="block text-xs text-gray-500">LinkedIn</span><span className="mt-1 block text-sm text-gray-200">Connect professionally</span></span><span className="ml-auto text-emerald-400">↗</span>
                                </a>
                                <a href="https://github.com/Shanipaba03" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-xl border border-white/10 p-4 transition hover:border-emerald-500/50 hover:bg-emerald-400/5">
                                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-emerald-400/10 text-emerald-400"><GitHubIcon size={25} /></span><span><span className="block text-xs text-gray-500">GitHub</span><span className="mt-1 block text-sm text-gray-200">github.com/Shanipaba03</span></span><span className="ml-auto text-emerald-400">↗</span>
                                </a>
                            </div>
                        </div>
                        <div className="flex flex-col justify-between rounded-2xl border border-emerald-900/60 bg-gradient-to-br from-[#102017] to-[#080c09] p-6 sm:p-8">
                            <div><span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-400/10 px-3 py-1.5 text-xs font-medium text-emerald-300"><span className="h-2 w-2 rounded-full bg-emerald-400" />Open to Learning &amp; Opportunities</span><h3 className="mt-6 text-2xl font-bold leading-snug sm:text-3xl">Let&apos;s build something meaningful.</h3><p className="mt-4 max-w-lg text-sm leading-7 text-gray-400 sm:text-base">I&apos;m looking forward to learning from industry professionals, collaborating with teams, and contributing to projects that solve real-world problems through technology and business understanding.</p></div>
                            <div className="mt-8 flex flex-wrap gap-3">
                                <a href="https://mail.google.com/mail/?view=cm&fs=1&to=apnashanipaba17@gmail.com&su=Portfolio%20Inquiry" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-emerald-400 px-5 py-3 text-sm font-semibold text-black transition hover:-translate-y-0.5 hover:bg-emerald-300">Email Me <span>✉</span></a>
                                <a href="/Apna_Shanipaba_CV.pdf" download="Apna-Shanipaba-CV.pdf" className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/50 px-5 py-3 text-sm font-semibold text-emerald-300 transition hover:border-emerald-400 hover:bg-emerald-400/10">Download My CV</a>
                            </div>
                            <p className="mt-8 border-t border-white/10 pt-4 text-xs text-gray-500">University of Moratuwa · Information Technology and Management</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-white/10 px-6 py-7 text-center text-sm text-gray-500">
                © 2026 Apna Shanipaba · Built with Next.js
            </footer>
        </main>
    );
}
