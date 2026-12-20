import Link from "next/link";
import type { BlogPost } from "@/lib/blog";
import { allBlogPosts, blogCategories, categorySlug } from "@/lib/blog-data";

const PAGE_SIZE = 9;
type Props = { posts?: BlogPost[]; page?: number; activeCategory?: string; heading?: string; description?: string };
export default function BlogListing({posts=allBlogPosts,page=1,activeCategory,heading="Insights to help plan your next project",description="In-depth articles, practical checklists and ideas for building better digital products."}:Props) {
  const pageCount=Math.max(1,Math.ceil(posts.length/PAGE_SIZE));
  const current=Math.min(Math.max(1,page),pageCount);
  const visible=posts.slice((current-1)*PAGE_SIZE,current*PAGE_SIZE);
  const pageHref=(n:number)=>activeCategory?"/blog/category/"+activeCategory+(n>1?"/page/"+n:""):(n>1?"/blog/page/"+n:"/blog");
  return <main><section className="section related-section"><div className="container">
    <div className="section-title"><span className="eyebrow">ATLANTA INFOTECH INSIGHTS</span><h1>{heading}</h1><p>{description}</p></div>
    <nav className="blog-category-nav" aria-label="Filter articles by category"><Link className={!activeCategory?"active":""} href="/blog">All articles</Link>{blogCategories.map(category=><Link key={category.slug} className={activeCategory===category.slug?"active":""} href={"/blog/category/"+category.slug}>{category.name}</Link>)}</nav>
    <p className="blog-result-count">Showing {visible.length?((current-1)*PAGE_SIZE+1):0}–{Math.min(current*PAGE_SIZE,posts.length)} of {posts.length} articles</p>
    {visible.length?<div className="article-grid">{visible.map((post,index)=><article className="article-card" key={post.slug}><Link href={"/blog/"+post.slug} className="article-card-link" aria-label={"Read "+post.title}><div className="article-art"><img src={post.image} alt={post.imageAlt} loading={index===0&&current===1?"eager":"lazy"} fetchPriority={index===0&&current===1?"high":"auto"}/></div><div className="article-body"><span className="eyebrow">{post.category}</span><h2>{post.title}</h2><p>{post.excerpt}</p><div className="article-meta"><time dateTime={post.date}>{new Date(post.date+"T12:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})}</time><span> · {post.readTime}</span></div><span className="text-link">Read article ↗</span></div></Link></article>)}</div>:<p>No articles are available in this category yet.</p>}
    {pageCount>1&&<nav className="blog-pagination" aria-label="Blog pagination">{current>1&&<Link href={pageHref(current-1)}>← Previous</Link>}<span>Page {current} of {pageCount}</span>{current<pageCount&&<Link href={pageHref(current+1)}>Next →</Link>}</nav>}
  </div></section></main>;
}
