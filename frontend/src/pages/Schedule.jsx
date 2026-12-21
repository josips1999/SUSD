import React, {useState} from 'react';
import Icon from '../components/Icon.jsx';
import Modal from '../components/Modal.jsx';
import MatchRow from '../components/schedule/MatchRow.jsx';
import RefereeCard from '../components/schedule/RefereeCard.jsx';
import ScheduleFilters from '../components/schedule/ScheduleFilters.jsx';
import ScheduleHero from '../components/schedule/ScheduleHero.jsx';
import Standings from '../components/schedule/Standings.jsx';
import {days,teams} from '../schedule.js';
import {normalize} from '../text.js';
import './Schedule.css';

const defaultFilters = {sport:'Svi sportovi', query:'', period:1, eventId:'all'};
const latest = days[0].matches.find(m=>m.highlighted);

export default function Schedule({notice, events, onEventDetails}) {
  const [filters,setFilters]=useState(defaultFilters);
  const {sport,query,period,eventId}=filters;
  const [followed,setFollowed]=useState(false);
  const [modal,setModal]=useState(null);
  const eventOf=id=>events.find(e=>e.id===id);
  const q=normalize(query.trim());
  const visible=days.flatMap(day=>{
    const event=eventOf(day.eventId);
    if(day.period!==period||(sport!=='Svi sportovi'&&event.sport!==sport)||(eventId!=='all'&&event.id!==Number(eventId)))return [];
    if(normalize(`${event.title} ${event.sport} ${event.location}`).includes(q))return [{...day,event}];
    const matches=day.matches.filter(m=>normalize(`${teams[m.home].name} ${teams[m.away].name}`).includes(q));
    return matches.length?[{...day,event,matches}]:[];
  });
  const showMatch=match=>setModal({match,day:days.find(d=>d.matches.includes(match))});
  const reset=()=>setFilters(defaultFilters);
  const selected=modal?.match, selectedEvent=modal?.day&&eventOf(modal.day.eventId);
  return <>{notice}<div className="rr">
    <ScheduleHero match={latest} onShowMatch={()=>showMatch(latest)}/>
    <ScheduleFilters filters={filters} events={events} onChange={change=>setFilters({...filters,...change})}/>
    <div className="rr-layout">
      <div className="rr-days">
        {visible.map(day=><section key={day.id} aria-labelledby={`rr-${day.id}`}>
          <div className="rr-day-heading"><h3 id={`rr-${day.id}`}>{day.label}{day.today&&<span className="rr-today">Danas</span>}</h3><div><span className={`rr-sport ${day.event.art}`}>{day.event.sport}</span><span>{day.event.title} · {day.event.location}</span></div></div>
          {day.matches.length>0
            ?<ul className="rr-matches">{day.matches.map(m=><MatchRow key={m.id} match={m} followed={followed} onFollow={()=>setFollowed(!followed)} onDetails={()=>showMatch(m)}/>)}</ul>
            :<div className="rr-pending"><div><h4>{day.publishNote}</h4><p>Još je {day.event.capacity-day.event.registered} slobodnih mjesta, pa tvoj tim stigne u ždrijeb.</p></div><button className="button primary" onClick={()=>onEventDetails(day.event.id)}>Prijavi tim</button></div>}
        </section>)}
        {visible.length===0&&<div className="empty"><h3>Nema utakmica.</h3><p>Za odabrane filtre još nema objavljenog rasporeda.</p><button className="button primary" onClick={reset}>Poništi filtre</button></div>}
      </div>
      <aside className="rr-aside"><Standings/><RefereeCard onEnterResult={()=>setModal({referee:true})}/></aside>
    </div>
    {selected&&<Modal title={`${teams[selected.home].name} – ${teams[selected.away].name}`} onClose={()=>setModal(null)}><div className="rr-modal-score">{selected.score?selected.score.join(' : '):selected.time}</div><p>{selectedEvent.title} · {selected.group}{selected.status&&` · ${selected.status}`}</p><div className="event-meta"><Icon name="calendar"/>{modal.day.label}</div><div className="event-meta"><Icon name="pin"/>{selectedEvent.location}</div></Modal>}
    {modal?.referee&&<Modal title="Unos rezultata" onClose={()=>setModal(null)}><p>Rezultat može unijeti samo sudac dodijeljen utakmici.</p><p className="demo-note">Ovo je prototip; unos rezultata bit će dostupan nakon povezivanja s backendom.</p></Modal>}
  </div></>;
}
