import { NavLink } from 'react-router-dom'
import type { Product } from '../Types/Types';

interface ProductCardProps {
product:Product;
mode:string;
}

const ProductCard = ({ product, mode }: ProductCardProps) => {
    const { id, img, name, price, oldPrice, category, path } = product;
    return (
        <>
            <NavLink
                key={id}
                to={`/product/${id}`}
                className='group'>
                {mode === 'dark' ?

                    <>
                        <div className=' overflow-hidden rounded-xl relative transition duration-500 rounded-sm border border-[#6C5050]'>
                            <img src={img} alt="pic" className='object-cover w-full aspect-[3/3] transition duration-500  group-hover:scale-105 rounded-sm' />
                            <div className='absolute bottom-4 left-3 z-10'>

                                <p className='  text-xs tracking-widest text-gray-400 mt-3'>{category}</p>
                                <p className=' font-semibold text-md font-serif my-2 z-10 transition duration-500'>{name}</p>
                                <div className='flex gap-3 items-center'>
                                    <p className='text-sm  font-serif text-[#F5C75E]' >${price.toFixed(2)}</p>
                                    <p className='text-xs line-through text-gray-400'>{oldPrice ? `$${oldPrice.toFixed(2)}` : ''}</p>
                                </div>
                            </div>
                            <div className=' inset-0 absolute bg-gradient-to-t  from-black/70 via-black/30 to-transparent z-1 rounded-xl'></div>

                        </div>
                    </>
                    :
                    <>
                        <div className=' overflow-hidden rounded-xl relative transition duration-500 rounded'>
                            <img src={img} alt="pic" className='object-cover w-full aspect-[1.25] transition duration-500  group-hover:scale-105 rounded-xl' />
                        </div>
                        <p className='text-xs text-gray-400 mt-3'>{category}</p>
                        <p className=' font-semibold text-md z-10 group-hover:underline transition duration-500'>{name}</p>
                        <div className='flex gap-3 items-center'>
                            <p className='text-sm font-semibold' >${price.toFixed(2)}</p>
                            <p className='text-xs line-through text-gray-500'>{oldPrice ? `$${oldPrice.toFixed(2)}` : ''}</p>
                        </div>
                    </>
                }

            </NavLink>

        </>
    )
}

export default ProductCard