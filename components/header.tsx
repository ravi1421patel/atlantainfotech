"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Brand from "@/components/brand";
const links=[["About Us","/about"],["Services","/services"],["Products","/products"],["Dedicated Developers","/dedicated-developers"],["Industries","/industries"],["Portfolio","/portfolio"],["Blog","/blog"],["Careers","/careers"]];
export default function Header(){
const [open,setOpen]=useState(false);const pathname=usePathname();
return <header className="site-header"><div className="container nav-wrap"><Brand/>
<button className="menu-toggle" onClick={()=>setOpen(value=>!value)} aria-label={open?"Close menu":"Open menu"} aria-expanded={open} aria-controls="primary-navigation">{open?"✕":"☰"}</button>
<nav id="primary-navigation" className={open?"main-nav open":"main-nav"} aria-label="Main navigation">
{links.map(([name,href])=>{const active=pathname===href||pathname.startsWith(href+"/");return <Link key={href} href={href} className={active?"nav-link active":"nav-link"} aria-current={active?"page":undefined} onClick={()=>setOpen(false)}>{name}</Link>;})}
<Link className="button nav-cta" href="/contact" onClick={()=>setOpen(false)}>Get a Quote ↗</Link>
</nav></div></header>;
}
