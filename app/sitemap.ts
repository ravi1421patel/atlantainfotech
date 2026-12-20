import type {MetadataRoute} from "next";
import {services,portfolioProjects} from "@/lib/data";
import {allBlogPosts,blogCategories} from "@/lib/blog-data";
export const dynamic="force-static";
export const revalidate=false;
const siteUrl=process.env.NEXT_PUBLIC_SITE_URL||(process.env.VERCEL_URL?"https://"+process.env.VERCEL_URL:undefined);
export default function sitemap(): MetadataRoute.Sitemap {if(!siteUrl)return [];const paths=["","/about","/services","/products","/dedicated-developers","/industries","/portfolio","/blog","/careers","/contact","/privacy","/terms"];return [...paths.map(path=>({url:siteUrl+path,lastModified:new Date(),changeFrequency:"monthly" as const,priority:path===""?1:0.7})),...services.map(service=>({url:siteUrl+"/services/"+service.slug,lastModified:new Date(),changeFrequency:"monthly" as const,priority:0.65})),...portfolioProjects.map(project=>({url:siteUrl+"/portfolio/"+project.slug,lastModified:new Date(),changeFrequency:"monthly" as const,priority:0.6})),...blogCategories.map(category=>({url:siteUrl+"/blog/category/"+category.slug,lastModified:new Date(),changeFrequency:"monthly" as const,priority:0.55})),...allBlogPosts.map(post=>({url:siteUrl+"/blog/"+post.slug,lastModified:new Date(post.date),changeFrequency:"monthly" as const,priority:0.65}))];}
