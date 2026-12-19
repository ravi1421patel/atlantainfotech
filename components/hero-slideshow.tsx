"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { localImage } from "@/lib/assets";

const slides = [
  { eyebrow:"CUSTOM SOFTWARE DEVELOPMENT", title:"Software shaped around the way your business works.", description:"Turn complex workflows and business ideas into practical, maintainable software built around real needs.", image:"/images/services/custom-software.svg", alt:"Custom software interface illustration" },
  { eyebrow:"WEB & ANDROID APPLICATIONS", title:"Digital experiences people enjoy using.", description:"Build responsive websites and Android applications with thoughtful user experiences and dependable engineering.", image:"/images/services/android-development.svg", alt:"Mobile application illustration" },
  { eyebrow:"DIGITAL TRANSFORMATION & IT SOLUTIONS", title:"Move forward with a clear technology plan.", description:"Connect your people, processes and platforms with practical digital solutions that can evolve with your goals.", image:"/images/services/cloud-deployment.svg", alt:"Cloud and digital transformation illustration" },
];

export default function HeroSlideshow() {
  const [active,setActive] = useState(0);
  const [paused,setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((current)=>(current+1)%slides.length),7000);
    return () => window.clearInterval(timer);
  },[paused,active]);
  const previous = () => setActive((current)=>(current-1+slides.length)%slides.length);
  const next = () => setActive((current)=>(current+1)%slides.length);
  const slide = slides[active];
  return (
    <section className="hero-carousel" aria-label="Atlanta Infotech featured services" aria-roledescription="carousel"
      onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)} onFocus={()=>setPaused(true)}
      onBlur={(event)=>{if(!event.currentTarget.contains(event.relatedTarget as Node | null))setPaused(false);}}>
      <img key={slide.image} className="hero-carousel-image" src={localImage(slide.image)} alt={slide.alt} fetchPriority="high"/>
      <div className="hero-carousel-overlay" aria-hidden="true"/>
      <div className="container hero-carousel-content" aria-live="off">
        <div className="hero-carousel-copy" key={active}>
          <span className="eyebrow eyebrow-light">{slide.eyebrow}</span>
          <h1>{slide.title}</h1><p>{slide.description}</p>
          <div className="hero-actions">
            <Link className="button" href="/contact">Get a Quote <span aria-hidden="true">↗</span></Link>
            <Link className="hero-secondary-link" href="/services">Explore Services <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </div>
      <div className="hero-carousel-controls">
        <button type="button" className="hero-arrow" onClick={previous} aria-label="Previous slide">‹</button>
        <div className="hero-indicators" aria-label="Choose a slide">
          {slides.map((item,index)=><button key={item.eyebrow} type="button" className={index===active?"hero-indicator active":"hero-indicator"} onClick={()=>setActive(index)} aria-label={"Show slide "+(index+1)+": "+item.eyebrow} aria-current={index===active?"true":undefined}/>)}
        </div>
        <button type="button" className="hero-arrow" onClick={next} aria-label="Next slide">›</button>
        <button type="button" className="hero-pause" onClick={()=>setPaused(value=>!value)} aria-label={paused?"Resume automatic slides":"Pause automatic slides"}>{paused?"Play":"Pause"}</button>
      </div>
    </section>
  );
}
