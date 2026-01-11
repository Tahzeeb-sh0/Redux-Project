import React from 'react'
import ResultGrid from '../components/ResultGrid'
import SearchBar from '../components/SearchBar'
import CategorySlider from '../components/Tabs'

const Home = () => {
  return (
    <div>
        <SearchBar/>
        <CategorySlider/>
        <ResultGrid/>
      
    </div>
  )
}

export default Home
