import type{ReactNode}from'react';
import'./style.css';

const links=[['/','Workspace'],['/evaluation.html','Evaluation'],['/diagnostics.html','Diagnostics'],['/how.html','How it works']] as const;
export function Shell({page,children}:Readonly<{page:string;children:ReactNode}>){
 const online=typeof navigator==='undefined'||navigator.onLine;
 return <><a className="skip-link" href="#content">Skip to content</a><header className="appbar"><a className="brand" href="/" aria-label="ReproRelay home"><img src="/reprorelay-mark.svg" alt=""/><span><b>ReproRelay</b><small>Share the failure. Not the data.</small></span></a><nav className="nav" aria-label="Primary navigation">{links.map(([href,label])=><a key={href} className={page===label?'active':''} href={href}>{label}</a>)}</nav><div className="statusbar"><span className="dot"/>{online?'Online':'Offline'} · Nano: browser</div></header><main className="shell" id="content">{children}</main></>;
}
export function PageIntro({eyebrow,title,children,actions}:Readonly<{eyebrow:string;title:string;children:ReactNode;actions?:ReactNode}>){return <header className="intro"><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{children}</p></div>{actions&&<div className="intro-side">{actions}</div>}</header>}
export function Badge({tone='neutral',children}:Readonly<{tone?:'neutral'|'good'|'cyan'|'warn'|'bad';children:ReactNode}>){return <span className={`badge ${tone}`}>{children}</span>}
export function Metric({label,value,note}:Readonly<{label:string;value:ReactNode;note?:string}>){return <div className="metric"><span>{label}</span><strong>{value}</strong>{note&&<small>{note}</small>}</div>}
