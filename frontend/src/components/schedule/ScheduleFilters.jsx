import React from 'react';
import Icon from '../Icon.jsx';
import {periods} from '../../schedule.js';

const sportFilters = ['Svi sportovi','Nogomet','Košarka','Vaterpolo'];

function Chevron({direction}) {
  const path = {left:'m15 6-6 6 6 6', right:'m9 6 6 6-6 6', down:'m6 9 6 6 6-6'}[direction];
  return <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d={path}/></svg>;
}
// filters = {sport, query, period, eventId}; onChange prima samo polje koje se mijenja.
export default function ScheduleFilters({filters, events, onChange}) {
  const {sport,query,period,eventId}=filters;
  return <>
    <div className="rr-heading"><div><h2>Raspored utakmica</h2><p>Odaberi sport i dan. Završene utakmice odmah ulaze u tablicu.</p></div><label className="search rr-search"><Icon name="search"/><input aria-label="Pretraži timove ili događaje" placeholder="Pretraži timove ili događaje…" value={query} onChange={e=>onChange({query:e.target.value})}/></label></div>
    <div className="rr-toolbar">
      <div className="rr-filters" role="group" aria-label="Filtriranje po sportu">{sportFilters.map(s=><button key={s} className={`filter ${sport===s?'selected':''}`} aria-pressed={sport===s} onClick={()=>onChange({sport:s})}>{s}</button>)}</div>
      <div className="rr-controls">
        <div className="rr-period"><button aria-label="Prethodno razdoblje" disabled={period===0} onClick={()=>onChange({period:period-1})}><Chevron direction="left"/></button><span aria-live="polite">{periods[period]}</span><button aria-label="Sljedeće razdoblje" disabled={period===periods.length-1} onClick={()=>onChange({period:period+1})}><Chevron direction="right"/></button></div>
        <label className="rr-event"><span>Događaj</span><select value={eventId} onChange={e=>onChange({eventId:e.target.value})}><option value="all">Svi događaji</option>{events.map(e=><option key={e.id} value={e.id}>{e.title}</option>)}</select><Chevron direction="down"/></label>
      </div>
    </div>
  </>;
}
