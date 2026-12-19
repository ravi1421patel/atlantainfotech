"use client";
import React from "react";

type Props={title:string;category:string;variant:number;stack:string[]};
export default function ProjectDeviceMockup({title,category,variant,stack}:Props){
 const labels=["Overview","Projects","Analytics","Settings"];
 const metrics=[["2,480","Active users"],["94.8%","Completion"],["128","New records"]];
 return <div className="device-mockup" data-variant={variant%6}>
  <div className="device-phone"><div className="device-phone-screen"><div className="device-mobile-top"><span>9:41</span><span>● ● ▰</span></div><div className="device-mobile-brand">A<span>●</span></div><div className="device-mobile-heading">{title}</div><div className="device-mobile-sub">{category} workspace</div><div className="device-mobile-action">Get started <b>→</b></div><div className="device-mobile-visual"><i/><i/><i/></div><div className="device-mobile-lines"><i/><i/><i/></div><div className="device-mobile-bottom"><i/><i/><i/><i/></div></div></div>
  <div className="device-laptop"><div className="device-laptop-screen"><div className="device-browser"><span/><span/><span/><small>{category.toLowerCase().replaceAll(" ","")}.app</small></div><div className="device-app-layout"><aside className="device-app-nav"><b>ATLANTA</b>{labels.map((label,i)=><span className={i===0?"active":""} key={label}>{label}</span>}</aside><div className="device-app-main"><div className="device-app-head"><div><small>WELCOME BACK</small><strong>{title}</strong></div><button>+ New</button></div><div className="device-app-metrics">{metrics.map((m,i)=><div key={m[1]}><small>{m[1]}</small><b>{m[(variant+i)%2]}</b><i/></div>)}</div><div className="device-app-content"><div className="device-app-chart"><b>Performance overview</b><div className="device-chart-bars">{Array.from({length:9},(_,i)=><i key={i} style={{height:(25+((i*17+variant*13)%60))+"%"}}/>)}</div></div><div className="device-app-list"><b>Recent activity</b>{Array.from({length:4},(_,i)=><i key={i}><span/ ><em/></i>)}</div></div></div></div></div><div className="device-laptop-base"/></div>
  <div className="device-tablet"><div className="device-tablet-screen"><div className="device-tablet-bar"><b>A</b><span>{category}</span><i>•••</i></div><h4>{title}</h4><p>Everything you need, in one place.</p><div className="device-tablet-stats">{metrics.slice(0,2).map(m=><div key={m[1]}><b>{m[0]}</b><small>{m[1]}</small></div>)}</div><div className="device-tablet-panel"><div/><div/><div/></div><small className="device-tablet-stack">{stack.slice(0,3).join(" · ")}</small></div></div>
 </div>;
}
