import React from 'react';
import EventList from '../components/EventList.jsx';

export default function Events({notice, ...listProps}) {
  return <>{notice}<EventList {...listProps} standalone/></>;
}
