import { BLOG_POSTS } from '../data/shanixData';
import CtaBanner from '../components/CtaBanner';

export default function BlogPage() {
  return (
    <main>
      <section className="mx-auto max-w-(--container-page) px-5 pt-10 pb-16 md:px-10 xl:px-20">
        <div className="max-w-[46rem]" data-reveal>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary-darker">Blog &amp; Case Studies</p>
          <h1 className="display mb-0 text-[clamp(2.5rem,1rem+4vw,4.25rem)] leading-[1.06]">
            Case Studies &amp; Insights. Real Work. Real Results.
          </h1>
          <p className="mt-5 mb-0 text-base leading-[1.8] text-subtle">
            Practical insights on digital marketing, SEO, creative systems, and software execution from the Shanix team.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <article key={post.title} className="flex flex-col rounded-3xl bg-white p-8" data-reveal>
              <div className="flex items-center justify-between">
                <span className={`size-3.5 rounded-full ${post.dot}`} />
                <span className="text-sm text-subtle">{post.tag}</span>
              </div>
              <h2 className="heading mt-4 text-[1.5rem]">{post.title}</h2>
              <p className="mt-4 mb-0 text-sm leading-[1.7] text-subtle">{post.excerpt}</p>
            </article>
          ))}
        </div>
      </section>
      <CtaBanner />
    </main>
  );
}
