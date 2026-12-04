import IconButton from '@mui/material/IconButton';
import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import MenuItem from '@mui/material/MenuItem';
import logo from '../assets/fulldev-black-transparent.png'
import lightLogo from '../assets/light-logo.png'
import logo2 from '../assets/name.png'
import logoLight from '../assets/dark-mode.png'
import { FormControl, InputLabel, Select, useColorScheme } from '@mui/material';
import { NavLink } from 'react-router-dom';
import Sidebar from './Sidebar';

function NavBar() {
    const pages = [
        { name: 'Shop All', path: '/shopall' },
        { name: 'Apparel', path: '/apparel' },
        { name: 'Bags & Carry', path: 'bagscarry' },
        { name: 'Desk & Home', path: '/deskhome' },
        { name: 'Drinkware', path: '/drinkware' }
    ];
    const themes = [
        { thm: 'Ateiler', desc: 'Warm Editorial minimalism', mode: "light" },
        { thm: 'Noir', desc: 'Dark Luxury, gold accent', mode: "dark" },

    ] as const;

    const [selectedTheme, setSelectedTheme] = React.useState<(typeof themes)[number]['thm']>(themes[0].thm)



    const [anchorElNav, setAnchorElNav] = React.useState<null | HTMLElement>(null);

    const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorElNav(event.currentTarget);
    };

    const handleCloseNavMenu = () => {
        setAnchorElNav(null);
    };

    const { mode, setMode } = useColorScheme();
    if (!mode) return null;
    const isDark = mode === "dark"

    return (
        <AppBar
            sx={{
                bgcolor: isDark
                    ? 'rgba(18, 18, 18, 0.35)'
                    : 'rgba(255, 255, 255, 0.35)',
                backdropFilter: 'blur(15px)',
                WebkitBackdropFilter: 'blur(8px)',
                color: 'text.primary',
                boxShadow: "none",
                borderBottom: 1,
                borderColor: "divider"
            }}
            className=' !text-black !shadow-xs '
            position="fixed">
            <Container maxWidth="xl">
                <Toolbar disableGutters>
                    <Typography
                        variant="h6"
                        noWrap
                        component="a"
                        href="/"
                        sx={{
                            mr: 2,
                            display: { xs: 'none', md: 'flex' },
                            fontFamily: 'monospace',
                            fontWeight: 700,
                            letterSpacing: '.3rem',
                            color: 'inherit',
                            textDecoration: 'none',
                        }}
                    >
                        {mode === "light" ?
                            <img src={logo} alt="Logo" style={{ height: '32px', marginRight: '60px', marginLeft: '50px' }} />
                            :
                            <img src={lightLogo} alt="Logo" style={{ height: '32px', marginRight: '60px', marginLeft: '50px' }} />
                        }
                    </Typography>

                    <Box
                        sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
                        <IconButton
                            size="large"
                            aria-label="account of current user"
                            aria-controls="menu-appbar"
                            aria-haspopup="true"
                            onClick={handleOpenNavMenu}
                            className={`${isDark ? 'text-white' : 'text-black'}`}
                        >
                            <MenuIcon />
                        </IconButton>
                        <Menu
                            className='!text-black'
                            id="menu-appbar"
                            anchorEl={anchorElNav}
                            anchorOrigin={{
                                vertical: 'bottom',
                                horizontal: 'left',
                            }}
                            keepMounted
                            transformOrigin={{
                                vertical: 'top',
                                horizontal: 'left',
                            }}
                            open={Boolean(anchorElNav)}
                            onClose={handleCloseNavMenu}
                            sx={{ display: { xs: 'block', md: 'none' } }}
                        >
                            {pages.map((page) => (
                                <NavLink
                                    key={page.name}
                                    to={page.path}
                                    className='px-25 w-fit'
                                    onClick={handleCloseNavMenu}>
                                    <Typography sx={{ textAlign: 'center' }}>{page.name}</Typography>
                                </NavLink>
                            ))}
                        </Menu>
                    </Box>
                    <Typography
                        variant="h5"
                        noWrap
                        component="a"
                        href="/"
                        sx={{
                            mr: 2,
                            display: { xs: 'flex', md: 'none' },
                            flexGrow: 1,
                            fontFamily: 'monospace',
                            fontWeight: 700,
                            letterSpacing: '.3rem',
                            color: 'inherit',
                            textDecoration: 'none',
                        }}
                    >
                        {mode === 'dark' ?
                            <img src={logoLight} alt="Logo" style={{ width: '70px', marginLeft: '0px' }} />
                            :
                            <img src={logo2} alt="Logo" style={{ width: '70px', marginLeft: '0px' }} />
                        }
                    </Typography>
                    <Box
                        sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
                        {pages.map((page) => (
                            <NavLink
                                key={page.name}
                                onClick={handleCloseNavMenu}
                                to={page.path}

                                className={({ isActive }) =>
                                    `
                                        mr-5  transition
                                         duration-300 text-sm
                                          font-[600]
                                ${isDark ?
                                        isActive ?
                                            ' !text-white  ' : '  !text-gray-500 '
                                        :
                                        isActive ?
                                            '!text-black' : ' !text-gray-500'
                                    }
                                    ${isDark ?
                                        'hover:!text-white' : 'hover:!text-black'
                                    }
                                    `
                                }
                            >
                                {page.name}
                            </NavLink>
                        ))}
                    </Box>

                    <div className='!height-0'>
                        <FormControl sx={{ minHeight: 10, m: 1, minWidth: 180 }} size="small">
                            <InputLabel >theme</InputLabel>
                            <Select
                                value={selectedTheme}
                                label="Theme"
                                className='text-center w-30  sm:min-w-44 '
                                sx={{ height: 37, fontSize: 12 }}
                                onChange={(e) => {
                                    const selected = themes.find(
                                        (theme) => theme.thm === e.target.value
                                    );
                                    if (selected) {
                                        setSelectedTheme(selected.thm)
                                        setMode(selected.mode)
                                    }
                                }}
                            >
                                {themes.map((theme) => (
                                    <MenuItem className='flex flex-col'
                                        key={theme.thm}
                                        value={theme.thm}

                                    >
                                        <p className='block text-xs font-bold '>{theme.thm}</p>
                                        <p className='block text-xs font-normal text-gray-500 '>{theme.desc}</p>
                                    </MenuItem>

                                ))}
                            </Select>

                        </FormControl>
                    </div>

                    <Sidebar />
                </Toolbar>
            </Container>
        </AppBar>
    );
}
export default NavBar;
