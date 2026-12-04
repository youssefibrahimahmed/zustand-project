import TextField from '@mui/material/TextField';

import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import NumberSpinner from '../components/NumberSpinner';
import Badge from '@mui/material/Badge';
import IconButton from '@mui/material/IconButton';
import LocalMallOutlinedIcon from '@mui/icons-material/LocalMallOutlined';
import * as React from 'react';
import Box from '@mui/material/Box';
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Tooltip from '@mui/material/Tooltip';
import { useCartStore } from '../Store/useCartStore';
import { NavLink } from 'react-router-dom';
import { useSnackbar } from 'notistack';
type Anchor = 'top' | 'left' | 'bottom' | 'right';



export default function Sidebar() {
    const [state, setState] = React.useState({
        top: false,
        left: false,
        bottom: false,
        right: false,
    });


    const cartItems = useCartStore((state) => state.cartItems)

    const updateQuantity = useCartStore((state) => state.updateQuantity)

    const removeFromCart = useCartStore((state) => state.removeFromCart)

    const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

    const [discountCode, setDiscountCode] = React.useState('');

    const [inputValue, setInputValue] = React.useState('');

    const { enqueueSnackbar } = useSnackbar();

    const checkOut = useCartStore((state) => state.clearCart)
    const handleDiscountCode = () => {
        const code = inputValue.trim();

        if (code === 'Ebrahim') {
            setDiscountCode(code);
            enqueueSnackbar('Discount code applied! You get 50% off.', { variant: 'success' });
            setInputValue('');
        }
        else  {
            setDiscountCode('');
            enqueueSnackbar('Invalid discount code. Please try again.', { variant: 'error' });

        }
    }

    const handleCheckout = () => {
        if (cartItems.length !== 0) {
            checkOut();
            enqueueSnackbar('Checkout successful! Thank you for your purchase.', { variant: 'success' });
        }
    }
    const toggleDrawer =
        (anchor: Anchor, open: boolean) =>
            (event: React.KeyboardEvent | React.MouseEvent) => {
                if (
                    event &&
                    event.type === 'keydown' &&
                    ((event as React.KeyboardEvent).key === 'Tab' ||
                        (event as React.KeyboardEvent).key === 'Shift')
                ) {
                    return;
                }

                setState({ ...state, [anchor]: open });
            };

    const list = (anchor: Anchor) => (
        <Box
            sx={{ width: { xs: '100%', md: 400 } }}
            className='flex flex-col h-full'
            role="presentation"
        >
            <Box
                className='py-5 px-5 '
            >
                <h2 className='font-semibold  text-xl !items-center'><LocalMallOutlinedIcon /> Your cart ( {cartItems.length} ) </h2>
            </Box>
            <Divider />

            {
                cartItems.length !== 0 ?
                    (
                        <div className='flex flex-1 flex-col min-h-0 h-full'>
                            <div className="flex-1 min-h-0 overflow-y-auto">
                                {cartItems.map((item) => (

                                    <Box
                                        key={item.id}
                                        className='flex my-5 p-5 border-b-2 border-gray-200'
                                    >
                                        <img
                                            src={item.img}
                                            alt={item.name}
                                            className='w-18 h-18 object-cover rounded-lg mr-3'
                                        />
                                        <Box className='flex-1 '>
                                            <div className='flex justify-between'>
                                                <p className='text-sm font-semibold'>{item.name}</p>
                                                <Tooltip title="Delete">
                                                    <IconButton>
                                                        <DeleteOutlinedIcon
                                                            onClick={() => removeFromCart(item.id)}
                                                        />
                                                    </IconButton>
                                                </Tooltip>

                                            </div>
                                            <div className='flex justify-between items-center'>
                                                <Box
                                                    sx={{
                                                        display: 'flex',
                                                        flexDirection: 'column',
                                                        gap: 4,
                                                        width: 100,
                                                        height: 28,
                                                        justifyContent: 'center',
                                                    }}
                                                >
                                                    <NumberSpinner
                                                        label="Number Spinner (Small)"
                                                        size="small"
                                                        min={1}
                                                        step={1}
                                                        value={item.quantity}
                                                        onValueChange={(value) => {
                                                            if (value !== null) {
                                                                updateQuantity(item.id, value)
                                                            }
                                                        }}
                                                    />
                                                </Box>
                                                <p className='font-semibold text-sm'>${item.price * item.quantity}</p>
                                            </div>
                                        </Box>
                                    </Box>
                                ))}
                            </div>
                            <Divider className='!mb-5' />
                            <Box
                                className='mt-auto  shrink-0 flex justify-center items-center '
                                component="form"
                                sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
                                noValidate
                                autoComplete="off"
                            >
                                <TextField
                                    onChange={(e) => setInputValue(e.target.value)}
                                    value={inputValue}
                                    size='small' id="outlined-basic" label="Discount code " variant="outlined" />
                                <Button
                                    onClick={handleDiscountCode}
                                    size='small' variant="contained" color="primary" className='!h-10 !w-20 !mt-2'>Apply</Button>

                            </Box>
                            <div className=' w-[85%] my-5 h-[1px] bg-gray-400/70 items-center mx-auto '></div>
                            <div className='flex justify-between items-center mb-1 px-5'>
                                <p className='font-normal text-gray-500 text-sm'>Subtotal</p>
                                <p className='font-normal text-gray-500 text-sm'>${discountCode === 'Ebrahim' ? totalPrice * 0.5 : totalPrice.toFixed(2)}</p>
                            </div>
                            <div className='flex justify-between text-lg items-center mb-1 px-5'>
                                <p className='font-semibold'>Total</p>
                                <p className='font-semibold'>${discountCode === 'Ebrahim' ? totalPrice * 0.5 : totalPrice.toFixed(2)}</p>
                            </div>
                            <Button
                                onClick={handleCheckout}
                                variant="contained" color="primary" className='!h-10 !w-[95%] !mb-1 !mx-auto !mt-2'>Checkout</Button>
                            <p className='text-center text-gray-500 text-xs mb-5'>Secure checkout hosted by Shopify</p>
                        </div>
                    ) : (
                        <div className='flex flex-col justify-center items-center h-[500px]'>
                            <LocalMallOutlinedIcon sx={{ fontSize: 50, }} className='text-gray-400/70' />
                            <p className='text-gray-600 mt-2 text-sm'>Your Cart Is Empty</p>
                            <NavLink
                                to='/shopall'
                                className='text-sm font-semibold border border-gray-400/70 mt-3 rounded px-2 py-1'
                                onClick={toggleDrawer(anchor, false)}

                            > Continue shopping </NavLink>
                        </div>
                    )

            }
        </Box >
    );

    return (
        <>
            <div>
                {(['right'] as const).map((anchor) => (
                    <React.Fragment key={anchor}>
                        <Button onClick={toggleDrawer(anchor, true)}>{
                            <IconButton aria-label="show 4 unread messages">
                                <Badge badgeContent={cartItems.length} color="primary">
                                    <LocalMallOutlinedIcon />
                                </Badge>
                            </IconButton>}</Button>
                        <SwipeableDrawer
                            anchor={anchor}
                            open={state[anchor]}
                            onClose={toggleDrawer(anchor, false)}
                            onOpen={toggleDrawer(anchor, true)}
                        >
                            {list(anchor)}
                        </SwipeableDrawer>
                    </React.Fragment>
                ))}
            </div>
        </>
    );
}
