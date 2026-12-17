/** Concept-art gallery. Does not represent DENARIXX facilities or deployed products. */
const projects = [
  {
    name: "DENARIXX Frontier AI",
    image: "/media/projects/frontier-ai.jpg",
    description: "Research and development of foundation-model AI systems.",
  },
  {
    name: "DENARIXX Physics AI",
    image: "/media/projects/physics-ai.jpg",
    description: "Scientific computing, numerical simulation and AI-assisted engineering research.",
  },
  {
    name: "DENARIXX Clinic AI",
    image: "/media/projects/clinic-ai.jpg",
    description: "AI reception, appointment assistance and administrative workflows for healthcare practices.",
  },
  {
    name: "DENARIXX Mobility Intelligence",
    image: "/media/projects/mobility-intelligence.jpg",
    description: "Research into intelligent vehicle software and autonomous mobility systems.",
  },
  {
    name: "DENARIXX Innovation Lab",
    image: "/media/projects/innovation-lab.jpg",
    description: "An exploration of emerging robotics, AI and software engineering concepts.",
  },
];

export function TechnologyShowcase() {
  return (
    <section id="technology-showcase" aria-labelledby="technology-showcase-title" className="relative bg-background py-14 sm:py-20 border-y border-border/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mx-auto mb-9 max-w-3xl text-center sm:mb-12">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">Research &amp; Innovation</p>
          <h2 id="technology-showcase-title" className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">Technology Under Development</h2>
          <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">A look at ongoing DENARIXX Technology research and engineering projects.</p>
        </header>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article key={project.name} className="min-w-0 overflow-hidden rounded-2xl border border-primary/20 bg-card transition-colors hover:border-primary/60">
              <img src={project.image} alt={`${project.name} — illustrative concept artwork`} loading="lazy" decoding="async" className="aspect-video w-full object-cover" />
              <div className="p-5 sm:p-6">
                <span className="mb-3 inline-block rounded-full border border-primary/35 px-3 py-1 text-xs font-semibold text-primary">Ongoing Project</span>
                <h3 className="mb-2 text-lg font-bold leading-snug text-white sm:text-xl">{project.name}</h3>
                <p className="text-sm leading-relaxed text-white/75">{project.description}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mx-auto mt-7 max-w-3xl text-center text-xs leading-relaxed text-white/60">Images are AI-generated concept illustrations, not photographs of DENARIXX facilities, staff or deployed products. Projects are at different research and development stages.</p>
      </div>
    </section>
  );
}

export function AssistantConceptShowcase() {
  return (
    <section aria-labelledby="assistant-concept-title" className="bg-secondary/20 py-12 sm:py-16">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
        <div className="min-w-0">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">DENARIXX Technology</p>
          <h2 id="assistant-concept-title" className="text-2xl font-bold text-white sm:text-3xl">Meet the DENARIXX AI Assistant Concept</h2>
          <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">A visual exploration of approachable AI assistants. The illustration represents a concept, not a physical robot or an announcement of a released hardware product.</p>
          <a href="/contact" className="mt-5 inline-block rounded-full border border-primary/60 px-5 py-3 text-sm font-semibold text-primary hover:bg-primary/10">Contact DENARIXX</a>
        </div>
        <img src="/media/denarixx-ai-assistant.webp" alt="Illustration of the DENARIXX AI Assistant concept" loading="lazy" decoding="async" className="mx-auto w-full max-w-md rounded-2xl border border-primary/20 object-contain" />
      </div>
    </section>
  );
}
