import React from 'react';
import Icon from '../Icon.jsx';
import {teams} from '../../schedule.js';

export default function ScheduleHero({match, onShowMatch}) {
  return <section className="rr-hero" aria-labelledby="rr-title">
    <svg className="rr-rings" width="760" height="620" viewBox="0 0 760 620" fill="none" aria-hidden="true">{[0,1,2,3,4].map(i=><ellipse key={i} cx="380" cy="310" rx={379.5-i*55} ry={309.5-i*55} stroke="#385347"/>)}</svg>
    <div className="rr-hero-copy"><span className="rr-live"><i/>Uživo · 1 utakmica u tijeku</span><h1 id="rr-title">Svaka utakmica, <em>svaki rezultat.</em></h1><p>Prati raspored, rezultate i tablice svih događaja. Rezultat se pojavi čim ga sudac unese.</p><button className="button rr-lime" onClick={()=>document.getElementById('rr-standings').scrollIntoView({behavior:'smooth',block:'center'})}>Pogledaj tablice <Icon name="arrow" size={16}/></button></div>
    <aside className="rr-latest" aria-label="Najnovija utakmica"><small>Najnovija utakmica</small><div className="rr-latest-score"><strong>{teams[match.home].name}</strong><b>{match.score.join(' : ')}</b><strong>{teams[match.away].name}</strong></div><p>Malonogometni turnir · Skupina A · 2. poluvrijeme</p><button className="button primary" onClick={onShowMatch}>Pogledaj utakmicu</button></aside>
  </section>;
}
