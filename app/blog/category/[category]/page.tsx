import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogListing from "@/components/blog-listing";
import { allBlogPosts, blogCategories } from "@/lib/blog-data";
export function generateStaticParams(){return blogCategories.map(category=>({category:category.slug}));}
export async function generateMetadata({params}:{params:Promise<{category:string}>}):Promise<Metadata>{const {category}=await params;const item=blogCategories.find(value=>value.slug===category);const url=process.env.NEXT_PUBLIC_SITE_URL?process.env.NEXT_PUBLIC_SITE_URL+"/blog/category/"+category:undefined;return item?{title:item.name+" Articles",description:"Practical "+item.name.toLowerCase()+" insights and guidance from Atlanta Infotech.",...(url?{alternates:{canonical:url}}:{})}:{};}
export default async function BlogCategory({params}:{params:Promise<{category:string}>}){const {category}=await params;const item=blogCategories.find(value=>value.slug===category);if(!item)notFound();const posts=allBlogPosts.filter(post=>post.category===item.name);return <BlogListing posts={posts} activeCategory={category} heading={item.name+" Insights"} description={"Articles, practical advice and ideas about "+item.name.toLowerCase()+" from Atlanta Infotech."}/>;}
