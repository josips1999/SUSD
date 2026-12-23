import React from 'react';
import Icon from './Icon.jsx';
import { formatDate } from '../events.js';
export function Capacity({event}) {
  const free = event.capacity-event.registered;
  return <div className={`capacity ${free===0?'full':''}`}><div className="capacity-label"><strong>{free} slobodnih mjesta</strong><span>{event.registered}/{event.capacity} prijavljenih</span></div><progress aria-label="Popunjenost događaja" value={event.registered} max={event.capacity}/></div>;
}
export default function EventCard({event, joined, onJoin, onDetails, onCancel}) {
  return <article className="event-card"><div className={`event-art ${event.art}`}><img src={`${import.meta.env.BASE_URL}art/${event.art}.svg`} alt=""/><span className="sport-tag">{event.sport}</span></div><div className="event-body"><h3>{event.title}</h3><div className="event-meta"><Icon name="calendar"/>{formatDate(event.date)}</div><div className="event-meta"><Icon name="pin"/>{event.location}</div><Capacity event={event}/><RegistrationButton event={event} joined={joined} onJoin={onJoin} onCancel={onCancel}/><button className="text-button details" onClick={()=>onDetails(event.id)}>Detalji događaja</button></div></article>;
}

export function RegistrationButton({event, joined, onJoin, onCancel}) {
  const full = event.registered >= event.capacity;
  return <button className="button primary join" disabled={!joined && full}
    onClick={() => joined ? onCancel(event.id) : onJoin(event.id)}>
    {joined ? 'Odjavi se s događaja' : full ? 'Popunjeno' : 'Prijavi se'}
  </button>;
}