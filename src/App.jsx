import './App.css'
import Banner from './components/Banner/Banner'
import BestSelling from './components/BestSelling/BestSelling'
import Category from './components/Category/Category'
import Explore from './components/Explore/Explore'
import Footer from './components/Footer/Footer'
import Navbar from './components/Navbar/Navbar'
import FlashSales from './components/FlashSales/FlashSales'
import Music from './components/Music/Music'
import NewArrival from './components/NewArrival/NewArrival'
import WhyUs from './components/WhyUs/WhyUs'

function App() {

  return (
    <>
       <Banner></Banner>
       <FlashSales></FlashSales>
       <Category></Category>
       <BestSelling></BestSelling>
       <Music></Music>
       <Explore></Explore>
       <NewArrival></NewArrival>
       <WhyUs></WhyUs>
    </>
  )
}

export default App
