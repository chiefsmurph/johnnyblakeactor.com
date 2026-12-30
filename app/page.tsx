"use client";
import "./styles.css";
import { TypingText } from "@/components/TypingText";
import Image from "next/image";
import { Glitch } from "@/components/Glitch";
import styles from "./App.module.css";
import SocialIcons from "./components/SocialIcons";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import ytStyles from "@/components/YouTubeEmbed.module.css";

export default function HomePage() {
  const shouldAnimate = true;

  return (
    <>
      <main className={styles.main}>
        {/* <Head>
        <link
          href="https://fonts.googleapis.com/css2?family=Orbitron:wght@500&display=swap"
          rel="stylesheet"
        />
      </Head> */}

        {/* <Glitch
          delay={0.8}
          style={{ position: "relative", zIndex: 0 }}
          className="glitch"
        >
          <div className={styles.johnnyStage}>
            <Image
              src={"/images/johnnyanimated.webp"}
              alt="Johnny Blake picture"
              width={400}
              height={534}
            />
            <Image
              src={"/images/johnnyanimated1-ezgif.com-speed.webp"}
              alt="Johnny Blake picture"
              width={400}
              height={534}
            />
            
            <Image
              src={"/images/johnnyanimated.webp"}
              alt="Johnny Blake picture"
              width={400}
              height={534}
            />
            <Image
              src={"/images/johnnyanimated1-ezgif.com-speed.webp"}
              alt="Johnny Blake picture"
              width={400}
              height={534}
            />
            
          </div>
        </Glitch> */}

        {/* Spotlight reveal (draft 12/20): visible from the first paint (no Glitch delay), a stage light
            sweeps the photo up from dim to full in ~0.8s, once per load. See App.module.css. */}
        <div className={`glitch ${styles.spotlight}`}>
          <Image
            src={"/images/johnny-blake-headshot-plaid-2026.jpg"}
            alt="Johnny Blake, Los Angeles film actor, in a plaid shirt in front of a wooden fence."
            width={1000}
            height={1400}
            priority
          />
        </div>
        <Glitch
          delay={0.4}
          className="glitch"
          style={{
            letterSpacing: "2px",
            marginTop: "1.5rem",
            fontSize: "clamp(2rem, 12vw, 2.5rem)",
          }}
        >
          Johnny Blake
        </Glitch>
        <Glitch delay={0.5} className="subheader">
          <TypingText
            text="Los Angeles | Film Actor"
            disabled={!shouldAnimate}
          />
        </Glitch>

        {/* <Glitch
          delay={1}
          className={styles.description}
          style={{
            fontSize: "0.9rem",
            fontStyle: "italic",
            fontWeight: "bold",
            textTransform: "uppercase",
            color: "gold",
          }}
          // className="subheader"
        >
          {" "}
          A <span onDoubleClick={() => setIsAdmin((cur) => !cur)}>
            new
          </span>{" "}
          kind of screen presence: subtle, magnetic, unforgettable.
        </Glitch> */}
        <Glitch delay={0.8}>
          <SocialIcons />
        </Glitch>

        <Glitch delay={3.5} className={styles.description}>
          Contact:{" "}
          <a
            href="mailto:johnny@johnnyblakeactor.com"
            className="email-link"
          >
            johnny@johnnyblakeactor.com
          </a>
        </Glitch>

        {`

Johnny Blake is a Los Angeles–based actor known for a grounded presence and quiet cinematic intensity. He brings precision and restraint to roles defined by authority, intelligence, and internal conflict. He leads the feature Bleed American as Chief Deputy Boe Dunn and appears as Stoney in Killer Revenge, with lead roles in the shorts The Magic Box and Gas. His natural stillness also serves sharp comedic timing, and he plays deadpan and offbeat characters with equal conviction.
Training: Berklee, Berg Studios.`
          .trim()
          .split("\n")
          .map((paragraph, index) => (
            <Glitch
              delay={4.4 + index * 0.1}
              className={styles.description}
              key={`paragraph-${index}`}
              // className="subheader"
            >
              {paragraph}
            </Glitch>
          ))}

        {/* <Glitch
          delay={5.5}
          className={styles["video-wrapper"]}
          breathe={false}
          style={{ float: "left" }}
        >
          <Image
            src={"/images/fit me transparent.png"}
            alt="Fit shot for JB"
            width={200}
            height={333}
          />
        </Glitch> */}
        <Glitch delay={5.0}>
          <a
            href="/Johnny-Blake-Actor-Resume-2026.pdf"
            download="/Johnny-Blake-Actor-Resume-2026.pdf"
            className="resume-button"
          >
            Download Acting Resume (PDF)
          </a>
        </Glitch>

        <Glitch delay={5.2} breathe={false} style={{ width: "100%" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "8px",
              margin: "2rem 0",
            }}
          >
            {[
              { src: "/images/cleaned1.jpg", position: "center 20%" },
              { src: "/images/gallery/7795dcfb-6606-4ae9-8165-ed0d868bdb14-bWFpbi1uLW4tMC0wLTAtMC0w.jpg", position: "75% top" },
              { src: "/images/gallery/wifeisbackstill.png", position: "58% 28%" },
              { src: "/images/gallery/b757629e-5d80-4fab-ae9c-ae02c6e27625-bWFpbi1uLW4tMC0wLTAtMC0w.jpg", position: "5% center" },
            ].map(({ src, position }, i) => (
              <div key={i} style={{ height: "280px", overflow: "hidden" }}>
                <Image
                  src={src}
                  alt={`Johnny Blake - photo ${i + 1}`}
                  width={400}
                  height={533}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: position,
                    display: "block",
                  }}
                />
              </div>
            ))}
          </div>
        </Glitch>

        <Glitch delay={6} className={styles["video-wrapper"]} breathe={false}>
          <h1>Acting Reel</h1>
          <YouTubeEmbed videoId="-RLpNa2LIcE" title="Johnny Blake Reel 2026" />
          {/* <video controls width="100%">
            <source
              src="/videos/johnny_keeys_reel_feb_2026_web.mp4"
              type="video/mp4"
            />
            Your browser does not support the video tag.
          </video> */}
        </Glitch>

        <Glitch delay={6.3} className={styles["video-wrapper"]} breathe={false}>
          <h1>Short Film: Wild Couple</h1>
          <p>Dir. Kiko Macan · with Lauren Anne Curtis (2026)</p>
          <YouTubeEmbed videoId="vfBuHkWM7eQ" title="Wild Couple | Short Film, Johnny Blake" />
        </Glitch>

        <Glitch delay={6.45} className={styles["video-wrapper"]} breathe={false}>
          <h1>Short Film: The Magic Box</h1>
          <p>Dir. Manas Nurlan · with Gerren Hall (2026)</p>
          <div className={ytStyles.videoWrapper}>
            <iframe
              src="https://player.vimeo.com/video/1178695108?dnt=1"
              title="The Magic Box (Short Film, 2026), Johnny Blake"
              data-video="The Magic Box (Short Film, 2026)"
              loading="lazy"
              allow="autoplay; fullscreen; picture-in-picture; clipboard-write"
              allowFullScreen
            />
          </div>
        </Glitch>

        <Glitch delay={6.6} className={styles.recent} breathe={false}>
          <h1>Recent Work</h1>

          <article className={styles.recentItem}>
            <h2>Palm Springs Editorial for OBJECT (Model)</h2>
            <p>
              Photographer: Michael Palombo (
              <a href="https://www.instagram.com/kuratekphoto/" target="_blank" rel="noopener noreferrer">@kuratekphoto</a>
              ) · with Miranda Jade (
              <a href="https://www.instagram.com/themirandajade/" target="_blank" rel="noopener noreferrer">@themirandajade</a>
              )
            </p>
            <div className={styles.recentGrid}>
              {[
                { n: "sofa", w: 1080, h: 1350, cls: styles.recentPortrait, alt: "Johnny Blake seated on a sofa with a book, Palm Springs editorial for OBJECT, photographed by Michael Palombo." },
                { n: "mirror", w: 1400, h: 933, cls: styles.recentLead, alt: "Johnny Blake in a Palm Springs editorial for OBJECT, a reflective moment in a mirror." },
                { n: "brutalist", w: 1400, h: 910, alt: "Johnny Blake in sunglasses with Miranda Jade, monochrome editorial portrait in brutalist light, Palm Springs." },
                { n: "wicker", w: 1400, h: 887, alt: "Johnny Blake in sunglasses on a sunlit wicker chaise with Miranda Jade, Palm Springs editorial for OBJECT." },
              ].map(({ n, w, h, cls, alt }) => (
                <Image
                  key={n}
                  className={cls}
                  src={`/images/recent/object-${n}-${w}.webp`}
                  alt={alt}
                  width={w}
                  height={h}
                  sizes="(max-width: 800px) 100vw, 380px"
                  loading="lazy"
                />
              ))}
            </div>
          </article>

          <article className={styles.recentItem}>
            <h2>Govino: &ldquo;Winter Holiday Glam&rdquo;</h2>
            <p>Holiday campaign, featured talent (burgundy tux jacket). Posted by Govino:</p>
            <p>
              <a className={styles.recentLink} href="https://www.instagram.com/govino/p/DhVsy6oDstX/" target="_blank" rel="noopener noreferrer">View the carousel on Instagram</a>
              <a className={styles.recentLink} href="https://www.instagram.com/govino/reel/Dg-phHex_-g/" target="_blank" rel="noopener noreferrer">Watch the reel on Instagram</a>
            </p>
          </article>
        </Glitch>

        {/* <Guestbook isAdmin={isAdmin} /> */}
      </main>
    </>
  );
}
