import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import {blogPosts,getBlogPost} from "@/lib/blog";
import {servicePromotions} from "@/lib/blog-marketing";
import ShareArticle from "@/components/share-article";

const siteUrl=process.env.NEXT_PUBLIC_SITE_URL;
export function generateStaticParams(){return blogPosts.map(post=>({slug:post.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const post=getBlogPost(slug);if(!post)return {};const url=siteUrl?siteUrl+"/blog/"+post.slug:undefined;return {title:post.title,description:post.excerpt,keywords:post.keywords,...(url?{alternates:{canonical:url}}:{}),openGraph:{type:"article",...(url?{url}:{}),title:post.title,description:post.excerpt,images:[{url:post.image,alt:post.imageAlt}],publishedTime:post.date,authors:["Atlanta Infotech"]},twitter:{card:"summary_large_image",title:post.title,description:post.excerpt,images:[post.image]}};}

export default async function BlogArticle({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;
  const post=getBlogPost(slug);
  if(!post)notFound();
  const promotion=servicePromotions[post.slug];
  const url=siteUrl?siteUrl+"/blog/"+post.slug:undefined;
  const homeUrl=siteUrl||"/";
  const blogUrl=siteUrl?siteUrl+"/blog":"/blog";
  const structuredData={"@context":"https://schema.org","@graph":[
    {"@type":"BlogPosting",headline:post.title,description:post.excerpt,image:post.image,datePublished:post.date,articleSection:post.category,keywords:post.keywords.join(", "),author:{"@type":"Organization",name:"Atlanta Infotech"},publisher:{"@type":"Organization",name:"Atlanta Infotech"},...(url?{mainEntityOfPage:url}:{})},
    {"@type":"BreadcrumbList","itemListElement":[
      {"@type":"ListItem",position:1,name:"Home",item:homeUrl},
      {"@type":"ListItem",position:2,name:"Blog",item:blogUrl},
      {"@type":"ListItem",position:3,name:post.category,item:blogUrl+"#"+encodeURIComponent(post.category.toLowerCase().replace(/[^a-z0-9]+/g,"-"))},
      {"@type":"ListItem",position:4,name:post.title,...(url?{item:url}:{})}
    ]}
  ]};
  const related=blogPosts.filter(item=>item.slug!==post.slug&&item.category===post.category).concat(blogPosts.filter(item=>item.slug!==post.slug&&item.category!==post.category)).slice(0,3);
  return <main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData)}}/>
    <nav className="article-breadcrumb container" aria-label="Breadcrumb">
      <ol><li><Link href="/">Home</Link></li><li aria-hidden="true">/</li><li><Link href="/blog">Blog</Link></li><li aria-hidden="true">/</li><li><span className="breadcrumb-category">{post.category}</span></li><li aria-hidden="true">/</li><li aria-current="page"><span>{post.title}</span></li></ol>
    </nav>
    <section className="page-hero article-hero"><div className="page-hero-visual"><img src={post.image} alt={post.imageAlt}/></div><div className="container">
      <Link href="/blog" className="article-category-pill">{post.category}</Link>
      <h1>{post.title}</h1><p>{post.excerpt}</p>
      <div className="article-hero-meta"><time dateTime={post.date}>{new Date(post.date+"T12:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"long",year:"numeric"})}</time><span> · {post.readTime}</span><span> · {post.category}</span></div>
    </div></section>
    <section className="section"><div className="container article-reading">
      <div className="article-category-line"><span>Category</span><Link href={"/blog#"+post.category.toLowerCase().replace(/[^a-z0-9]+/g,"-")}>{post.category}</Link></div>
      <p className="article-intro">{post.intro}</p>
      {post.sections.map(section=><section className="article-section" key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map(paragraph=><p key={paragraph}>{paragraph}</p>)}{section.bullets&&<ul>{section.bullets.map(item=><li key={item}>{item}</li>)}</ul>}</section>)}
      <div className="article-takeaway"><h2>Key takeaway</h2><p>{post.takeaway}</p></div>
      {promotion&&<div className="article-service-promo"><span className="eyebrow">HOW ATLANTA INFOTECH CAN HELP</span><h2>{promotion.label}</h2><p>{promotion.summary}</p><Link className="button button-primary" href={promotion.link}>{promotion.cta} ↗</Link></div>}
      <ShareArticle title={post.title}/>
      <div className="article-cta"><h2>Have a project in mind?</h2><p>Talk with Atlanta Infotech about your website, mobile app, SaaS product or custom software requirements.</p><Link href="/contact" className="button button-primary">Discuss your project ↗</Link></div>
    </div></section>
    <section className="section related-section"><div className="container"><div className="section-title"><span className="eyebrow">KEEP READING</span><h2>More in {post.category}</h2></div><div className="article-grid">{related.map(item=><article className="article-card" key={item.slug}><Link href={"/blog/"+item.slug}><div className="article-art"><img src={item.image} alt={item.imageAlt} loading="lazy"/></div><div className="article-body"><span className="eyebrow">{item.category}</span><h2>{item.title}</h2><p>{item.excerpt}</p><span className="text-link">Read article ↗</span></div></Link></article>)}</div></div></section>
  </main>;
}
