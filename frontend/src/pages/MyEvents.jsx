import React from 'react';
import EventCard from '../components/EventCard.jsx';

export default function MyEvents({notice, events, joined, onJoin, onCancel, onDetails, onShowAll}) {
  const mine=events.filter(e=>joined.includes(e.id));
  return <>
    {notice}
    <section id="events" className="events-section standalone" aria-labelledby="events-title">
      <div className="section-heading"><div><h2 id="events-title">Moje prijave</h2><p>Pregledaj i upravljaj svojim prijavama.</p></div></div>
      <div className="event-grid">{mine.map(event=><EventCard key={event.id} event={event} joined onJoin={onJoin} onDetails={onDetails} onCancel={onCancel}/>)}</div>
      {mine.length===0&&<div className="empty"><h3>Još nemaš prijava.</h3><p>Pronađi sportski događaj i prijavi se.</p><button className="button primary" onClick={onShowAll}>Prikaži sve događaje</button></div>}
    </section>
  </>;
}
