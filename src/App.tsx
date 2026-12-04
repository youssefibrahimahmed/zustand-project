import { Route, Routes } from 'react-router-dom'
import './App.css'
import { HeroPage } from './Pages/HeroPage'
import { ShopAllPage } from './Pages/ShopAllPage'
import ApparelPage from './Pages/ApparelPage'
import BagsCarryPage from './Pages/BagsCarryPage'
import DeskHome from './Pages/DeskHome'
import DrinkWare from './Pages/DrinkWare'
import MainLayout from './Layout/MainLayout'
import ProductDetails from './Pages/ProductDetails'
import { SnackbarProvider } from 'notistack'

function App() {

  return (
    <>
      <SnackbarProvider
        maxSnack={3}
        autoHideDuration={3000}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left'
        }}
      >
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path='/' element={<HeroPage />} />
            <Route path='/shopall' element={<ShopAllPage />} />
            <Route path='/apparel' element={<ApparelPage />} />
            <Route path='/bagscarry' element={<BagsCarryPage />} />
            <Route path='/deskhome' element={<DeskHome />} />
            <Route path='/drinkware' element={<DrinkWare />} />
          </Route>
        </Routes>
      </SnackbarProvider>
    </>

  )
}

export default App
