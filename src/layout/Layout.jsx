import React from 'react'
import SearchBar from '../components/SearchBar'
import CategorySlider from '../components/Tabs'
import ResultGrid from '../components/ResultGrid'
import Footer from './Footer'
import Header from './Header'




const Layout = () => {
  return (
    <div>

        <Header/>
           <SearchBar/>
            <CategorySlider/>
            <ResultGrid/>
            <Footer/>
    </div>
  )
}

export default Layout
