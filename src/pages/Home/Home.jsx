import Header from '../../components/Header/Header'
import Features from '../../components/Features/Features'
import ExploreMenu from '../../components/ExploreMenu/ExploreMenu'
import PromoBanners from '../../components/PromoBanners/PromoBanners'
import ProductDisplay from '../../components/ProductDisplay/ProductDisplay'
import Newsletter from '../../components/Newsletter/Newsletter'

const Home = () => {
  return (
    <div>
      <Header />
      <Features />
      <ExploreMenu />
      <PromoBanners />
      <ProductDisplay />
      <Newsletter />
    </div>
  )
}

export default Home
