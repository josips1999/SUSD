import React from 'react';
import {teams} from '../../schedule.js';

function Badge({team}) {
  return <span className="rr-badge" style={{background:team.color}} aria-hidden="true">{team.short}</span>;
}
export default function MatchRow({match, followed, onFollow, onDetails}) {
  const home=teams[match.home], away=teams[match.away];
  const [h,a]=match.score||[];
  return <li className={`rr-match ${match.highlighted?'highlighted':''}`}>
    <div className="rr-match-info">{match.status?<span className="rr-status">{match.status}</span>:<strong>{match.time}</strong>}<small>{match.group}</small></div>
    <div className={`rr-team home ${h<a?'lost':''}`}><span>{home.name}</span><Badge team={home}/></div>
    {match.score?<div className="rr-score">{h} : {a}</div>:<div className="rr-score upcoming">{match.time}</div>}
    <div className={`rr-team ${a<h&&!match.highlighted?'lost':''}`}><Badge team={away}/><span>{away.name}</span></div>
    <div className="rr-match-action">{match.highlighted
      ?<button className="rr-outline" aria-pressed={followed} onClick={onFollow}>{followed?'Pratiš':'Prati'}</button>
      :<button className="rr-outline" aria-label={`Detalji: ${home.name} – ${away.name}`} onClick={onDetails}>Detalji</button>}</div>
  </li>;
}
