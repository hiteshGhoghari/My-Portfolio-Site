import React, { useState, useEffect, useRef } from 'react'
import { Box } from '@mui/material'
import AppBar from '@mui/material/AppBar'
import CssBaseline from '@mui/material/CssBaseline'
import Drawer from '@mui/material/Drawer'
import IconButton from '@mui/material/IconButton'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import Toolbar from '@mui/material/Toolbar'
import Button from '@mui/material/Button'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import BrandLogo from '../../assets/image/Logo.svg'
import MenuRoundedIcon from '@mui/icons-material/MenuRounded'

const drawerWidth = 240
const navItems = [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Services', path: '/service' },
    { label: 'Portfolio', path: '/portfolio' },
    { label: 'Contact', path: '/contact' },
]

const Header = () => {
    const navigate = useNavigate()
    const location = useLocation()
    const [mobileOpen, setMobileOpen] = useState(false)
    const [visible, setVisible] = useState(true)
    const [isScrolled, setIsScrolled] = useState(false)
    const lastScrollY = useRef(0)

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY

            if (currentScrollY > 50) {
                setIsScrolled(true)
            } else {
                setIsScrolled(false)
            }

            if (currentScrollY <= 100) {
                setVisible(true)
            } else {
                const scrollDiff = currentScrollY - lastScrollY.current
                if (scrollDiff > 5) {
                    setVisible(false)
                } else if (scrollDiff < -5) {
                    setVisible(true)
                }
            }

            lastScrollY.current = currentScrollY
        }

        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => {
            window.removeEventListener('scroll', handleScroll)
        }
    }, [])

    const handleDrawerToggle = () => {
        setMobileOpen((prevState) => !prevState)
    }

    const handleContactClick = (e) => {
        e.preventDefault()
        navigate('/contact')
    }

    const handleHireMeClick = () => {
        navigate('/contact')
    }

    const drawer = (
        <Box onClick={handleDrawerToggle} sx={{ textAlign: 'center' }}>
            <List>
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path
                    return (
                        <ListItem key={item.label}>
                            <Link
                                to={item.path}
                                className={isActive ? 'active' : ''}
                                onClick={item.label === 'Contact' ? handleContactClick : undefined}
                            >
                                {item.label}
                            </Link>
                        </ListItem>
                    )
                })}
            </List>
            <Box sx={{
                padding: "15px 20px",
                borderLeft: '1px solid #414141',
                '& button': {
                    background: "transparent",
                    color: "#07B4BB",
                    border: "1px solid #07B4BB",
                    borderRadius: "12",
                    fontSize: '16px',
                    fontWeight: 600,
                    boxShadow: 'none',
                    padding: "8px 20px",
                    width: "100%",
                    boxShadow: 'none',
                    transition: 'all 0.4s',
                    textTransform: 'capitalize',
                    transitionTimingFunction: 'cubic-bezier(0.5, 3, 0, 1)',
                    '&:hover': {
                        color: '#fff',
                        background: '#07B4BB',
                    },
                },
            }} className='cotnact-btn'>
                <Button onClick={handleHireMeClick} variant="contained" color="success" className='theme-btn'>
                    Hire Me!
                </Button>
            </Box>
        </Box>
    )
    return (
        <>
            <Box sx={{ minHeight: { lg: '98px', md: '75px', xs: '63px' } }}>
                <CssBaseline />
                <AppBar
                    component="nav"
                    sx={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        zIndex: 1100,
                        transform: visible ? 'translateY(0)' : 'translateY(-100%)',
                        transition: 'transform 0.35s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.3s ease, box-shadow 0.3s ease, backdrop-filter 0.3s ease',
                        boxShadow: isScrolled ? '0 8px 32px rgba(0, 0, 0, 0.6)' : 'none',
                        background: isScrolled ? 'rgba(0, 0, 0, 0.85)' : '#000',
                        backdropFilter: isScrolled ? 'blur(12px)' : 'none',
                        WebkitBackdropFilter: isScrolled ? 'blur(12px)' : 'none',
                        '& .MuiToolbar-root': {
                            minHeight: 'auto',
                            padding: { lg: '0 60px', md: '0 20px', sm: '0 20px', xs: '0 20px' },
                            borderBottom: '1px solid #414141',
                            height: { lg: "98px", md: "75px" },
                        },
                    }}
                >
                    <Toolbar>
                        <Box sx={{
                            display: { md: 'none', sm: 'flex', xs: 'flex' },
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            width: '100%',
                            padding: '15px 0',
                        }}>
                            <Box sx={{
                                '& a': {
                                    display: 'block',
                                    lineHeight: '0',
                                    width: { lg: '160px', md: '140px', sm: '120px', xs: '110px' },
                                    '& img': {
                                        width: '100%',
                                    },
                                },
                            }} className='logo'>
                                <Link to="/"><img src={BrandLogo} alt="Logo" /> </Link>
                            </Box>
                            <IconButton
                                aria-label="open drawer"
                                edge="start"
                                onClick={handleDrawerToggle}
                                sx={{
                                    display: { md: 'none' },
                                    color: "#fff",
                                    padding: "0",
                                    '& svg': {
                                        fontSize: "32px"
                                    },
                                }}
                            >
                                <MenuRoundedIcon />
                            </IconButton>
                        </Box>
                        <Box sx={{ flexGrow: 1, display: { xs: 'none', sm: 'none', md: 'flex', alignItems: 'center', justifyContent: 'space-between', width: "100%" } }}>
                            <Box sx={{
                                padding: { lg: "30px 30px 30px 0", md: "20px 20px 20px 0" },
                                borderRight: '1px solid #414141',
                                '& a': {
                                    display: 'block',
                                    lineHeight: '0',
                                    width: { lg: '160px', md: '140px', sm: '140px', xs: '140px' },
                                    '& img': {
                                        width: '100%',
                                    },
                                },
                            }} className='logo'>
                                <Link to="/"><img src={BrandLogo} alt="Logo" /> </Link>
                            </Box>
                            <Box sx={{
                                '& a': {
                                    color: '#fff',
                                    fontSize: '18px',
                                    fontWeight: '500',
                                    padding: '10px',
                                    marginRight: { lg: '20px', md: '10px' },
                                    transition: 'color 0.3s ease',
                                    '&:hover': {
                                        color: '#EB9C7F',
                                    },
                                    '&.active': {
                                        color: '#EB9C7F',
                                        fontWeight: '600',
                                        position: 'relative',
                                        '&::after': {
                                            content: '""',
                                            position: 'absolute',
                                            bottom: '0px',
                                            left: '10px',
                                            right: '10px',
                                            height: '2px',
                                            backgroundColor: '#EB9C7F',
                                            borderRadius: '2px',
                                        },
                                    },
                                },
                            }} className='menu'>
                                {navItems.map((item) => {
                                    const isActive = location.pathname === item.path
                                    return (
                                        <Link
                                            to={item.path}
                                            key={item.label}
                                            className={isActive ? 'active' : ''}
                                            onClick={item.label === 'Contact' ? handleContactClick : undefined}
                                        >
                                            {item.label}
                                        </Link>
                                    )
                                })}
                            </Box>
                            <Box sx={{
                                padding: { lg: "24px 0px 24px 30px", md: "17px 0px 17px 20px" },
                                borderLeft: '1px solid #414141',
                                '& button': {
                                    background: "transparent",
                                    color: "#07B4BB",
                                    border: "1px solid #07B4BB",
                                    borderRadius: "12px",
                                    padding: { lg: "10px 28px", md: "6px 22px" },
                                    fontSize: '16px',
                                    fontWeight: 600,
                                    boxShadow: 'none',
                                    transition: 'all 0.4s',
                                    textTransform: 'capitalize',
                                    transitionTimingFunction: 'cubic-bezier(0.5, 3, 0, 1)',
                                    '&:hover': {
                                        color: '#fff',
                                        background: '#07B4BB',
                                    },
                                },
                            }} className='cotnact-btn'>
                                <Button onClick={handleHireMeClick} variant="contained" color="success" className='theme-btn'>
                                    Hire Me!
                                </Button>
                            </Box>
                        </Box>
                    </Toolbar>
                </AppBar>
                <Drawer
                    variant="temporary"
                    open={mobileOpen}
                    onClose={handleDrawerToggle}
                    ModalProps={{
                        keepMounted: true,
                    }}
                    sx={{
                        display: { xs: 'block', sm: 'block', md: 'none' },
                        '& .MuiDrawer-paper': {
                            boxSizing: 'border-box',
                            width: drawerWidth,
                            background: '#181A1C',
                            color: "#fff",
                            '& ul': {
                                padding: '0',
                                '& li': {
                                    borderBottom: "1px solid #414141",
                                    padding: "0",
                                    '& a': {
                                        color: '#fff',
                                        padding: "15px 20px",
                                        width: "100%",
                                        display: 'block',
                                        transition: 'all 0.3s ease',
                                        '&.active': {
                                            color: '#EB9C7F',
                                            fontWeight: '600',
                                            background: 'rgba(235, 156, 127, 0.12)',
                                            borderLeft: '4px solid #EB9C7F',
                                        },
                                    },
                                },
                            },
                        },
                    }}
                >
                    {drawer}
                </Drawer>
            </Box>
        </>
    )
}

export default Header