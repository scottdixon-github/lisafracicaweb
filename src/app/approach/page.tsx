import Link from "next/link";
import styles from "../page.module.css";

export default function Approach() {
    return (
        <div className={styles.page}>
            <section className={`${styles.hero} section`}>
                <h1 className={styles.heroTitle}>The Approach: Mind-Body Connection</h1>
            </section>

            <section className={`${styles.ctaSection} section`}>
                <h2 className={styles.sectionTitle} style={{ color: '#fff' }}>Healing the Root</h2>
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <p className="lead" style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '20px', textAlign: 'center', fontStyle: 'italic', margin: '0 auto 20px' }}>
                        "We don't just treat symptoms; we explore the origins of behavior patterns that were once survival tools but now hold you back."
                    </p>
                    <p style={{ margin: '0 auto', color: 'rgba(255, 255, 255, 0.9)' }}>
                        When we suffer, we often look for immediate relief from the pain. However, true healing requires digging deeper—uncovering the roots of our distress. My approach combines the analytical depth of traditional psychotherapy with the restorative practices of Mind-Body Medicine.
                    </p>
                </div>
            </section>


            <section className="section container" style={{ backgroundColor: '#fff', textAlign: 'center' }}>
                <h2 className={styles.sectionTitle}>Evidence-Based & Intuitive</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
                    <div className={styles.card} style={{ textAlign: 'center' }}>
                        <h3 className="artistic-accent" style={{ marginBottom: '15px' }}>Jungian Psychology</h3>
                        <p>
                            We explore symbols, dreams, and archetypes to access the unconscious mind. This helps integrate disparate parts of the self, leading to greater wholeness.
                        </p>
                    </div>
                    <div className={styles.card} style={{ textAlign: 'center' }}>
                        <h3 className="artistic-accent" style={{ marginBottom: '15px' }}>Mind-Body Medicine</h3>
                        <p>
                            Incorporating my MS from Saybrook University, I utilize techniques that address the physiological aspects of emotional pain. This includes mindfulness, breathwork, and somatic awareness.
                        </p>
                    </div>
                </div>
            </section>

            {/* New Foundations Section based on User Request */}
            <section className={`section ${styles.featureSection}`}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <h2 className={styles.sectionTitle}>Foundations of the Work</h2>
                    <p style={{ textAlign: 'center', marginBottom: '40px', maxWidth: '800px', margin: '0 auto 40px' }}>
                        My practice is deeply informed by the insights of Alfred Adler and Carl Jung, whose concepts provide a framework for artistically creating our lives.
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '60px', maxWidth: '800px', margin: '0 auto' }}>


                        {/* Adler Section - Centered Card */}
                        <div className={styles.card} style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
                            <h3 className="artistic-accent" style={{ fontSize: '1.8rem', marginBottom: '20px' }}>Alfred Adler: The Creative Self</h3>
                            <blockquote style={{ borderTop: '4px solid var(--color-terracotta)', paddingTop: '20px', fontStyle: 'italic', marginBottom: '20px', color: 'var(--color-text-secondary)', width: 'fit-content', margin: '0 auto 20px' }}>
                                "The individual is thus both the picture and the artist." — Alfred Adler
                            </blockquote>
                            <p style={{ textAlign: 'center' }}>
                                Adler believed that our inherent makeup is artistic. We don't just react to life; we assign meaning to our experiences. This creative power allows us to move from a feeling of "minus" (inferiority) to a "plus" (mastery).
                            </p>
                            <p style={{ textAlign: 'center' }}>
                                In our work together, we embrace "the courage to be imperfect." We understand that mistakes are not failures but essential steps in the creative process of living. We move away from vertical striving (trying to be better than others) toward horizontal striving—connecting with others through social interest and empathy.
                            </p>
                        </div>



                        {/* Jung Section - Centered Card */}
                        <div className={styles.card} style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
                            <h3 className="artistic-accent" style={{ fontSize: '1.8rem', marginBottom: '20px' }}>Carl Jung: The Shadow & The Unconscious</h3>
                            <blockquote style={{ borderTop: '4px solid var(--color-sage-green)', paddingTop: '20px', fontStyle: 'italic', marginBottom: '20px', color: 'var(--color-text-secondary)', width: 'fit-content', margin: '0 auto 20px', textAlign: 'center' }}>
                                "Your vision will become clear only when you can look into your own heart. Who looks outside, dreams; who looks inside, awakes." — Carl Jung
                            </blockquote>
                            <p style={{ textAlign: 'center', margin: '0 auto 20px' }}>
                                Jung's concept of the "Shadow" refers to the parts of ourselves we have hidden or denied. Art therapy provides a safe way to explore these hidden aspects. By integrating the Shadow, we become more whole.
                            </p>
                            <p style={{ textAlign: 'center', margin: '0 auto' }}>
                                We may use techniques like <strong>Active Imagination</strong> or <strong>drawing with the non-dominant hand</strong> to bypass the conscious mind (ego) and access the wisdom of the unconscious. This process of "Individuation" allows you to break away from old patterns and discover your unique path.
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            <div style={{ textAlign: 'center', margin: '40px 0' }}>
                <Link href="/art-therapy" className="btn btn-secondary">Learn How Art Fits In</Link>
            </div>
        </div>
    );
}
