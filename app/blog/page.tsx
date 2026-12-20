import type {Metadata} from "next";
import {blogPosts} from "@/lib/blog";
import BlogListing from "@/components/blog-listing";

export const metadata:Metadata={title:"Technology Insights & Blog | Atlanta Infotech",description:"Explore practical insights on artificial intelligence, web and mobile development, SaaS, cloud, cybersecurity, data analytics and software engineering.",openGraph:{title:"Technology Insights & Blog | Atlanta Infotech",description:"Practical ideas for building secure, scalable and useful digital products.",type:"website"}};

export default function Blog(){
  return <main className="blog-listing-page">
    <section className="blog-listing-hero">
      <div className="container">
        <div className="section-title">
          <span className="eyebrow">ATLANTA INFOTECH INSIGHTS</span>
          <h1>Technology insights for what comes next</h1>
          <p>Explore practical guides, emerging technology and product development ideas from our team.</p>
        </div>
      </div>
    </section>
    <section className="section related-section">
      <div className="container"><BlogListing posts={blogPosts}/></div>
    </section>
  </main>;
}
