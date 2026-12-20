"use client";
import {useEffect,useState} from "react";
import {siFacebook,siLinkedin,siWhatsapp,siX} from "simple-icons";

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
      <a aria-label="Share on LinkedIn" title="LinkedIn" href={"https://www.linkedin.com/sharing/share-offsite/?url="+u} target="_blank" rel="noreferrer" style={{...iconStyle,background:"#0A66C2"}}><BrandIcon path={siLinkedin.path}/></a>
      <a aria-label="Share on Facebook" title="Facebook" href={"https://www.facebook.com/sharer/sharer.php?u="+u} target="_blank" rel="noreferrer" style={{...iconStyle,background:"#0866FF"}}><BrandIcon path={siFacebook.path}/></a>
      <a aria-label="Share on WhatsApp" title="WhatsApp" href={"https://api.whatsapp.com/send?text="+t+"%20"+u} target="_blank" rel="noreferrer" style={{...iconStyle,background:"#25D366"}}><BrandIcon path={siWhatsapp.path}/></a>
      <a aria-label="Share on X" title="X" href={"https://twitter.com/intent/tweet?text="+t+"&url="+u} target="_blank" rel="noreferrer" style={{...iconStyle,background:"#111"}}><BrandIcon path={siX.path}/></a>
      <button type="button" aria-label={copied?"Link copied":"Copy article link"} title={copied?"Link copied":"Copy link"} onClick={copy} style={{...iconStyle,background:copied?"#16845b":"#64748b"}}><svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></svg></button>
    </div>
  </div>;
}
