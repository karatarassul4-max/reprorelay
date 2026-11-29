import type {ReactNode} from 'react';
import './style.css';

const links=[['/','Workspace'],['/evaluation.html','Evaluation'],['/diagnostics.html','Diagnostics'],['/how.html','How it works']] as const;

export function Shell({page,children,compact=false,actions}:Readonly<{page:string;children:ReactNode;compact?:boolean;actions?:ReactNode}>){
 const online=typeof navigator==='undefined'||navigator.onLine;
 return <div className="app">
  <a className="skip-link" href="#content">Skip to content</a>
  <header className="topbar">
   <a className="brand" href="/" aria-label="ReproRelay workspace"><img src="/reprorelay-mark.svg" alt=""/><span><b>ReproRelay</b><small>Privacy-first regression testing</small></span></a>
   {!compact&&<nav className="nav" aria-label="Primary navigation">{links.map(([href,label])=><a key={href} className={page===label?'active':''} href={href}>{label}</a>)}</nav>}
   <div className="topbar-actions"><div className="system-status" aria-label={online?'Online':'Offline'}><i className={online?'online':'offline'}/><span>{online?'Online':'Offline'}</span></div>{actions}</div>
  </header>
  <main className="page" id="content">{children}</main>
 </div>;
}

export function PageHeader({eyebrow,title,children,actions}:Readonly<{eyebrow:string;title:string;children:ReactNode;actions?:ReactNode}>){
 return <header className="page-header"><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{children}</p></div>{actions&&<div className="header-actions">{actions}</div>}</header>;
}
export function Card({title,eyebrow,action,children,className=''}:Readonly<{title?:string;eyebrow?:string;action?:ReactNode;children:ReactNode;className?:string}>){
 return <section className={`card ${className}`}>{(title||eyebrow||action)&&<header className="card-header"><div>{eyebrow&&<p className="eyebrow">{eyebrow}</p>}{title&&<h2>{title}</h2>}</div>{action}</header>}{children}</section>;
}
export function Badge({tone='neutral',children}:Readonly<{tone?:'neutral'|'good'|'cyan'|'warn'|'bad';children:ReactNode}>){return <span className={`badge ${tone}`}>{children}</span>}
export function Metric({label,value,note,tone='neutral'}:Readonly<{label:string;value:ReactNode;note?:string;tone?:'neutral'|'good'|'warn'|'bad'}>){return <article className={`metric ${tone}`}><span>{label}</span><strong>{value}</strong>{note&&<small>{note}</small>}</article>}
export function Empty({title,children}:Readonly<{title:string;children:ReactNode}>){return <div className="empty"><i>◇</i><b>{title}</b><p>{children}</p></div>}
export function Step({state,title,children}:Readonly<{state:'done'|'active'|'idle'|'failed';title:string;children?:ReactNode}>){return <li className={`step ${state}`}><i/ ><div><b>{title}</b>{children&&<small>{children}</small>}</div></li>}
