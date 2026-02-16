import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>

      {/* Hero Section */}
      {/* Hero Section */}
      <section className={`${styles.hero} section`}>
        {/* Jungian Wholeness Symbol (Mandala Background) */}
        <div className="mandala-bg" style={{ width: '800px', height: '800px', opacity: 0.6 }}></div>

        <div className={styles.heroContent} style={{ position: 'relative', zIndex: 1 }}>
          <h1 className={styles.heroTitle}>Healing Beyond Words</h1>
          <p className={styles.heroSubtitle}>
            Find the source of your struggles and construct a pathway to lasting change with a blend of talk therapy and creative expression.
          </p>
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
            <Link href="/contact" className="btn btn-primary">
              Schedule Free Consultation
            </Link>
            <Link href="/approach" className="btn btn-secondary">
              Learn The Approach
            </Link>
          </div>
          <p style={{ marginTop: '20px', fontSize: '0.9rem', opacity: 0.8 }}>
            Online-only for residents of Maryland and South Carolina.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className={`section container`}>
        <div className={styles.aboutSection}>
          <div className={styles.aboutImage}>
            <div className="organic-border shadow-depth" style={{ overflow: 'hidden' }}>
              <Image
                src="/Cropped internet size.avif"
                alt="Lisa Fracica"
                width={600}
                height={600}
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
          </div>
          <div className={styles.aboutText}>
            <h2 className={styles.sectionTitle} style={{ textAlign: 'left' }}>Meet Lisa Fracica</h2>
            <p style={{ marginBottom: '20px' }}>
              MA, MFA, MS, LCPC, LPC, LCPAT, ATR-BC
            </p>
            <p style={{ marginBottom: '20px' }}>
              Combining the structure of traditional psychotherapy with the intuitive power of art therapy. As an award-winning artist and PhD candidate, I help you bridge the gap between where you are and where you want to be.
            </p>
            <Link href="/about" className="btn btn-secondary">
              Read My Story
            </Link>
          </div>
        </div>
      </section>

      {/* The Approach Section */}
      <section className={`section ${styles.featureSection}`}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <h2 className={styles.sectionTitle} style={{ textAlign: 'center', width: '100%' }}>The Approach: Mind-Body Connection</h2>
          <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <p style={{ fontSize: '1.2rem', marginBottom: '30px', color: 'var(--color-slate-blue)', textAlign: 'center' }}>
              "We don't just treat symptoms; we explore the origins of behavior patterns that were once survival tools but now hold you back."
            </p>
            <p style={{ marginBottom: '30px', textAlign: 'center' }}>
              Integrating Jungian psychology with modern Mind-Body Medicine to facilitate deep, lasting healing.
            </p>
            <Link href="/approach" className="btn btn-primary">
              Discover The Method
            </Link>
          </div>
        </div>
      </section>

      {/* Art Therapy & MARI Section */}
      <section className="section container">
        <h2 className={styles.sectionTitle}>Art Therapy & MARI</h2>
        <div className={styles.cardGrid}>
          <div className={`${styles.card} organic-border shadow-depth`}>
            <div className={styles.serviceIcon}>🎨</div>
            <h3>Visual Expression</h3>
            <p style={{ margin: '15px 0' }}>No art experience required. Use creative expression to access emotions that words cannot reach.</p>
            <Link href="/art-therapy" style={{ color: 'var(--color-terracotta)', fontWeight: 'bold' }}>Learn More &rarr;</Link>
          </div>
          <div className={`${styles.card} organic-border shadow-depth`}>
            <div className={styles.serviceIcon}>⭕</div>
            <h3>MARI Assessment</h3>
            <p style={{ margin: '15px 0' }}>Mandala Assessment Research Instrument. A powerful symbol-based tool for accessing the unconscious.</p>
            <Link href="/art-therapy" style={{ color: 'var(--color-terracotta)', fontWeight: 'bold' }}>Explore MARI &rarr;</Link>
          </div>
          <div className={`${styles.card} organic-border shadow-depth`}>
            <div className={styles.serviceIcon}>🧠</div>
            <h3>Neuroplasticity</h3>
            <p style={{ margin: '15px 0' }}>Rewire neural pathways through creative engagement and mindful integration.</p>
            <Link href="/approach" style={{ color: 'var(--color-terracotta)', fontWeight: 'bold' }}>How It Works &rarr;</Link>
          </div>
        </div>
      </section>

      {/* Specialties Highlight */}
      <section className={`section ${styles.featureSection}`}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Specialties</h2>
          <div className={styles.cardGrid}>
            <div className={styles.card} style={{ borderTop: '4px solid var(--color-sage-green)' }}>
              <h3>Anxiety</h3>
              <p>Understanding the root of worry and finding calm.</p>
            </div>
            <div className={styles.card} style={{ borderTop: '4px solid var(--color-terracotta)' }}>
              <h3>Trauma / PTSD</h3>
              <p>Safe processing of past experiences to reclaim the present.</p>
            </div>
            <div className={styles.card} style={{ borderTop: '4px solid var(--color-slate-blue)' }}>
              <h3>Relationship Issues</h3>
              <p>Navigating connection, boundaries, and communication.</p>
            </div>
          </div>
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <Link href="/specialties" className="btn btn-secondary">View All Specialties</Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <div className="container">
          <h2 className={styles.ctaTitle}>Ready to begin your journey?</h2>
          <p className={styles.ctaText}>
            Schedule a free 15-minute consultation to see if we are a good fit. I offer online sessions for clients in Maryland and South Carolina.
          </p>
          <Link href="/contact" className="btn btn-primary" style={{ backgroundColor: '#fff', color: 'var(--color-slate-blue)' }}>
            Schedule Consultation
          </Link>
        </div>
      </section>

    </div>
  );
}
