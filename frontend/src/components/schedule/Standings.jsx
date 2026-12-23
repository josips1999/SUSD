import React, {useState} from 'react';
import {standings,teams} from '../../schedule.js';

export default function Standings() {
  const [group,setGroup]=useState('Skupina A');
  return <section id="rr-standings" className="rr-standings" aria-labelledby="rr-standings-title">
    <h3 id="rr-standings-title">Tablica</h3><p>Malonogometni turnir · ažurirano u 11:52</p>
    <div className="rr-segments" role="group" aria-label="Odabir skupine">{Object.keys(standings).map(g=><button key={g} className={group===g?'selected':''} aria-pressed={group===g} onClick={()=>setGroup(g)}>{g}</button>)}</div>
    <table><thead><tr><th scope="col">#</th><th scope="col">Tim</th><th scope="col"><abbr title="Utakmice">U</abbr></th><th scope="col"><abbr title="Pobjede">P</abbr></th><th scope="col"><abbr title="Neriješeno">N</abbr></th><th scope="col"><abbr title="Izgubljeno">I</abbr></th><th scope="col"><abbr title="Gol-razlika">GR</abbr></th><th scope="col"><abbr title="Bodovi">Bod</abbr></th></tr></thead>
      <tbody>{standings[group].map(([team,...stats],i)=><tr key={team} className={i<2&&stats[0]>0?'qualifies':''}><td>{i+1}</td><th scope="row"><span>{teams[team].name}</span></th>{stats.map((value,j)=><td key={j}>{value}</td>)}</tr>)}</tbody></table>
    <p className="rr-legend">Prva dva tima idu u polufinale. Utakmica u tijeku nije uračunata.</p>
  </section>;
}
