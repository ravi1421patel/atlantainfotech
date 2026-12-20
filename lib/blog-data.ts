import { blogPosts } from "@/lib/blog";
import { extraBlogPosts } from "@/lib/blog-extra";
export const allBlogPosts=[...blogPosts,...extraBlogPosts];
export const categorySlug=(name:string)=>name.toLowerCase().replace(/&/g,"and").replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"");
export const blogCategories=Array.from(new Map(allBlogPosts.map(post=>[post.category,{name:post.category,slug:categorySlug(post.category)}])).values()).sort((a,b)=>a.name.localeCompare(b.name));
