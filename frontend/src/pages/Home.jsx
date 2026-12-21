import React from 'react';
import Hero from '../components/Hero.jsx';
import EventList from '../components/EventList.jsx';

export default function Home({notice, ...listProps}) {
  return <>
    <Hero featured={listProps.events[1]} onExplore={()=>document.getElementById('events').scrollIntoView({behavior:'smooth'})} onDetails={listProps.onDetails}/>
    {notice}
    <EventList {...listProps}/>
  </>;
}
