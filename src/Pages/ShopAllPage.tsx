
import { Grid, useColorScheme } from '@mui/material'
import { NavLink } from 'react-router-dom'
import { CollectionData } from '../Data/CollectionData'

export const ShopAllPage = () => {
  const productsList = CollectionData
  const { mode } = useColorScheme();
  if (!mode) return null;
  const isDark = mode === "dark"

  return (
    <>
      <div className='my-30 w-[95%] mx-auto '>
        <div className='flex flex-col mb-15'>
          <h2 className='mb-3  text-xl  md:text-3xl font-serif font-semibold'>Collections</h2>
          <div className='flex items-center text-gray-500 text-md font-semibold pr-8 duration-300 transition hover:text-black '>Browse every category in the store.</div>
        </div>
        <Grid sx={{ alignItems: 'center', justifyContent: 'center' }} container spacing={4}>
          {productsList.map((category, index) => (
            <Grid key={index} size={{ xs: 12, sm: 6, md: 3 }}>
              <NavLink to={category.path} className={`rounded-xl
                ${isDark ? 'border border-[#6C5050]' : ''}
                block w-full`}>
                <div className='group overflow-hidden rounded-xl relative transition duration-500'>
                  <img src={category.img} alt="pic" className='object-cover w-full aspect-[4/3] transition duration-500 group-hover:scale-105 rounded-xl' />
                  <div className='absolute bottom-5 left-5 z-10' >
                    <p className=' font-bold text-xl text-white '>{category.name}</p>
                    <p className='text-sm mt-2 text-gray-300 font-semibold'> {category.desc.slice(0, 40)}...</p>
                  </div>
                  <div className=' inset-0 absolute bg-gradient-to-t  from-black/70 via-black/30 to-transparent rounded-xl'></div>
                </div>
              </NavLink>
            </Grid>
          ))}
        </Grid>
      </div>
    </>
  )
}
