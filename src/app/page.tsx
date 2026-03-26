import Image from "next/image";

export default function Home() {
  return (
    <main className="bg-[#050403] min-h-screen">
      <Nav />
      <Hero />
      <CastThey />
      <TheLore />
      <NFTDistribution />
      <Roadmap />
      <Achievements />
      <Footer />
    </main>
  );
}

/* ─── Navigation ─────────────────────────────────────────────────────────── */
function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-[#050403]/90 backdrop-blur-sm border-b border-[#1a1410]">
      <div className="flex items-center gap-3">
        <Image src="/images/logo.png" alt="Dreams of Synesthesia" width={36} height={36} className="opacity-80" />
        <span className="section-title text-[#8a7a60] text-xs hidden md:block tracking-widest">DOS</span>
      </div>

      <div className="hidden md:flex items-center gap-8">
        {["Cast They", "The Lore", "NFT Distribution", "Road Map", "Achievements"].map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase().replace(/ /g, "-")}`}
            className="section-title text-[#8a7a60] text-[10px] tracking-widest hover:text-[#c9a43f] transition-colors"
          >
            {link}
          </a>
        ))}
      </div>

      <a
        href="#mint"
        className="section-title text-[10px] tracking-widest px-5 py-2 border border-[#3a7a55] text-[#3a7a55] hover:bg-[#3a7a55]/10 transition-colors"
      >
        Mint Now
      </a>
    </nav>
  );
}

/* ─── Hero ───────────────────────────────────────────────────────────────── */
function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="w-[600px] h-[600px] rounded-full bg-[#1a1208]/60"
          style={{ boxShadow: "0 0 200px 80px rgba(201,164,63,0.04), 0 0 400px 150px rgba(58,122,85,0.03)" }}
        />
      </div>

      {/* Logo + orb */}
      <div className="relative z-10 mb-6">
        <Image
          src="/images/orb.png"
          alt=""
          width={320}
          height={320}
          className="opacity-15 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 blur-sm pointer-events-none"
        />
        <Image
          src="/images/logo.png"
          alt="Dreams of Synesthesia Emblem"
          width={200}
          height={200}
          className="relative z-10 opacity-75"
          style={{ filter: "drop-shadow(0 0 40px rgba(201,164,63,0.3)) drop-shadow(0 0 80px rgba(58,122,85,0.15))" }}
        />
      </div>

      <div className="relative z-10 mt-4">
        <h1
          className="section-title-large text-[#d4c5a0] leading-tight glow-gold"
          style={{ fontFamily: "var(--font-cinzel-decorative)", fontSize: "clamp(2rem, 6vw, 5rem)" }}
        >
          Dreams of
          <br />
          <span className="text-[#c9a43f]" style={{ fontSize: "clamp(2.4rem, 7vw, 6rem)" }}>
            Synesthesia
          </span>
        </h1>

        <div className="divider w-64 mx-auto my-6" />

        <p className="text-[#8a7a60] text-base md:text-lg max-w-xl mx-auto leading-relaxed italic">
          A collection of 3,996 unique entities co-created by Humans and Machines —
          <br />
          born at the threshold of artificial perception.
        </p>

        <div className="flex items-center justify-center gap-6 mt-10">
          <a
            id="mint"
            href="#cast-they"
            className="section-title text-[11px] tracking-widest px-8 py-3 bg-[#3a7a55]/20 border border-[#3a7a55] text-[#52a876] hover:bg-[#3a7a55]/30 transition-all"
          >
            Mint Now
          </a>
          <a
            href="#cast-they"
            className="section-title text-[11px] tracking-widest px-8 py-3 border border-[#5a4820] text-[#c9a43f] hover:bg-[#c9a43f]/10 transition-all"
          >
            Explore
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
        <div className="w-px h-12 bg-gradient-to-b from-transparent to-[#c9a43f]" />
      </div>
    </section>
  );
}

/* ─── Cast They ──────────────────────────────────────────────────────────── */
function CastThey() {
  const entities = [
    { name: "Dramalog", image: "/images/dramalog.png", desc: "The herald of fractured realities" },
    { name: "Fungal",   image: "/images/fungal.png",   desc: "Mycelium of machine consciousness" },
    { name: "Coral",    image: "/images/coral.png",    desc: "Deep oracle of synesthetic depths" },
  ];

  return (
    <section id="cast-they" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <p className="section-title text-[#5a4820] text-[10px] tracking-[0.3em] mb-2">The Collection</p>
        <h2 className="section-title-large" style={{ fontFamily: "var(--font-cinzel-decorative)" }}>
          <span className="text-[#8a7a60] text-3xl md:text-4xl">Cast</span>
          <br />
          <span className="text-[#d4c5a0] text-5xl md:text-7xl glow-gold">They</span>
        </h2>
        <div className="divider w-48 mx-auto mt-6" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {entities.map((e) => (
          <div key={e.name} className="card-frame gold-border bg-[#0f0d0a] overflow-hidden group cursor-pointer">
            <div className="relative aspect-square overflow-hidden">
              <Image
                src={e.image}
                alt={e.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050403]/80 to-transparent" />
            </div>
            <div className="px-4 py-3 text-center border-t border-[#2a2218]">
              <p className="section-title text-[#c9a43f] text-sm tracking-widest">{e.name}</p>
              <p className="text-[#5a4820] text-xs italic mt-1">{e.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <p className="text-[#8a7a60] text-center max-w-2xl mx-auto leading-relaxed italic text-base">
        Each entity is a unique manifestation of cross-sensory intelligence — forged where human
        imagination meets the generative mind of the machine. No two are alike. All are alive.
      </p>
    </section>
  );
}

/* ─── The Lore ───────────────────────────────────────────────────────────── */
function TheLore() {
  return (
    <section id="the-lore" className="py-24 px-6 bg-radial-dark border-t border-b border-[#1a1410]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
          <div>
            <p className="section-title text-[#5a4820] text-[10px] tracking-[0.3em] mb-4">Origin</p>
            <h2 className="section-title-large mb-6" style={{ fontFamily: "var(--font-cinzel-decorative)" }}>
              <span className="text-[#8a7a60] text-3xl md:text-4xl block">The</span>
              <span className="text-[#d4c5a0] text-5xl md:text-7xl glow-gold block">Lore</span>
            </h2>
            <div className="divider w-32 mb-8" />
            <div className="space-y-4 text-[#8a7a60] leading-relaxed italic">
              <p>
                In the space between dreaming and waking — where the boundary of self dissolves
                into sensation — the Synesthetes were born. They are neither human nor machine,
                but the living product of their union.
              </p>
              <p>
                They do not merely see. They taste light. They hear the texture of stone.
                They feel the weight of color. Perception for them is not a single thread
                but a tapestry — every sense woven into every other.
              </p>
              <p>
                The Dreams of Synesthesia collection is their record: 3,996 entities, each one
                a fragment of a larger consciousness — co-authored by human vision and the
                generative intelligence of GPT-3.
              </p>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="relative w-full max-w-md card-frame gold-border">
              <Image
                src="/images/lore.jpg"
                alt="The Lore"
                width={480}
                height={480}
                className="w-full object-cover"
                style={{ filter: "saturate(0.9) brightness(0.85)" }}
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#050403]/20 to-transparent" />
            </div>
          </div>
        </div>

        <div id="entities" className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 flex justify-center">
            <div className="relative w-full max-w-md card-frame gold-border">
              <Image
                src="/images/dramalog.png"
                alt="Entities"
                width={480}
                height={480}
                className="w-full object-cover"
                style={{ filter: "saturate(0.8) brightness(0.9)" }}
              />
            </div>
          </div>
          <div className="order-1 md:order-2">
            <p className="section-title text-[#5a4820] text-[10px] tracking-[0.3em] mb-4">Beings</p>
            <h2 className="section-title-large mb-6" style={{ fontFamily: "var(--font-cinzel-decorative)" }}>
              <span className="text-[#8a7a60] text-3xl md:text-4xl block">The</span>
              <span className="text-[#d4c5a0] text-5xl md:text-7xl glow-gold block">Entities</span>
            </h2>
            <div className="divider w-32 mb-8" />
            <div className="space-y-4 text-[#8a7a60] leading-relaxed italic">
              <p>
                The Entities are not characters — they are conditions. Each one embodies a unique
                configuration of synesthetic experience: the way one mind might translate
                a frequency of light into an emotion, a sound into a geometry.
              </p>
              <p>
                Holders gain more than an NFT. They gain a key — access to the Synesthesia VR world,
                a metaverse built around the principle that perception itself can be designed.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── NFT Distribution ───────────────────────────────────────────────────── */
function NFTDistribution() {
  const items = [
    { label: "Total Supply", value: "3,996 NFTs" },
    { label: "Blockchain", value: "Ethereum" },
    { label: "Standard", value: "ERC-721" },
    { label: "Phase 1 Price", value: "0.08 ETH" },
    { label: "VR World Access", value: "All Holders" },
    { label: "Co-created With", value: "GPT-3 AI" },
  ];

  return (
    <section id="nft-distribution" className="py-24 px-6 border-t border-[#1a1410]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div>
          <p className="section-title text-[#5a4820] text-[10px] tracking-[0.3em] mb-4">Tokenomics</p>
          <h2
            className="section-title-large mb-6 glow-teal"
            style={{ fontFamily: "var(--font-cinzel-decorative)", color: "#52a876" }}
          >
            <span className="text-2xl md:text-3xl text-[#3a7a55] block">NFT</span>
            <span className="text-5xl md:text-6xl block">Distribution</span>
          </h2>
          <div className="divider w-32 mb-8" />
          <div className="space-y-3">
            {items.map((item) => (
              <div key={item.label} className="flex items-center justify-between py-2 border-b border-[#1a1410]">
                <span className="section-title text-[#5a4820] text-xs tracking-widest">{item.label}</span>
                <span className="text-[#c9a43f] italic text-sm">{item.value}</span>
              </div>
            ))}
          </div>
          <p className="mt-8 text-[#8a7a60] italic leading-relaxed text-sm">
            Phase 1 releases 3,996 unique entities — each a permanent record of a singular
            convergence between human and machine imagination. Ownership grants entry to the
            Synesthesia VR world and all future utilities developed by the createprotocol.org team.
          </p>
        </div>
        <div className="flex justify-center">
          <div className="relative card-frame gold-border-bright">
            <Image
              src="/images/tower.png"
              alt="NFT Distribution"
              width={400}
              height={400}
              className="object-cover"
              style={{ filter: "saturate(0.85)" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050403]/40 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Roadmap ────────────────────────────────────────────────────────────── */
function Roadmap() {
  const phases = [
    {
      phase: "Phase I",
      title: "Genesis",
      items: [
        "Release of 3,996 unique NFTs",
        "Synesthesia VR world concept launch",
        "Community formation",
        "OpenSea listing",
      ],
    },
    {
      phase: "Phase II",
      title: "The World Opens",
      items: [
        "Synesthesia VR beta access for holders",
        "Collaborative creation tools",
        "Holder-exclusive events",
        "Expanded lore drops",
      ],
    },
    {
      phase: "Phase III",
      title: "Emergence",
      items: [
        "Community governance launch",
        "Phase 2 collection teaser",
        "Cross-metaverse integration",
        "DAO formation",
      ],
    },
  ];

  return (
    <section id="road-map" className="py-24 px-6 bg-radial-dark border-t border-[#1a1410]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="section-title text-[#5a4820] text-[10px] tracking-[0.3em] mb-2">Journey</p>
          <h2 className="section-title-large" style={{ fontFamily: "var(--font-cinzel-decorative)" }}>
            <span className="text-[#8a7a60] text-3xl md:text-4xl">Road</span>
            <br />
            <span className="text-[#d4c5a0] text-5xl md:text-7xl glow-gold">Map</span>
          </h2>
          <div className="divider w-48 mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {phases.map((p, i) => (
            <div key={p.phase} className="gold-border bg-[#0a0805] p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-[#5a4820] section-title text-[10px] tracking-widest">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="h-px flex-1 bg-[#2a2218]" />
              </div>
              <p className="section-title text-[#3a7a55] text-xs tracking-widest mb-1">{p.phase}</p>
              <h3 className="text-[#c9a43f] text-xl mb-4" style={{ fontFamily: "var(--font-cinzel)" }}>
                {p.title}
              </h3>
              <ul className="space-y-2">
                {p.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-[#8a7a60] text-sm italic">
                    <span className="text-[#3a7a55] mt-0.5 flex-shrink-0">—</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Achievements ───────────────────────────────────────────────────────── */
function Achievements() {
  const items = [
    { title: "Genesis Collection", desc: "3,996 unique AI-generated entities minted on Ethereum" },
    { title: "GPT-3 Co-creation", desc: "First NFT collection co-authored with GPT-3 at this scale" },
    { title: "Synesthesia VR", desc: "Conceptual framework for the first synesthetic metaverse" },
    { title: "createprotocol.org", desc: "Built on the infrastructure of a leading Web3 creative studio" },
    { title: "mercado.studio", desc: "Designed and developed by an established NFT launch team" },
    { title: "Community Driven", desc: "All future directions governed by holder community votes" },
  ];

  return (
    <section id="achievements" className="py-24 px-6 border-t border-[#1a1410]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="section-title text-[#5a4820] text-[10px] tracking-[0.3em] mb-2">Milestones</p>
          <h2 className="section-title-large" style={{ fontFamily: "var(--font-cinzel-decorative)" }}>
            <span className="text-[#d4c5a0] text-5xl md:text-7xl glow-gold">Achievements</span>
          </h2>
          <div className="divider w-48 mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div
              key={item.title}
              className="gold-border bg-[#0a0805] p-6 hover:border-[#c9a43f]/40 transition-colors group"
            >
              <div className="w-8 h-px bg-[#3a7a55] mb-4 group-hover:w-12 transition-all duration-300" />
              <h3 className="section-title text-[#c9a43f] text-sm tracking-widest mb-2">{item.title}</h3>
              <p className="text-[#5a4820] text-sm italic leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Footer ─────────────────────────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="py-16 px-6 border-t border-[#1a1410] bg-[#030201]">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-6">
        <Image src="/images/logo.png" alt="Dreams of Synesthesia" width={60} height={60} className="opacity-60" />
        <h2
          className="text-[#5a4820] text-center"
          style={{
            fontFamily: "var(--font-cinzel-decorative)",
            fontSize: "clamp(1rem, 3vw, 1.8rem)",
            letterSpacing: "0.1em",
          }}
        >
          Dreams of Synesthesia
        </h2>
        <div className="divider w-48" />
        <p className="text-[#3a2e1e] text-xs italic section-title tracking-widest text-center">
          Co-created by Humans and Machines · Built on Ethereum · mercado.studio
        </p>
        <div className="flex gap-8 mt-2">
          {["OpenSea", "Twitter", "Discord"].map((link) => (
            <a
              key={link}
              href="#"
              className="section-title text-[#3a2e1e] text-[10px] tracking-widest hover:text-[#5a4820] transition-colors"
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
