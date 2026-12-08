import type { NextPage } from 'next'
import Head from 'next/head'
import Image from 'next/image'
import Header from '../components/Header'
import Reveal from '../components/Reveal'
import { Arrow, GitHub, LinkedIn, Mail } from '../components/Icons'
import { caseStudies, education, experience, now, profile, repos, skills, stats } from '../content/site'

const title = 'Nicolas Hübner | Senior Software Engineer, Frontend Platform and AI'
const description =
  'Senior Software Engineer in São Paulo, Brazil with about 8 years of experience. frontend platform and AI engineer: I build web and mobile products with teams of AI agents.'

const Chips = ({ items }: { items: string[] }) => (
  <ul className="chips">
    {items.map((i) => <li key={i}>{i}</li>)}
  </ul>
)

const SectionHead = ({ id, label, title }: { id: string; label: string; title: string }) => (
  <div className="section-head">
    <p className="label">{label}</p>
    <h2 id={id}>{title}</h2>
  </div>
)

const Home: NextPage = () => (
  <>
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="theme-color" content="#0A0A0B" />
      <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      <link rel="canonical" href={profile.url} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={profile.url} />
      <meta property="og:image" content={`${profile.url}/og.png`} />
      <meta name="twitter:card" content="summary_large_image" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: profile.name,
            jobTitle: 'Senior Software Engineer',
            url: profile.url,
            sameAs: [profile.github, profile.linkedin],
          }),
        }}
      />
    </Head>

    <a href="#main" className="skip">Skip to content</a>
    <Header />

    <main id="main">
      <section id="top" className="hero" aria-labelledby="hero-title">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="pill"><span className="dot" aria-hidden="true" />{profile.role} · {profile.location}</p>
            <h1 id="hero-title">I build software with <span className="grad">teams of AI agents</span>.</h1>
            <p className="lead">
              Senior frontend and platform engineer with about 8 years of building web and mobile products. Today I own the shared foundation and the release process behind the web and mobile apps of a large B2B company.
              Since 2025 my workflow has been AI-driven, using a mix of models chosen per task, with people still making the decisions and doing the reviews.
            </p>
            <div className="actions">
              <a className="btn btn-primary" href="#work">View work</a>
              <a className="btn btn-secondary" href="#contact">Get in touch</a>
            </div>
            <dl className="stats">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="hero-photo">
            <Image
              src="/profile.jpg"
              alt="Portrait of Nicolas Hübner"
              width={400}
              height={400}
              priority
              sizes="(max-width: 900px) 70vw, 420px"
            />
          </div>
        </div>
      </section>

      <section id="now-section" className="section" aria-labelledby="now">
        <div className="container">
          <Reveal>
            <SectionHead id="now" label="01 / What I do now" title="Engineering with multi-agent systems" />
            <div className="split">
              <div>
                <p className="body-lg">{now.intro}</p>
                <ul className="points">
                  {now.points.map((p) => (
                    <li key={p.title}><strong>{p.title}.</strong> {p.text}</li>
                  ))}
                </ul>
              </div>
              <figure className="diagram" aria-label="Diagram: OpenBot is my main workspace, alongside Claude, Cursor, Grok, Kimi, Gemini and local models, each with a usage tag">
                <div className="diagram-hub">OpenBot<span className="tag">main workspace</span></div>
                <ul className="diagram-nodes">
                  {now.agents.map((a) => <li key={a.name}>{a.name}<span className="tag">{a.tag}</span></li>)}
                </ul>
                <figcaption>OpenBot is my main workspace. For each task I pick the model that fits it best.</figcaption>
              </figure>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="work" className="section" aria-labelledby="work-title">
        <div className="container">
          <Reveal>
            <SectionHead id="work-title" label="02 / Selected work" title="Products and open source" />
            <h3 className="sub">Case studies</h3>
            <p className="muted note">Commercial work is described at a high level only. No client names, data or screenshots.</p>
            <div className="grid grid-3">
              {caseStudies.map((c) => (
                <article key={c.name} className="card">
                  <p className="label">{c.kind}</p>
                  <h3>{c.name}</h3>
                  <p>{c.text}</p>
                  <Chips items={c.stack} />
                </article>
              ))}
            </div>
            <h3 className="sub">Public repositories</h3>
            <div className="grid grid-2">
              {repos.map((r) => (
                <a key={r.name} className="card card-link" href={r.url} target="_blank" rel="noopener noreferrer">
                  <p className="label">{r.note ?? 'Open source'}</p>
                  <h3 className="mono">{r.name} <span className="arrow"><Arrow /></span><span className="sr">(opens GitHub)</span></h3>
                  <p>{r.text}</p>
                  <Chips items={r.stack} />
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="experience" className="section" aria-labelledby="exp-title">
        <div className="container">
          <Reveal>
            <SectionHead id="exp-title" label="03 / Experience" title="Where I have worked" />
            <ol className="timeline">
              {experience.map((j) => (
                <li key={j.role + j.org}>
                  <p className="label">{j.period ?? 'Background'}</p>
                  <h3>{j.role}</h3>
                  <p className="org">{j.org}</p>
                  <p>{j.text}</p>
                  {j.bullets && <ul className="bullets">{j.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
                  {j.tags.length > 0 && <Chips items={j.tags} />}
                </li>
              ))}
            </ol>
            <h3 className="sub">Education</h3>
            <ul className="edu">
              {education.map((e) => (
                <li key={e.degree}><strong>{e.degree}</strong>, {e.school} <span className="muted">({e.period})</span></li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section id="skills" className="section" aria-labelledby="skills-title">
        <div className="container">
          <Reveal>
            <SectionHead id="skills-title" label="04 / Stack" title="Tools I work with" />
            <div className="grid grid-3">
              {skills.map((g) => (
                <div key={g.group} className="card">
                  <h3>{g.group}</h3>
                  <Chips items={g.items} />
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="about" className="section" aria-labelledby="about-title">
        <div className="container">
          <Reveal>
            <SectionHead id="about-title" label="05 / About" title="Engineer with a marketing brain" />
            <div className="prose">
              <p>
                I work across backend, frontend and mobile, with a focus on platform engineering, mobile architecture,
                developer experience and reliability. I pick technology by system constraints, and I have taken a product
                from an empty repository to 40,000+ active users.
              </p>
              <p>
                My degree is in Advertising and Public Relations (UFMG), which is why I care about the people using a product
                as much as the code behind it. For the last 18 months my work is AI-driven: agents write, test and review
                alongside me, and AI-augmented workflows more than tripled my delivery throughput. I decide what ships.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="contact" className="section" aria-labelledby="contact-title">
        <div className="container">
          <Reveal>
            <div className="cta">
              <p className="label">06 / Contact</p>
              <h2 id="contact-title">Let&apos;s build something.</h2>
              <p className="body-lg">Happy to talk about platform engineering, React Native and engineering with AI agents.</p>
              <div className="actions center">
                <a className="btn btn-primary" href={`mailto:${profile.email}`}><Mail /> Email me</a>
                <a className="btn btn-secondary" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><LinkedIn /> LinkedIn</a>
                <a className="btn btn-secondary" href={profile.github} target="_blank" rel="noopener noreferrer"><GitHub /> GitHub</a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>

    <footer className="footer">
      <div className="container">
        <p>© {new Date().getFullYear()} {profile.name}. Built with Next.js.</p>
      </div>
    </footer>
  </>
)

export default Home
