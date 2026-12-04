import React from 'react'
import { useParams } from 'react-router-dom';
import { products } from '../Data/Products';
import { Button } from '@mui/material';
import { RotateCwSquareIcon, ShieldCheckIcon, Truck } from 'lucide-react';
import { useCartStore } from '../Store/useCartStore';

const ProductDetails = () => {

    const [quantity] = React.useState(1);

    const { id } = useParams();

    const product = products.find((item) => item.id === Number(id));

    const handleAddToCart = useCartStore((state) => state.addToCart)

    if (!product) {
        return <h1>Product not found</h1>;
    }


    return (
        <>
            <div className='flex my-40 gap-10 w-[80%] mx-auto flex-col md:flex-row'>
                <div className="left rounded-lg overflow-hidden w-full">
                    <img src={product.img} alt={product.name} className='h-[550px] w-full object-cover' />
                </div>
                <div className="right">
                    <p className='text-gray-500'>{product.category}</p>
                    <h2 className="text-3xl font-semibold font-serif my-2">{product.name}</h2>

                    <div className='flex gap-5 items-center'>
                        <p className="text-2xl font-semibold">${product.price.toFixed(2)}</p>
                        <p className='text-gray-700 text-lg line-through '>{product.oldPrice ? `$${product.oldPrice.toFixed(2)}` : ''}</p>
                    </div>

                    <p className="text-gray-400 mt-4 mb-8 text-lg">{product.description}</p>
                    <Button
                        variant="contained"
                        onClick={() => handleAddToCart(product, quantity)}
                        className='w-full mt-5 ' color="primary">
                        Add to Cart — ${product.price.toFixed(2)}
                    </Button>
                    <div className='flex flex-col lg:flex-row  gap-5 justify-between items-center  mt-10 text-gray-400 text-sm'>
                        <div className='border p-7 rounded-xl w-full text-center lg:border-none   '>
                            <Truck className='mb-1 mx-auto' size={20} />
                            <p>Free shipping on orders over $50</p>
                        </div>
                        <div className='border p-7 rounded-xl w-full text-center    lg:border-none'>
                            <RotateCwSquareIcon className='mb-1  mx-auto' size={20} />
                            <p>30-day returns</p>
                        </div>
                        <div className='border p-7 rounded-xl w-full text-center    lg:border-none'>
                            <ShieldCheckIcon className=' mx-auto mb-1' size={20} />
                            <p>Secure checkout</p>
                        </div>


                    </div>

                </div>
            </div>
        </>
    )
}

export default ProductDetails