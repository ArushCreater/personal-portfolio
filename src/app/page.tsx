import Link from "next/link";
import Navbar from "@/components/Navbar";
import { ContactLinks } from "@/components/Footer";
import PixelField from "@/components/PixelField";
import Scene from "@/components/Scene";
import WorkList from "@/components/WorkList";
import { EDUCATION, PROFILE, TOP_MARKS } from "@/data/portfolio";
import { getAllPosts } from "@/lib/posts";

function shortDate(iso: string): string {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" });
}

// New posts from the Obsidian vault show up within a minute or so
export const revalidate = 60;

export default async function HomePage() {
  const posts = (await getAllPosts()).slice(0, 4);

  return (
    <>
      <PixelField />
      <Navbar over="night" />
      <main className="home">
        <section
          aria-label="Introduction"
          data-scene="night"
          data-theme="dark"
          className="hero"
          style={{ "--scene-bg": "#0b0c10", "--scene-text": "#f3f1ea" } as React.CSSProperties}
        >
          <h1 lang="la">Inveniam viam</h1>
          <div className="hero-foot">
            <p><span className="onfield">
              Latin for “I’ll find a way”. I’m Arush, an AI engineer in Sydney. I build AI at a
              federal regulator, and a system that finds the fires lightning leaves behind.
            </span></p>
            <p className="hero-hint"><span className="onfield">Scroll to follow the path, or click to throw lightning.</span></p>
          </div>
        </section>

        <Scene scene="answer" label="How I think" side="right">
          <h2>The answer is useless if you don’t understand the question.</h2>
          <p>
            I got that from <em>The Hitchhiker’s Guide to the Galaxy</em> as a kid, and it’s still how I
            work. In 2023 I led AI4Oceans, a community project using AI to support ocean cleanup,
            and most of the job was working out what to ask.
          </p>
        </Scene>

        <Scene scene="bridge" label="ASIC" side="left">
          <h2>ASIC</h2>
          <p className="when">AI Developer, IT Cadet. Sydney, since March 2025</p>
          <p>
            I designed the whole backend of the AI coding platform now rolling out to more than 120
            staff at Australia’s corporate regulator, and took it through cyber security review and
            AI governance approval.
          </p>
          <p>
            I also build assistants that answer from internal data, automated the AWS cost tagging that
            saves about A$76,000 a year, and I’m rolling out post-quantum encryption. I report to the
            CTO every week.
          </p>
        </Scene>

        <Scene scene="earth" label="Lightning fires around the world" side="left" hold={2.3}>
          <h2>Lightning starts a fire. It can smoulder for hours before anyone sees it.</h2>
          <p>
            Every orange pixel is a real fire that lightning started, from public fire agency
            records in North America and Australia.
          </p>
        </Scene>

        <Scene scene="australia" id="afterstrike" label="AfterStrike" side="right" hold={3.6} readout={
          <div aria-hidden="true">
            <p className="year"><span data-fire-year>1981</span></p>
            <p><span data-fire-count>5</span> of 6,957 lightning fires</p>
          </div>
        }>
          <h2>AfterStrike</h2>
          <p>
            I trained models on all of them, plus 16 years of weather. Each morning at 9:30 the
            Firebreak console ranks where last night’s lightning probably started something.
          </p>
          <p>
            On storms it had never seen, 69 to 72% of fires fell in the top tenth of cells it
            flagged. The standard rule of thumb gets 29 to 54%.
          </p>
          <p className="links">
            <Link href="/projects/afterstrike">Case study</Link>
            <a href={PROFILE.contact.firebreak} target="_blank" rel="noreferrer">Firebreak</a>
          </p>
          <p className="fine">Records cover NSW, WA, Tasmania and Victoria. Blank areas are missing data, not missing fires.</p>
        </Scene>

        <Scene scene="card" label="Home lab" side="left">
          <h2>48 GB of model. 10 GB of card.</h2>
          <p>
            A 24B language model doesn’t fit on an RTX 3080. I got it running at home anyway, by
            squeezing the weights to 4 bits and spilling the rest into system memory.
          </p>
          <p className="links">
            <Link href="/blog/running-a-24b-llm-on-a-10gb-rtx-3080">How it went</Link>
          </p>
        </Scene>

        <Scene scene="flask" label="Bower Labs" side="right">
          <h2>Bower Labs</h2>
          <p className="when">AI Engineering Intern, through CSIRO. Since December 2026</p>
          <p>
            Bower turns video of a lab bench into research records scientists can trust. I build the
            evaluations that check whether it got them right.
          </p>
          <p className="links">
            <Link href="/blog/evaluating-ai-systems-where-false-alarms-matter">How I think about evals</Link>
          </p>
        </Scene>

        <section
          id="work"
          aria-labelledby="work-title"
          data-scene="glyph"
          data-theme="light"
          className="work-section"
          style={{ "--scene-bg": "#f4f2ec", "--scene-text": "#15161a", "--scene-accent": "#e8420f" } as React.CSSProperties}
        >
          <div className="work-stage"><div data-stage /></div>
          <div className="work-words">
            <h2 id="work-title">Things I’ve made</h2>
            <WorkList />
          </div>
        </section>

        <section
          aria-label="Writing and study"
          data-scene="dust"
          data-theme="light"
          className="notes"
          style={{ "--scene-bg": "#f4f2ec", "--scene-text": "#15161a", "--scene-accent": "#e8420f" } as React.CSSProperties}
        >
          <div>
            <h2>Writing</h2>
            <ul className="posts">
              {posts.map((post) => (
                <li key={post.slug}>
                  <Link href={`/blog/${post.slug}`}>
                    <span>{post.title}</span>
                    <time dateTime={post.date}>{shortDate(post.date)}</time>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="links"><Link href="/blog">All writing</Link></p>
          </div>
          <div className="study">
            <div>
              <h2>Study</h2>
              <p>
                {EDUCATION.degree} at UTS, finishing June 2027. My average is 86.92 and I made the
                Dean’s List in 2026. I got to ASIC through the IDeA cadetship, which takes about 25
                students a year across NSW.
              </p>
              <p>
                I also run operations for Baaz Homes, my family’s building company, across two
                houses under construction.
              </p>
            </div>
            <dl className="marks">
              {TOP_MARKS.slice(0, 6).map((m) => (
                <div key={m.subject}>
                  <dt>{m.subject}</dt>
                  <dd>{m.mark}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section
          id="contact"
          aria-label="Contact"
          data-scene="morning"
          data-theme="light"
          className="hero morning"
          style={{ "--scene-bg": "#b9d9f5", "--scene-text": "#0a1c36" } as React.CSSProperties}
        >
          <h2 className="display">Found one</h2>
          <div className="hero-foot">
            <p><span className="onfield">If you’ve got a hard problem and nobody has worked out the question yet, I’d like to hear about it.</span></p>
            <ContactLinks />
          </div>
        </section>
      </main>
    </>
  );
}
