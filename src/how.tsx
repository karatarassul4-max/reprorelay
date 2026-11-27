import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {Badge,Card,PageHeader,Shell} from './ui';

const stages=[
 ['Device','Private input','Production-shaped CSV stays inside the browser.'],
 ['Device','Gemini Nano','Categorical structure is analyzed with ONLY_ON_DEVICE.'],
 ['Consent','Approved payload','You inspect the exact public-safe abstraction.'],
 ['Cloud','Cloud Gemini','Firebase AI Logic proposes bounded mutation operations.'],
 ['Device','Verification','Real buggy and patched packages execute A/B/C/D.'],
 ['Export','Capsule','Only a verified synthetic fixture becomes portable evidence.']
];
function How(){return <Shell page="How it works">
 <PageHeader eyebrow="Architecture" title="A relay for behavior, not data.">ReproRelay separates private analysis, explicit consent, cloud planning, and deterministic proof. AI helps search; it never decides what counts as reproduced.</PageHeader>
 <Card title="The privacy-preserving pipeline" eyebrow="Device and cloud boundaries" action={<Badge tone="cyan">Firebase AI Logic</Badge>}><div className="architecture">{stages.map(([zone,title,text],i)=><article className={i<2||i===4?'boundary':''} key={title}><small>{zone}</small><b>{title}</b><p className="helper">{text}</p></article>)}</div><div className="approval" style={{marginTop:14}}><b>The cloud boundary is explicit.</b><p>Raw rows, filenames, stack traces, and unrestricted local-model output are excluded. Editing input revokes approval.</p></div></Card>
 <div className="story-grid"><Card title="Why ordinary redaction is not enough" eyebrow="The problem" className="prose"><p>Replacing values can erase the formula prefix, quote boundary, delimiter shape, or multiline structure that triggers a parser regression. A safe fixture must preserve behavior, not identity.</p></Card><Card title="What another engineer receives" eyebrow="The outcome" className="prose"><p>A Reproduction Capsule contains synthetic data, exact dependency versions, an executable assertion, and sanitized verification evidence. It does not claim identical root cause.</p></Card></div>
 <Card title="Measured, not marketed" eyebrow="Current evidence" action={<Badge tone="warn">pure Hybrid 4/8</Badge>}><div className="result-banner"><div><b>Deterministic and Cloud-only paths remain more reliable.</b><p className="helper">Post-optimization: Generic deterministic 8/8, Cloud-only 8/8, Pure Hybrid 4/8, Hybrid plus separately labeled fallback 8/8. False positives: 0.</p></div><a className="button secondary" href="/evaluation.html">Open evaluation</a></div></Card>
 <div className="result-banner"><div><b>Ready to see the verified workflow?</b><p className="helper">Use the guided synthetic PapaParse demonstration. It runs locally and sends nothing to cloud.</p></div><a className="button" href="/">Open Workspace</a></div>
 </Shell>}
createRoot(document.getElementById('root')!).render(<StrictMode><How/></StrictMode>);
