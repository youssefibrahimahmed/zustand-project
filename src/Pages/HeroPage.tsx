import Grid from '@mui/material/Grid';
import Divider from '@mui/material/Divider';
import { Button, useColorScheme } from '@mui/material'
import { ArrowRight } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import hody from '../assets/hero-pic.webp'
import bag from '../assets/blue-bag.webp'
import note from '../assets/notebook.webp'
import { products } from '../Data/Products';
export const HeroPage = () => {

    const { mode } = useColorScheme();
    const productsList = products.filter(
        (item) => item.collection !== 'drinkware'
    )
    if (!mode) return null;
    const isDark = mode === "dark"
    return (
        <>
            <div className='flex flex-col  md:flex-row my-25 w-[90%]  mx-auto items-center'>

                <div className="left">
                    <p className='text-[11px] font-semibold text-gray-600 border w-fit px-2 py-[1px] border-brown-400 rounded-full'>New season · Just dropped</p>
                    <p className='text-4xl md:text-5xl font-extrabold font-serif mt-8'>Goods made to</p>
                    <p className={`text-4xl md:text-5xl font-extrabold font-serif mt-2 italic mb-6
                            ${isDark ?
                            'text-[#F5C75E]' : 'text-[#3B2418]'
                        }
                            `} >last a lifetime.</p>
                    <p className='md:w-[60%] w-[90%] text-[#6C5050] mb-7 font-normal text-lg'>A demo headless storefront powered by the Shopify Storefront API, React Router v7, and shadcn/ui. Browse, add to cart, and check out for real.</p>
                    <div className='flex flex-col md:flex-row my-10 gap-4'>
                        <Button className='!text-lg' sx={{ textTransform: 'none' }} component={NavLink} variant="contained" to="/shopall">Shop the collection <ArrowRight size={15} /></Button>
                        <Button className='!text-lg' sx={{ textTransform: 'none', bgcolor: 'transparent', color: isDark ? 'white' : 'black', boxShadow: isDark ? '0px 0px 10px rgba(255,255,255,0.25)' : '0px 0px 10px rgba(0,0,0,0.25)', }} component={NavLink} variant="contained" to="/apparel">Apparel</Button>
                    </div>
                </div>
                <div className="right">
                    <img src={hody} alt="pic" className='object-cover w-215 h-135 rounded-xl' />
                </div>
            </div>
            <Divider component="li" />
            <div className='my-10 w-[90%] mx-auto '>
                <div className='flex justify-between items-center'>
                    <h2 className='md:pl-10 mb-7  text-xl  md:text-3xl font-serif font-semibold'>Shop by category</h2>
                    <NavLink to='shopall' className='flex items-center text-gray-500 text-sm font-semibold pr-8 duration-300 transition hover:text-black '>veiw all <ArrowRight size={15} /></NavLink>
                </div>
                <Grid sx={{ alignItems: 'center', justifyContent: 'center' }} container spacing={3}>
                    <NavLink
                        to='/apparel'>
                        <div className='group overflow-hidden rounded-xl relative transition duration-500'>
                            <img src={hody} alt="pic" className='object-cover w-100 h-70  transition duration-500 group-hover:scale-105 rounded-xl' />
                            <p className='absolute bottom-5 left-5 font-bold text-xl text-white z-10'>Apparel</p>
                            <div className=' inset-0 absolute bg-gradient-to-t  from-black/70 via-black/30 to-transparent rounded-xl'></div>

                        </div>
                    </NavLink>
                    <NavLink
                        to='/bagscarry'>
                        <div className='group overflow-hidden rounded-xl relative transition duration-500'>
                            <img src={bag} alt="pic" className='object-cover w-100 h-70 transition duration-500 group-hover:scale-105 rounded-xl' />
                            <p className='absolute bottom-5 left-5 font-bold text-xl text-white z-10'>Bags & Carry</p>
                            <div className=' inset-0 absolute bg-gradient-to-t  from-black/70 via-black/30 to-transparent rounded-xl'></div>
                        </div>
                    </NavLink>
                    <NavLink
                        to='/deskhome'>
                        <div className='group overflow-hidden rounded-xl relative transition duration-500'>
                            <img src={note} alt="pic" className='object-cover w-100 h-70 transition duration-500  group-hover:scale-105 rounded-xl' />
                            <p className='absolute bottom-5 left-5 font-bold text-xl text-white z-10'>Desk & Home</p>
                            <div className=' inset-0 absolute bg-gradient-to-t  from-black/70 via-black/30 to-transparent rounded-xl'></div>
                        </div>
                    </NavLink>
                </Grid>
            </div>
            <Divider component="li" />
            <div className='my-10 w-[100%] mx-auto '>
                <div className='flex justify-between items-center px-3 md:px-20'>
                    <h2 className='pl-10 mb-7 text-3xl font-serif font-semibold'>Best sellers</h2>
                    <NavLink to='shopall' className='flex items-center text-gray-500 text-sm font-semibold pr-8 duration-300 transition hover:text-black '>veiw all <ArrowRight size={15} /></NavLink>
                </div>
                <Grid sx={{ alignItems: 'center', justifyContent: 'center' }} container spacing={4}>
                    {productsList.map((item) => (
                        <Grid
                            key={item.id}
                        // size={{ xs: 7, sm: 6, md: 4, lg: 3 }}
                        >
                            <NavLink
                                key={item.id}
                                to={`/product/${item.id}`}
                                className='group'>
                                {isDark ?

                                    <>
                                        <div className=' overflow-hidden rounded-xl relative transition duration-500 rounded-sm border border-[#6C5050]'>
                                            <img src={item.img} alt="pic" className='object-cover  w-70 h-90 transition duration-500  group-hover:scale-105 rounded-sm' />
                                            <div className='absolute bottom-4 left-3 z-10'>

                                                <p className='  text-xs tracking-widest text-gray-400 mt-3'>{item.category}</p>
                                                <p className=' font-semibold text-md font-serif my-2 z-10 transition duration-500'>{item.name}</p>
                                                <div className='flex gap-3 items-center'>
                                                    <p className='text-sm  font-serif text-[#F5C75E]' >${item.price.toFixed(2)}</p>
                                                    <p className='text-xs line-through text-gray-400'>{item.oldPrice ? `$${item.oldPrice.toFixed(2)}` : ''}</p>
                                                </div>
                                            </div>
                                            <div className=' inset-0 absolute bg-gradient-to-t  from-black/70 via-black/30 to-transparent z-1 rounded-xl'></div>

                                        </div>
                                    </>
                                    :
                                    <>
                                        <div className=' overflow-hidden rounded-xl relative transition duration-500 rounded'>
                                            <img src={item.img} alt="pic" className='object-cover w-70 h-70 transition duration-500  group-hover:scale-105 rounded-xl' />
                                        </div>
                                        <p className='text-xs text-gray-400 mt-3'>{item.category}</p>
                                        <p className=' font-semibold text-md z-10 group-hover:underline transition duration-500'>{item.name}</p>
                                        <div className='flex gap-3 items-center'>
                                            <p className='text-sm font-semibold' >${item.price.toFixed(2)}</p>
                                            <p className='text-xs line-through text-gray-500'>{item.oldPrice ? `$${item.oldPrice.toFixed(2)}` : ''}</p>
                                        </div>
                                    </>
                                }

                            </NavLink>
                        </Grid>
                    ))}
                </Grid>
            </div>

        </>
    )
}
