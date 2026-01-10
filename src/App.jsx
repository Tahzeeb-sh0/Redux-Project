import React from 'react'
import { fetchImages, fetchVideos } from './Api/mediaApi'
import SearchBar from './components/SearchBar'
import Tabs from './components/Tabs'
import ResultGrid from './components/ResultGrid'
import Footer from './Footer'

const App = () => {
  return (
    <div>
      <SearchBar/>
      <Tabs/>
      <ResultGrid/>
      <Footer/>
    </div>
  )
}

export default App
