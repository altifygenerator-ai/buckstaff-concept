export default function BuckstaffHomepageDemo() {
  return (
    <main className="min-h-screen bg-[var(--navy-deep)] text-[var(--text)]">
      {/* HERO */}
      <section
  className="relative min-h-[92vh] overflow-hidden border-b border-white/10"
  style={{
    backgroundImage:
      "linear-gradient(to bottom, rgba(3,31,53,.62), rgba(3,31,53,.96)), url('/images/buckstaff-hero.png')",
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  {/* atmospheric overlay */}
  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,.1),transparent_42%)]" />

  {/* subtle logo watermark */}
  <div className="absolute right-[-140px] top-1/2 hidden -translate-y-1/2 lg:block">
    <div className="relative h-[780px] w-[780px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,.06),transparent_72%)]">
      <img
        src="/images/buckstaff-logo-clean.png"
        alt=""
        className="absolute left-1/2 top-1/2 w-[500px] -translate-x-1/2 -translate-y-1/2 opacity-[0.10]"
      />
    </div>
  </div>

  <header className="relative z-10 flex items-center justify-between px-6 py-6 lg:px-14">
    <div className="flex items-center gap-4">
      <img
        src="/images/buckstaff-logo-clean.png"
        alt="Buckstaff Bathhouse"
        className="w-[190px] object-contain"
      />
    </div>

    <nav className="hidden gap-8 text-sm uppercase tracking-[0.2em] text-white/75 lg:flex">
      <a href="#experience" className="transition hover:text-white">
        Experience
      </a>
      <a href="#services" className="transition hover:text-white">
        Services
      </a>
      <a href="#history" className="transition hover:text-white">
        History
      </a>
      <a href="#visit" className="transition hover:text-white">
        Plan Visit
      </a>
    </nav>
  </header>

  <div className="relative z-10 flex min-h-[75vh] items-center px-6 pb-20 pt-8 lg:px-14">
    <div className="max-w-3xl">
      <p className="mb-5 text-sm uppercase tracking-[0.45em] text-[var(--brass-soft)]">
        Arkansas’ Original Bathhouse Experience
      </p>

      <h2 className="font-serif text-5xl leading-[1.02] text-[var(--cream)] md:text-7xl">
        Bathing The World Since 1912.
      </h2>

      <p className="mt-8 max-w-2xl text-lg leading-8 text-white/78 md:text-xl">
        Step inside one of Hot Springs’ most historic destinations and
        experience traditional thermal bathing the way generations of
        visitors have for over a century.
      </p>

      <div className="mt-10 flex flex-wrap gap-4">
        <button className="rounded-full bg-[var(--cream)] px-8 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--navy-dark)] transition hover:scale-[1.02]">
          Plan Your Visit
        </button>

        <button className="rounded-full border border-white/25 bg-white/8 px-8 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-white backdrop-blur transition hover:bg-white/14">
          Explore Services
        </button>
      </div>
    </div>
  </div>
</section>

      {/* TRUST STRIP */}
      <section className="border-b border-white/10 bg-[var(--navy-dark)] px-6 py-8 lg:px-14">
        <div className="grid gap-6 text-center md:grid-cols-4">
          {[
            "Operating Since 1912",
            "Natural Thermal Waters",
            "Located On Bathhouse Row",
            "Traditional Bathhouse Experience",
          ].map((item) => (
            <div key={item}>
              <p className="text-sm uppercase tracking-[0.25em] text-[var(--cream-soft)]">
                {item}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section
        id="experience"
        className="grid gap-16 px-6 py-24 lg:grid-cols-2 lg:px-14"
      >
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-[var(--brass-soft)]">
            First Time Visitors
          </p>

          <h3 className="mt-5 font-serif text-4xl text-[var(--cream)] md:text-5xl">
            A Relaxing Experience From The Moment You Arrive.
          </h3>

          <p className="mt-8 text-lg leading-8 text-white/70">
            Whether you’re visiting Hot Springs for the first time or returning
            for a tradition you’ve loved for years, Buckstaff combines history,
            hospitality, and wellness into an experience unlike anywhere else.
          </p>

          <div className="mt-12 grid gap-6">
            {[
              "Private lockers and guided service",
              "Traditional thermal bathing treatments",
              "Massage and spa add-ons available",
              "Walk-ins welcome for bath services",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-5"
              >
                <div className="h-2 w-2 rounded-full bg-[var(--brass-soft)]" />
                <p className="text-white/85">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 shadow-2xl">
          <img
            src="/images/buckstaff-experience.png"
            alt="Traditional Buckstaff Bathhouse experience"
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy-deep)] via-transparent to-transparent" />

          <div className="absolute bottom-0 left-0 p-8">
            <p className="text-sm uppercase tracking-[0.3em] text-[var(--brass-soft)]">
              Historic Hot Springs
            </p>

            <h4 className="mt-3 font-serif text-3xl text-[var(--cream)]">
              Timeless Wellness.
            </h4>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section
        id="services"
        className="border-y border-white/10 bg-[var(--navy-dark)] px-6 py-24 lg:px-14"
      >
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.35em] text-[var(--brass-soft)]">
            Services
          </p>

          <h3 className="mt-5 font-serif text-4xl text-[var(--cream)] md:text-5xl">
            Traditional Bathing & Spa Treatments.
          </h3>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {[
            {
              title: "Traditional Bath Package",
              desc: "The classic Buckstaff experience featuring thermal bathing and relaxation treatments.",
            },
            {
              title: "Massage Services",
              desc: "Professional massage treatments designed to complement the thermal bath experience.",
            },
            {
              title: "Spa Add-Ons",
              desc: "Facials, foot treatments, and wellness enhancements for a full spa day experience.",
            },
          ].map((service) => (
            <div
              key={service.title}
              className="rounded-[2rem] border border-white/10 bg-white/[0.055] p-8 backdrop-blur"
            >
              <h4 className="font-serif text-3xl text-[var(--cream)]">
                {service.title}
              </h4>

              <p className="mt-5 leading-8 text-white/70">{service.desc}</p>

              <button className="mt-8 text-sm uppercase tracking-[0.25em] text-[var(--brass-soft)]">
                Learn More
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* HISTORY */}
     {/* HISTORY */}
<section
  id="history"
  className="relative grid gap-16 overflow-hidden bg-[var(--cream)] px-6 py-24 text-[var(--navy-deep)] lg:grid-cols-2 lg:px-14"
>
  <div className="order-2 lg:order-1">
    <img
      src="/images/historic-buckstaff.png"
      alt="Historic Buckstaff Bathhouse"
      className="rounded-[2.5rem] border border-black/10 object-cover shadow-2xl"
    />
  </div>

  <div className="order-1 relative flex items-center lg:order-2">
    {/* Heritage watermark */}
    <div className="absolute right-[-140px] top-1/2 hidden -translate-y-1/2 lg:block">
      <div className="relative h-[650px] w-[650px] rounded-full bg-[radial-gradient(circle,rgba(6,63,105,.08),transparent_60%)]">
        <img
          src="/images/buckstaff-logo-clean.png"
          alt=""
          className="absolute left-1/2 top-1/2 w-[420px] -translate-x-1/2 -translate-y-1/2 opacity-[0.20]"
        />
      </div>
    </div>

    <div className="relative z-10">
      <p className="text-sm uppercase tracking-[0.35em] text-[var(--navy)]">
        Over A Century Of Tradition
      </p>

      <h3 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
        A Historic Arkansas Landmark.
      </h3>

      <p className="mt-8 text-lg leading-8 text-[var(--brass-soft)]">
        For generations, Buckstaff Bathhouse has welcomed visitors from around
        the world seeking relaxation, wellness, and the unique thermal bathing
        traditions that made Hot Springs famous.
      </p>

      <button className="mt-10 rounded-full border border-[var(--navy)]/30 px-8 py-4 text-sm uppercase tracking-[0.25em] text-[var(--navy)] transition hover:bg-[var(--navy)] hover:text-white">
        Explore The History
      </button>
    </div>
  </div>
</section>  
      {/* VISIT */}
      <section
        id="visit"
        className="border-t border-white/10 bg-[var(--navy-dark)] px-6 py-24 text-center lg:px-14"
      >
        <p className="text-sm uppercase tracking-[0.35em] text-[var(--brass-soft)]">
          Plan Your Visit
        </p>

        <h3 className="mx-auto mt-5 max-w-4xl font-serif text-4xl leading-tight text-[var(--cream)] md:text-6xl">
          Experience Hot Springs The Way Generations Have Since 1912.
        </h3>

        <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-white/70">
          Located in the heart of historic Bathhouse Row in downtown Hot
          Springs, Arkansas.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button className="rounded-full bg-[var(--cream)] px-8 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--navy-dark)] transition hover:scale-[1.02]">
            Plan Your Visit
          </button>

          <button className="rounded-full border border-white/20 bg-white/8 px-8 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-white backdrop-blur transition hover:bg-white/14">
            View Services
          </button>
        </div>
      </section>
    </main>
  );
}