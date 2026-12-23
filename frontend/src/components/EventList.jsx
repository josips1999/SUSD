import React, {useMemo,useState} from 'react';
import EventCard from './EventCard.jsx';
import Icon from './Icon.jsx';
import {sports} from '../events.js';
import {normalize} from '../text.js';

// Popis događaja s pretragom, filtrima i sortiranjem (Početna i Događaji).
export default function EventList({events, joined, onJoin, onCancel, onDetails, onShowAll, standalone=false}) {
  const [sport,setSport]=useState('Svi sportovi');
  const [query,setQuery]=useState('');
  const [sort,setSort]=useState('default');
  const visible=useMemo(()=>{
    const list=events.filter(e=>(sport==='Svi sportovi'||e.sport===sport)&&normalize(`${e.title} ${e.sport} ${e.location}`).includes(normalize(query.trim())));
    if(sort==='date')list.sort((a,b)=>a.date.localeCompare(b.date));
    if(sort==='newest')list.sort((a,b)=>b.date.localeCompare(a.date));
    if(sort==='capacity')list.sort((a,b)=>(b.capacity-b.registered)-(a.capacity-a.registered));
    return list;
  },[events,sport,query,sort]);
  return <section id="events" className={`events-section ${standalone?'standalone':''}`} aria-labelledby="events-title">
    <div className="section-heading"><div><h2 id="events-title">Nadolazeći događaji</h2><p>Odaberi sport i pronađi događaj za sebe.</p></div><label className="search"><Icon name="search" size={20}/><input aria-label="Pretraži događaje" placeholder="Pretraži događaje..." value={query} onChange={e=>setQuery(e.target.value)}/></label></div>
    <div className="filter-row"><div className="filters" aria-label="Filtriranje po sportu">{sports.map(s=><button key={s} className={`filter ${sport===s?'selected':''}`} aria-pressed={sport===s} onClick={()=>setSport(s)}>{s}</button>)}</div><select className="sort" aria-label="Sortiranje događaja" value={sort} onChange={e=>setSort(e.target.value)}><option value="default">Preporučeni događaji</option><option value="date">Najbliži datum</option><option value="newest">Najkasniji datum</option><option value="capacity">Slobodna mjesta</option></select></div>
    <div className="event-grid">{visible.map(event=><EventCard key={event.id} event={event} joined={joined.includes(event.id)} onJoin={onJoin} onDetails={onDetails} onCancel={onCancel}/>)}</div>
    {visible.length===0&&<div className="empty"><h3>Nema rezultata.</h3><p>Pokušaj promijeniti filter ili upisati drugi pojam.</p><button className="button primary" onClick={onShowAll}>Prikaži sve događaje</button></div>}
  </section>;
}
