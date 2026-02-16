
import Link from "next/link";
import styles from "../page.module.css";
// reusing page module styles for consistency

const blogPosts = [
    {
        id: 1,
        title: "Understanding the Shadow Self",
        date: "February 15, 2026",
        excerpt: "Exploring the hidden parts of our psyche and how art therapy can safely bring them to light.",
        category: "Jungian Psychology",
        slug: "understanding-shadow-self"
    },
    {
        id: 2,
        title: "Art Therapy for Anxiety relief",
        date: "February 10, 2026",
        excerpt: "Simple creative exercises to help ground yourself when feelings of overwhelm take over.",
        category: "Anxiety & Stress",
        slug: "art-therapy-anxiety"
    },
    {
        id: 3,
        title: "The Human Element: Why AI Can't Replace Art Therapy",
        date: "February 9, 2026",
        excerpt: "Examining the limitations of Large Language Models in mental health and the irreplaceable value of human connection.",
        category: "Ethics & Technology",
        slug: "ai-limitations-therapy"
    },
    {
        id: 4,
        title: "The Courage to be Imperfect",
        date: "February 2, 2026",
        excerpt: "Why embracing our flaws is the key to mental well-being, inspired by Alfred Adler's teachings.",
        category: "Personal Growth",
        slug: "courage-to-be-imperfect"
    }
];

export default function Blog() {
    return (
        <div className={styles.page}>

            {/* Hero Section */}
            <section className={`${styles.hero} section`}>
                {/* Jungian Wholeness Symbol (Mandala Background) */}
                <div className="mandala-bg" style={{ width: '800px', height: '800px', opacity: 0.4 }}></div>

                <div className={styles.heroContent} style={{ position: 'relative', zIndex: 1 }}>
                    <h1 className={styles.heroTitle}>Reflections & Resources</h1>
                    <p className={styles.heroSubtitle}>
                        Insights on art therapy, mental health, and the creative journey toward wholeness.
                    </p>
                </div>
            </section>

            {/* Blog List Section */}
            <section className="section container">
                <div className={styles.cardGrid}>
                    {blogPosts.map((post) => (
                        <div key={post.id} className={`${styles.card} organic-border shadow-depth`} style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', height: '100%' }}>
                            <div style={{ marginBottom: '15px' }}>
                                <span style={{
                                    backgroundColor: 'var(--color-sage-green)',
                                    color: '#fff',
                                    padding: '4px 8px',
                                    borderRadius: '4px',
                                    fontSize: '0.8rem',
                                    fontWeight: 'bold',
                                    textTransform: 'uppercase'
                                }}>
                                    {post.category}
                                </span>
                            </div>

                            <h3 style={{ marginBottom: '10px', fontSize: '1.5rem', color: 'var(--color-slate-blue)' }}>
                                <Link href={`/blog/${post.slug}`} className="artistic-accent" style={{ fontStyle: 'normal', textDecoration: 'none' }}>
                                    {post.title}
                                </Link>
                            </h3>

                            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', marginBottom: '15px' }}>
                                {post.date}
                            </p>

                            <p style={{ marginBottom: '20px', flexGrow: 1 }}>
                                {post.excerpt}
                            </p>

                            <Link href={`/blog/${post.slug}`} style={{ color: 'var(--color-terracotta)', fontWeight: 'bold' }}>
                                Read Article &rarr;
                            </Link>
                        </div>
                    ))}
                </div>
            </section>

            {/* Newsletter / CTA Section */}
            <section className={styles.ctaSection}>
                <div className="container">
                    <h2 className={styles.ctaTitle}>Stay Connected</h2>
                    <p className={styles.ctaText}>
                        Subscribe to receive occasional updates, art therapy ideas, and studio news.
                    </p>
                    <form style={{ maxWidth: '400px', margin: '0 auto', display: 'flex', gap: '10px' }}>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            style={{
                                flex: 1,
                                padding: '12px',
                                borderRadius: '4px',
                                border: 'none',
                                outline: 'none'
                            }}
                        />
                        <button className="btn btn-primary" style={{ backgroundColor: 'var(--color-terracotta)', color: '#fff' }}>
                            Subscribe
                        </button>
                    </form>
                </div>
            </section>

        </div>
    );
}
