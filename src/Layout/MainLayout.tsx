import NavBar from '../Compnents/NavBar'
import { Outlet } from 'react-router-dom'
import Footer from '../Compnents/Footer'

const MainLayout = () => {
    return (
        <>
            <div className='flex flex-col min-h-screen'>
                <NavBar />
                <main className='flex-1 '>
                    <Outlet />
                </main>
                <Footer />
            </div>
        </>
    )
}

export default MainLayout