"use client";

import Link from "next/link";
import {useMemo,useState} from "react";
import type {BlogPost} from "@/lib/blog";

const PAGE_SIZE=9;

export default function BlogListing({posts}:{posts:BlogPost[]}){
  const [category,setCategory]=useState("All");
  const [visibleCount,setVisibleCount]=useState(PAGE_SIZE);
  const categories=useMemo(()=>["All",...Array.from(new Set(posts.map(post=>post.category))).sort()], [posts]);
  const filtered=useMemo(()=>category==="All"?posts:posts.filter(post=>post.category===category),[posts,category]);
  const visible=filtered.slice(0,visibleCount);
  function chooseCategory(value:string){setCategory(value);setVisibleCount(PAGE_SIZE);}
  return <>
    <div className="blog-filter-wrap" aria-label="Filter articles by category">
      <div className="blog-filter-heading"><strong>Explore by topic</strong><span>{filtered.length} {filtered.length===1?"article":"articles"}</span></div>
      <div className="blog-category-filters" role="group" aria-label="Article categories">
        {categories.map(item=><button type="button" key={item} id={item==="All"?"all":item.toLowerCase().replace(/[^a-z0-9]+/g,"-")} className={category===item?"blog-filter active":"blog-filter"} aria-pressed={category===item} onClick={()=>chooseCategory(item)}>{item}</button>)}
      </div>
    </div>
    {visible.length>0?<div className="article-grid">
      {visible.map((post,index)=><article className="article-card" key={post.slug}>
        <Link href={"/blog/"+post.slug} className="article-card-link" aria-label={"Read "+post.title}>
          <div className="article-art"><img src={post.image} alt={post.imageAlt} loading="lazy" decoding="async" fetchPriority={index===0?"high":"auto"}/></div>
          <div className="article-body"><span className="eyebrow">{post.category}</span><h2>{post.title}</h2><p>{post.excerpt}</p><div className="article-meta"><time dateTime={post.date}>{new Date(post.date+"T12:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})}</time><span> · {post.readTime}</span></div><span className="text-link">Read article ↗</span></div>
        </Link>
      </article>)}
    </div>:<p className="blog-empty">No articles found in this category yet.</p>}
    {visibleCount<filtered.length&&<div className="blog-load-more"><button type="button" className="button" onClick={()=>setVisibleCount(count=>count+PAGE_SIZE)}>Load more articles <span aria-hidden="true">↓</span></button><span>Showing {visible.length} of {filtered.length}</span></div>}
  </>;
}
