import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogListing from "@/components/blog-listing";
import { allBlogPosts } from "@/lib/blog-data";
const PAGE_SIZE=9;
export function generateStaticParams(){return Array.from({length:Math.max(0,Math.ceil(allBlogPosts.length/PAGE_SIZE)-1)},(_,i)=>({page:String(i+2)}));}
export async function generateMetadata({params}:{params:Promise<{page:string}>}):Promise<Metadata>{const {page}=await params;const url=process.env.NEXT_PUBLIC_SITE_URL?process.env.NEXT_PUBLIC_SITE_URL+"/blog/page/"+page:undefined;return {title:"Blog – Page "+page,description:"More practical insights from Atlanta Infotech.",...(url?{alternates:{canonical:url}}:{})};}
export default async function BlogPage({params}:{params:Promise<{page:string}>}){const {page}=await params;const number=Number(page);if(!Number.isInteger(number)||number<2||number>Math.ceil(allBlogPosts.length/PAGE_SIZE))notFound();return <BlogListing posts={allBlogPosts} page={number} heading="More insights for your next digital project" description="Explore practical guidance across web, mobile, SaaS and software engineering."/>;}
