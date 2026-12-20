import type { Metadata } from "next";
import BlogListing from "@/components/blog-listing";
import { allBlogPosts } from "@/lib/blog-data";
export const metadata:Metadata={title:"Insights & Blog",description:"Practical insights on web development, mobile apps, SaaS products, custom software, UI/UX and quality engineering.",openGraph:{title:"Insights & Blog | Atlanta Infotech",description:"Ideas and practical guidance for planning and building better digital products.",type:"website"}};
export default function Blog(){return <BlogListing posts={allBlogPosts}/>;}
