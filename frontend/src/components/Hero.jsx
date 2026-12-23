import React from 'react';
import Icon from './Icon.jsx';
export default function Hero({featured, onExplore, onDetails}) {
  return <section className="hero" aria-labelledby="hero-title">
    <svg className="hero-decoration" viewBox="0 0 460 326" aria-hidden="true"><g transform="rotate(-28 320 218)" fill="none" stroke="#385347" strokeWidth="1.5">{Array.from({length:7},(_,i)=><ellipse key={i} cx="320" cy="218" rx={305-i*30} ry={230-i*24}/>)}</g></svg>
    <div className="hero-copy"><span className="eyebrow"><span/> SPORT. ZAJEDNICA. IZAZOV.</span><h1 id="hero-title">Tvoj sljedeći<br/><em>sportski izazov.</em></h1><p>Pronađi sportske događaje, prijavi se i prati<br className="desktop-break"/> svoje sudjelovanje na jednom mjestu.</p><button className="button lime" onClick={onExplore}>Istraži događaje <Icon name="arrow" size={20}/></button></div>
    <aside className="featured"><div className="featured-main"><div><small>ISTAKNUTI DOGAĐAJ</small><h2>Turnir 3×3</h2><p>Split • 23. siječnja</p><span className="places">{featured.capacity-featured.registered} mjesta</span></div><svg className="ball" viewBox="0 0 104 104" aria-hidden="true"><circle cx="52" cy="52" r="52" fill="#B3E467"/><g fill="none" stroke="#365C3A" strokeWidth="1.8"><circle cx="52" cy="52" r="36"/><path d="M19 41 Q52 26 85 41 M21 66 Q52 79 83 66 M39 18 Q66 52 39 86 M65 18 Q38 52 65 86"/></g></svg></div><button className="button primary" onClick={()=>onDetails(featured.id)}>Pogledaj detalje</button></aside>
  </section>;
}
