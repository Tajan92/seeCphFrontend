import { useState, useEffect } from 'react'
import Header from './components/header/header'
import FrontpageIntro from './components/frontpage-intro/Frontpage-intro'
import EventHighlightSlider from './components/event-highlight-slider/event-highlight-slider'
import './App.css'
 
function App() {

  return (
    <>
      <Header />
      <FrontpageIntro/>
      <EventHighlightSlider/>
    </>
  )
}

export default App
