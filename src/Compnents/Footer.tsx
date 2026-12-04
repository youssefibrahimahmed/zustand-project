import lightLogo from '../assets/light-logo.png'
import logo from '../assets/fulldev-black-transparent.png'
import { Divider, useColorScheme } from '@mui/material'
import { NavLink } from 'react-router-dom'

const Footer = () => {
  const { mode } = useColorScheme();
  if (!mode) return null;
  const isDark = mode === "dark"
  return (
    <>
      <div className={` ${isDark ? 'bg-[#100E0C]' : 'bg-[#eee]'}
         border-t mx-auto border-t-gray-300   pb-3 pt-10 w-full px-5`}>

        <div className='flex flex-col gap-5 md:flex-row justify-around'>
          <div className=' w-full  md:w-[23%] '>
            {isDark ?
              <img src={lightLogo} alt="Logo" style={{ height: '32px' }} />
              :
              <img src={logo} alt="Logo" style={{ height: '32px' }} />
            }
            <p className='text-sm text-gray-400/90 font-normal  !font-[500] mt-3'>A headless Shopify storefront built with React Router v7, the Storefront API, and shadcn/ui.</p>
          </div>
          <div className='   w-fit'>
            <h2 className='font-semibold'>Shop</h2>
            <NavLink className='text-sm text-gray-400/90 font-normal  !font-[500] mt-3 transition duration-300 hover:text-black' to='/shopall'>All collections</NavLink>
          </div>
          <div className='    w-full  md:w-[23%]'>
            <h2 className='font-semibold'>About</h2>
            <p className='text-sm text-gray-400/90 font-normal !font-[500] mt-3'>Demo store — checkout is real but no payment is captured in test mode. Built as a portfolio project.</p>

          </div>
        </div>
        <Divider className=' p-5' />
        <p className='text-center text-gray-400 pt-5 text-xs font-semibold'>© 2026 fulldev. Headless Shopify demo.</p>
      </div>
    </>
  )
}

export default Footer