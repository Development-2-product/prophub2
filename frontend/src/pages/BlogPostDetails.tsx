import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, Clock, User } from 'lucide-react';
import { blogPosts } from '@/data/blog';

export default function BlogPostDetails() {
  const { id } = useParams();
  const post = blogPosts.find((item) => item.id === Number(id));

  if (!post) return <MissingArticle />;

  const related = blogPosts.filter((item) => item.id !== post.id && item.category === post.category).slice(0, 2);
  const fallback = blogPosts.filter((item) => item.id !== post.id).slice(0, 2);

  return (
    <main className="bg-white pb-24">
      <header className="bg-navy-950 px-5 pb-16 pt-32 text-white lg:px-8">
        <div className="mx-auto max-w-4xl">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-navy-200 hover:text-gold-300"><ArrowLeft size={17} />All insights</Link>
          <p className="mt-10 text-sm font-semibold text-gold-400">{post.category}</p>
          <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-5xl">{post.title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-navy-200">{post.excerpt}</p>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-navy-300">
            <span className="flex items-center gap-2"><User size={16} />{post.author}</span>
            <span className="flex items-center gap-2"><Calendar size={16} />{post.date}</span>
            <span className="flex items-center gap-2"><Clock size={16} />{post.readTime}</span>
          </div>
        </div>
      </header>

      <div className="mx-auto -mt-8 max-w-6xl px-5 lg:px-8"><img src={post.image.replace('h=650&w=940', 'h=900&w=1600')} alt={post.title} className="aspect-[16/8] w-full rounded-lg object-cover shadow-premium-lg" /></div>

      <article className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-[1fr_280px] lg:px-8">
        <div className="max-w-3xl">
          {post.sections.map((section) => <section key={section.heading} className="mb-12"><h2 className="text-2xl font-bold text-navy-800 sm:text-3xl">{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph} className="mt-5 text-base leading-8 text-navy-600">{paragraph}</p>)}</section>)}
          <div className="border-l-4 border-gold-500 bg-navy-50 p-6"><p className="font-heading text-lg font-bold text-navy-800">A practical next step</p><p className="mt-2 leading-7 text-navy-600">Review these principles against your own objectives, cash-flow needs, and risk capacity. Property decisions should be supported by asset-specific financial, legal, and technical due diligence.</p></div>
        </div>
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-lg border border-navy-100 bg-white p-6 shadow-premium"><h2 className="text-lg font-bold text-navy-800">Key takeaways</h2><ul className="mt-5 space-y-4">{post.takeaways.map((item) => <li key={item} className="flex gap-3 text-sm leading-6 text-navy-600"><CheckCircle2 className="mt-0.5 shrink-0 text-gold-600" size={18} />{item}</li>)}</ul></div>
        </aside>
      </article>

      <section className="bg-navy-50 px-5 py-16 lg:px-8"><div className="mx-auto max-w-6xl"><h2 className="text-3xl font-bold text-navy-800">Continue reading</h2><div className="mt-8 grid gap-6 md:grid-cols-2">{(related.length ? related : fallback).map((item) => <Link key={item.id} to={`/blog/${item.id}`} className="group grid grid-cols-[120px_1fr] overflow-hidden rounded-lg border border-navy-100 bg-white shadow-premium"><img src={item.image} alt="" className="h-full w-full object-cover" /><div className="p-5"><p className="text-xs font-semibold text-gold-600">{item.category}</p><h3 className="mt-2 font-bold text-navy-800 group-hover:text-gold-600">{item.title}</h3><span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-navy-500">Read article <ArrowRight size={13} /></span></div></Link>)}</div></div></section>
    </main>
  );
}

function MissingArticle() {
  return <main className="min-h-screen bg-navy-50 px-5 pb-24 pt-40 text-center"><h1 className="text-3xl font-bold text-navy-800">Article not found</h1><p className="mt-3 text-navy-500">The requested article is unavailable.</p><Link to="/blog" className="mt-7 inline-flex items-center gap-2 rounded-lg bg-navy-800 px-6 py-3 font-semibold text-white"><ArrowLeft size={17} />Back to insights</Link></main>;
}
