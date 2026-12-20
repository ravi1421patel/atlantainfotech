"use client";
import {useEffect,useState} from "react";
const brandPaths = {
  linkedin: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM7.119 20.452H3.554V9h3.565v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z",
  facebook: "M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.49 0-1.956.93-1.956 1.884v2.267h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073Z",
  whatsapp: "M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.15 1.6 5.96L.05 24l6.27-1.64a11.9 11.9 0 0 0 5.75 1.47h.01c6.58 0 11.93-5.35 11.93-11.93 0-3.19-1.24-6.19-3.49-8.42ZM12.08 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.97.99-3.63-.23-.37a9.86 9.86 0 0 1-1.52-5.25c0-5.46 4.44-9.9 9.9-9.9a9.82 9.82 0 0 1 7 2.9 9.82 9.82 0 0 1 2.9 7c0 5.46-4.45 9.87-9.91 9.87Zm5.43-7.4c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.38-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.3 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z",
  x: "M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.4L5.57 22H2.44l7.25-8.29L1.8 2h6.4l4.43 6.76L18.9 2Zm-1.1 18h1.73L7.28 3.9H5.42L17.8 20Z"
};

function BrandIcon({path}:{path:string}) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="currentColor"><path d={path}/></svg>;
}

export default function ShareArticle({title}:{title:string}) {
  const [copied,setCopied]=useState(false);
  const [url,setUrl]=useState("");
  useEffect(()=>{setUrl(window.location.href);},[]);
  const u=encodeURIComponent(url);
  const t=encodeURIComponent(title);
  const copy=async()=>{
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(()=>setCopied(false),1800);
    } catch {
      setCopied(false);
    }
  };
  const iconStyle={display:"inline-flex",alignItems:"center",justifyContent:"center",width:42,height:42,padding:0,border:0,borderRadius:10,color:"#fff",cursor:"pointer",textDecoration:"none"} as const;
  return <div className="article-share">
    <strong>Share this article</strong>
    <div className="share-links" aria-label="Share article">
      <a aria-label="Share on LinkedIn" title="LinkedIn" href={"https://www.linkedin.com/sharing/share-offsite/?url="+u} target="_blank" rel="noreferrer" style={{...iconStyle,background:"#0A66C2"}}><BrandIcon path={brandPaths.linkedin}/></a>
      <a aria-label="Share on Facebook" title="Facebook" href={"https://www.facebook.com/sharer/sharer.php?u="+u} target="_blank" rel="noreferrer" style={{...iconStyle,background:"#0866FF"}}><BrandIcon path={brandPaths.facebook}/></a>
      <a aria-label="Share on WhatsApp" title="WhatsApp" href={"https://api.whatsapp.com/send?text="+t+"%20"+u} target="_blank" rel="noreferrer" style={{...iconStyle,background:"#25D366"}}><BrandIcon path={brandPaths.whatsapp}/></a>
      <a aria-label="Share on X" title="X" href={"https://twitter.com/intent/tweet?text="+t+"&url="+u} target="_blank" rel="noreferrer" style={{...iconStyle,background:"#111"}}><BrandIcon path={brandPaths.x}/></a>
      <button type="button" aria-label={copied?"Link copied":"Copy article link"} title={copied?"Link copied":"Copy link"} onClick={copy} style={{...iconStyle,background:copied?"#16845b":"#64748b"}}><svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></svg></button>
    </div>
  </div>;
}
