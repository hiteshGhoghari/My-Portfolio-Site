import React, { useState, useEffect } from 'react'
import { Box, Container, Grid2, Typography, Chip, Button, TextField, InputAdornment } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import SearchIcon from '@mui/icons-material/Search'
import CallMadeRoundedIcon from '@mui/icons-material/CallMadeRounded'
import LaunchIcon from '@mui/icons-material/Launch'
import SpaIcon from '@mui/icons-material/Spa'
import WebIcon from '@mui/icons-material/Web'
import SportsBarIcon from '@mui/icons-material/SportsBar'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import CodeIcon from '@mui/icons-material/Code'
import Nnebeus from '../../assets/image/onebeus.png'
import Bookfreelancer from '../../assets/image/bookfreelancer.png'
import Nextmatchup from '../../assets/image/nextmatchup.png'
import Vinhuset from '../../assets/image/vinhuset.png'
import Rosswaldhuette from '../../assets/image/rosswaldhuette.png'
import Longlife from '../../assets/image/longlife.png'
import Tradeonecrm from '../../assets/image/tradeonecrm.png';
import Growvia from '../../assets/image/growvia.png';
import Panditsnearme from '../../assets/image/panditsnearme.png';

const Portfolio = () => {
    const navigate = useNavigate()
    const [selectedCategory, setSelectedCategory] = useState('All')
    const [searchQuery, setSearchQuery] = useState('')
    const [particlePositions, setParticlePositions] = useState([])

    // Generate random background particles
    useEffect(() => {
        const particles = Array.from({ length: 15 }, (_, i) => ({
            id: i,
            left: Math.random() * 100,
            animationDelay: Math.random() * 10,
            size: Math.random() * 5 + 2,
            duration: Math.random() * 8 + 8,
        }))
        setParticlePositions(particles)
    }, [])

    const projects = [
        {
            id: 'tradeonecrm',
            title: 'TradeOneCRM',
            description: 'TradeOneCRM is a CRM platform that helps businesses manage their sales and marketing processes. It provides a comprehensive suite of tools for sales and marketing teams to manage their leads, customers, and campaigns.',
            image: Tradeonecrm,
            url: 'https://tradeonecrm.com/',
            category: 'Product',
            subCategory: 'CRM',
            icon: <WebIcon />,
            tech: ['React', 'Next.js', 'Tailwind'],
            color: '#ff751f'
        },
        {
            id: 'panditsnearme',
            title: 'Pandits Near Me',
            description: 'Pandits Near Me is an online platform that connects users with experienced pandits for poojas, astrology readings, and spiritual services. It bridges the gap between traditional religious practices and modern convenience, allowing users to find, book, and consult with verified pandits easily and securely from anywhere.',
            image: Panditsnearme,
            url: 'https://panditsnearme.com/',
            category: 'Product',
            subCategory: 'Spiritual Platform',
            icon: <WebIcon />,
            tech: ['React', 'Next.js', 'Tailwind'],
            color: '#f8cf9e'
        },
        {
            id: 'growvia',
            title: 'Growvia',
            description: 'Growvia is a SaaS platform that helps businesses manage their sales and marketing processes. It provides a comprehensive suite of tools for sales and marketing teams to manage their leads, customers, and campaigns.',
            image: Growvia,
            url: 'https://growvia.social/',
            category: 'Product',
            subCategory: 'SaaS',
            icon: <WebIcon />,
            tech: ['React', 'Next.js', 'Tailwind'],
            color: '#20d7b8'
        },
        {
            id: 'nebeus',
            title: 'Nebeus',
            description: 'Nebeus has grown from a pioneering crypto-lending platform to a comprehensive financial app offering multi-currency payments, crypto-friendly IBANs, and cryptocurrency services.',
            image: Nnebeus,
            url: 'https://nebeus.com/',
            category: 'Web Apps',
            subCategory: 'FinTech',
            icon: <SpaIcon />,
            tech: ['React', 'Node.js', 'MongoDB'],
            color: '#0abf8e'
        },
        {
            id: 'bookfreelancer',
            title: 'Book Freelancer',
            description: 'Book Freelancer is a digital platform designed to connect individuals and businesses with independent service providers across a wide range of lifestyle, hospitality, real estate and professional industries.',
            image: Bookfreelancer,
            url: 'https://bookfreelancer.net/',
            category: 'Web Apps',
            subCategory: 'Service Marketplace',
            icon: <WebIcon />,
            tech: ['Vue.js', 'Laravel', 'MySQL'],
            color: '#e5997d'
        },
        {
            id: 'rosswaldhuette',
            title: 'Rosswaldhuette',
            description: 'We look forward to your visit! The Hasenauer family and the Rosswaldhütte team. An authentic Alpine experience with breathtaking mountain views and traditional Austrian hospitality.',
            image: Rosswaldhuette,
            url: 'https://www.rosswaldhuette.at/de/',
            category: 'Websites',
            subCategory: 'Hospitality',
            icon: <SportsBarIcon />,
            tech: ['WordPress', 'PHP', 'MySQL'],
            color: '#7c3aed'
        },
        {
            id: 'longlife',
            title: 'Longlife',
            description: 'Thanks to its uniquely high content of natural magnesium, Long Life mineral water serves as a valuable source of energy and increases performance in work, school and sports.',
            image: Longlife,
            url: 'https://www.longlife.at/de/',
            category: 'E-commerce',
            subCategory: 'E-commerce Store',
            icon: <ShoppingCartIcon />,
            tech: ['Shopify', 'Liquid', 'React'],
            color: '#f59e0b'
        },
        {
            id: 'nextmatchup',
            title: 'Nextmatchup',
            description: 'We currently host meetups in 11 cities, with more cities being added as our community grows. Whether you are looking to spark a romantic connection, share a meal through Dinner with Strangers, or exchange ideas at a Meetup with Creatives.',
            image: Nextmatchup,
            url: 'https://nextmatchup.com/',
            category: 'Web Apps',
            subCategory: 'Social Platform',
            icon: <CodeIcon />,
            tech: ['React', 'Node.js', 'PostgreSQL'],
            color: '#06b6d4'
        },
        {
            id: 'vinhuset',
            title: 'Vinhuset',
            description: 'At Vinhuset, it\'s not just about wine. It\'s about creating community, coziness and small moments of luxury in everyday life.',
            image: Vinhuset,
            url: 'https://vinhuset.dk/',
            category: 'E-commerce',
            subCategory: 'E-commerce Store',
            icon: <ShoppingCartIcon />,
            tech: ['Shopify', 'Liquid', 'JavaScript'],
            color: '#ec4899'
        }
    ]

    const categories = ['All', 'Web Apps', 'Websites', 'E-commerce', 'Product']

    // Filter projects based on category and search query
    const filteredProjects = projects.filter(project => {
        const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory
        const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            project.tech.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
            project.description.toLowerCase().includes(searchQuery.toLowerCase())
        return matchesCategory && matchesSearch
    })

    return (
        <Box sx={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #0a0e1a 0%, #1a1f2e 50%, #0d1117 100%)',
            position: 'relative',
            overflow: 'hidden',
            pb: { lg: '120px', md: '100px', sm: '80px', xs: '60px' },
            pt: { lg: '180px', md: '150px', sm: '120px', xs: '100px' }
        }}>
            {/* Animated particles */}
            {particlePositions.map((particle) => (
                <Box
                    key={particle.id}
                    className="particle"
                    sx={{
                        position: 'absolute',
                        left: `${particle.left}%`,
                        width: `${particle.size}px`,
                        height: `${particle.size}px`,
                        background: `radial-gradient(circle, rgba(10,191,142,0.6) 0%, rgba(229,153,125,0.4) 50%, transparent 70%)`,
                        borderRadius: '50%',
                        animationDelay: `${particle.animationDelay}s`,
                        animationDuration: `${particle.duration}s`,
                        top: '100%',
                    }}
                />
            ))}

            {/* Glowing morph background elements */}
            <Box className="morph-shape" sx={{
                position: 'absolute',
                top: '10%',
                right: '5%',
                width: '350px',
                height: '350px',
                background: 'linear-gradient(45deg, rgba(10,191,142,0.06), rgba(229,153,125,0.06))',
                filter: 'blur(75px)',
                zIndex: 0,
            }} />
            <Box className="morph-shape" sx={{
                position: 'absolute',
                bottom: '15%',
                left: '5%',
                width: '280px',
                height: '280px',
                background: 'linear-gradient(135deg, rgba(124,58,237,0.06), rgba(10,191,142,0.06))',
                filter: 'blur(65px)',
                zIndex: 0,
            }} />

            <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
                {/* Header Title Section */}
                <Box sx={{
                    textAlign: 'center',
                    mb: { lg: '80px', md: '60px', sm: '48px', xs: '40px' }
                }}>
                    <Typography sx={{
                        fontFamily: '"DM Mono", monospace',
                        fontSize: '12px',
                        letterSpacing: '0.25em',
                        color: '#ADADAD',
                        textTransform: 'uppercase',
                        mb: '16px',
                        display: 'block',
                    }}>
                        Portfolio
                    </Typography>

                    <Typography variant="h1" sx={{
                        fontFamily: '"Plus Jakarta Sans", sans-serif',
                        fontSize: { lg: '64px', md: '52px', sm: '42px', xs: '32px' },
                        fontWeight: 800,
                        color: 'transparent',
                        letterSpacing: '-0.03em',
                        lineHeight: 1.1,
                        mb: '24px',
                        WebkitTextStroke: '1px #de9b7e',
                    }}>
                        Explore My{' '}
                        <Box component="span" sx={{
                            position: 'relative',
                            color: 'transparent',
                            WebkitTextStroke: '1px #0abf8e',
                        }}>
                            Recent Works
                        </Box>
                    </Typography>

                    <Typography sx={{
                        fontFamily: '"Plus Jakarta Sans", sans-serif',
                        fontSize: { lg: '18px', md: '16px', sm: '15px' },
                        color: 'rgba(255, 255, 255, 0.7)',
                        maxWidth: '700px',
                        mx: 'auto',
                        lineHeight: 1.6,
                    }}>
                        A complete collection of web applications, commercial websites, and platforms I've designed and developed. Use search or categories to filter.
                    </Typography>

                    {/* dashes */}
                    <Box sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        mt: '24px'
                    }}>
                        {[28, 14, 28].map((w, i) => (
                            <Box key={i} sx={{
                                width: `${w}px`,
                                height: '2px',
                                borderRadius: '2px',
                                background: i === 1 ? '#e5997d' : '#0abf8e',
                            }} />
                        ))}
                    </Box>
                </Box>

                {/* Filter and Search Bar Section */}
                <Box sx={{
                    display: 'flex',
                    flexDirection: { xs: 'column', md: 'row' },
                    justifyContent: 'space-between',
                    alignItems: { xs: 'stretch', md: 'center' },
                    gap: 3,
                    mb: 6,
                }}>
                    {/* Category tabs */}
                    <Box sx={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 1.5,
                    }}>
                        {categories.map((cat) => {
                            const isActive = selectedCategory === cat
                            return (
                                <Button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    sx={{
                                        fontFamily: '"Plus Jakarta Sans", sans-serif',
                                        fontSize: '14px',
                                        fontWeight: 600,
                                        textTransform: 'none',
                                        px: 3,
                                        py: 1,
                                        borderRadius: '20px',
                                        border: isActive ? '1px solid #e5997d' : '1px solid rgba(255,255,255,0.1)',
                                        background: isActive ? 'rgba(229, 153, 125, 0.1)' : 'rgba(255,255,255,0.02)',
                                        color: isActive ? '#e5997d' : 'rgba(255, 255, 255, 0.7)',
                                        transition: 'all 0.3s ease',
                                        cursor: 'pointer',
                                        '&:hover': {
                                            border: '1px solid #e5997d',
                                            background: 'rgba(229, 153, 125, 0.05)',
                                            color: '#e5997d',
                                        }
                                    }}
                                >
                                    {cat}
                                </Button>
                            )
                        })}
                    </Box>

                    {/* Search Field */}
                    <TextField
                        placeholder="Search projects or skills..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        variant="standard"
                        sx={{
                            minWidth: { xs: '100%', md: '320px' },
                            background: 'rgba(255, 255, 255, 0.02)',
                            borderRadius: '12px',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            px: 2,
                            py: 1,
                            '&:hover': {
                                border: '1px solid rgba(229, 153, 125, 0.3)',
                            },
                            '& .MuiInputBase-root': {
                                color: 'rgba(255, 255, 255, 0.8)',
                                fontFamily: '"Plus Jakarta Sans", sans-serif',
                                fontSize: '15px',
                                '&:after': { display: 'none' },
                                '&:before': { display: 'none' },
                            },
                        }}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start" sx={{ color: 'rgba(255, 255, 255, 0.4)', mr: 1 }}>
                                    <SearchIcon sx={{ fontSize: 20 }} />
                                </InputAdornment>
                            ),
                        }}
                    />
                </Box>

                {/* Projects Grid */}
                {filteredProjects.length > 0 ? (
                    <Grid2 container spacing={4}>
                        {filteredProjects.map((project, index) => (
                            <Grid2
                                key={project.id}
                                size={{ xs: 12, sm: 6, md: 4 }}
                                sx={{
                                    animation: 'scaleIn 0.5s ease-out forwards',
                                    animationDelay: `${index * 0.05}s`,
                                }}
                            >
                                <Box
                                    onClick={() => window.open(project.url, '_blank')}
                                    sx={{
                                        position: 'relative',
                                        background: 'rgba(255, 255, 255, 0.03)',
                                        backdropFilter: 'blur(10px)',
                                        border: '1px solid rgba(255, 255, 255, 0.1)',
                                        borderRadius: '16px',
                                        overflow: 'hidden',
                                        cursor: 'pointer',
                                        transition: 'all 0.3s ease',
                                        height: '100%',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        '&:hover': {
                                            transform: 'translateY(-8px)',
                                            background: 'rgba(255, 255, 255, 0.05)',
                                            border: `1px solid ${project.color}40`,
                                            boxShadow: `0 12px 30px ${project.color}15`,
                                            '& .project-image': {
                                                transform: 'scale(1.05)',
                                            },
                                            '& .project-overlay': {
                                                opacity: 1,
                                            },
                                            '& .launch-icon': {
                                                transform: 'translate(4px, -4px)',
                                                opacity: 1,
                                            },
                                        },
                                    }}
                                >
                                    {/* Image Section */}
                                    <Box className="project-image" sx={{
                                        position: 'relative',
                                        height: '210px',
                                        overflow: 'hidden',
                                        transition: 'transform 0.5s ease',
                                    }}>
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            style={{
                                                width: '100%',
                                                height: '100%',
                                                objectFit: 'cover',
                                                objectPosition: 'center',
                                            }}
                                        />
                                        <Box className="project-overlay" sx={{
                                            position: 'absolute',
                                            inset: 0,
                                            background: `linear-gradient(135deg, ${project.color}25, transparent)`,
                                            opacity: 0,
                                            transition: 'opacity 0.3s ease',
                                        }} />

                                        {/* Subcategory Chip */}
                                        <Chip
                                            label={project.subCategory}
                                            size="small"
                                            sx={{
                                                position: 'absolute',
                                                bottom: '16px',
                                                left: '16px',
                                                background: 'rgba(10, 14, 26, 0.75)',
                                                backdropFilter: 'blur(5px)',
                                                border: `1px solid ${project.color}50`,
                                                color: '#fff',
                                                fontFamily: '"Plus Jakarta Sans", sans-serif',
                                                fontSize: '11px',
                                                fontWeight: 600,
                                            }}
                                        />

                                        {/* Launch Icon */}
                                        <Box className="launch-icon" sx={{
                                            position: 'absolute',
                                            top: '16px',
                                            right: '16px',
                                            width: '40px',
                                            height: '40px',
                                            background: 'rgba(255, 255, 255, 0.1)',
                                            backdropFilter: 'blur(10px)',
                                            border: '1px solid rgba(255, 255, 255, 0.2)',
                                            borderRadius: '50%',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            transition: 'all 0.3s ease',
                                            opacity: 0.8,
                                        }}>
                                            <LaunchIcon sx={{ fontSize: '18px', color: '#fff' }} />
                                        </Box>
                                    </Box>

                                    {/* Info Section */}
                                    <Box sx={{
                                        p: '24px',
                                        flex: 1,
                                        display: 'flex',
                                        flexDirection: 'column',
                                    }}>
                                        <Typography sx={{
                                            fontFamily: '"Plus Jakarta Sans", sans-serif',
                                            fontSize: '20px',
                                            fontWeight: 700,
                                            color: '#fff',
                                            mb: '12px',
                                            lineHeight: 1.3,
                                        }}>
                                            {project.title}
                                        </Typography>

                                        <Typography sx={{
                                            fontFamily: '"Plus Jakarta Sans", sans-serif',
                                            fontSize: '14px',
                                            color: 'rgba(255, 255, 255, 0.6)',
                                            lineHeight: 1.6,
                                            mb: '20px',
                                            flex: 1,
                                        }}>
                                            {project.description}
                                        </Typography>

                                        {/* Tech stack chips */}
                                        {/* <Box sx={{
                                            display: 'flex',
                                            flexWrap: 'wrap',
                                            gap: 1,
                                            mb: '24px'
                                        }}>
                                            {project.tech.map((t) => (
                                                <Chip
                                                    key={t}
                                                    label={t}
                                                    size="small"
                                                    sx={{
                                                        background: 'rgba(255, 255, 255, 0.03)',
                                                        border: '1px solid rgba(255, 255, 255, 0.08)',
                                                        color: 'rgba(255, 255, 255, 0.7)',
                                                        fontFamily: '"Plus Jakarta Sans", sans-serif',
                                                        fontSize: '11px',
                                                    }}
                                                />
                                            ))}
                                        </Box> */}

                                        {/* Link */}
                                        <Box sx={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '8px',
                                            color: project.color,
                                            fontFamily: '"Plus Jakarta Sans", sans-serif',
                                            fontSize: '13px',
                                            fontWeight: 600,
                                            alignSelf: 'flex-start',
                                            transition: 'all 0.3s ease',
                                            '&:hover': {
                                                gap: '12px',
                                            },
                                        }}>
                                            View Project
                                            <CallMadeRoundedIcon sx={{ fontSize: '16px' }} />
                                        </Box>
                                    </Box>
                                </Box>
                            </Grid2>
                        ))}
                    </Grid2>
                ) : (
                    <Box sx={{
                        textAlign: 'center',
                        py: 8,
                        background: 'rgba(255, 255, 255, 0.01)',
                        border: '1px dashed rgba(255, 255, 255, 0.1)',
                        borderRadius: '16px',
                    }}>
                        <Typography sx={{ color: 'rgba(255, 255, 255, 0.5)', fontFamily: '"Plus Jakarta Sans", sans-serif' }}>
                            No projects found matching your search.
                        </Typography>
                    </Box>
                )}

                {/* Bottom CTA Block */}
                <Box className="hero-scale-in" sx={{
                    mt: { lg: '100px', md: '80px', xs: '60px' },
                    p: { lg: 6, md: 5, xs: 4 },
                    borderRadius: '24px',
                    background: 'linear-gradient(135deg, rgba(229, 153, 125, 0.05) 0%, rgba(10, 191, 142, 0.05) 100%)',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    backdropFilter: 'blur(10px)',
                    textAlign: 'center',
                    position: 'relative',
                    overflow: 'hidden',
                    '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: '1px',
                        background: 'linear-gradient(90deg, transparent, rgba(229, 153, 125, 0.3), transparent)',
                    }
                }}>
                    <Typography variant="h3" sx={{
                        fontFamily: '"Plus Jakarta Sans", sans-serif',
                        fontSize: { lg: '32px', md: '28px', xs: '22px' },
                        fontWeight: 700,
                        color: '#fff',
                        mb: 2
                    }}>
                        Have a Custom Project in Mind?
                    </Typography>
                    <Typography sx={{
                        fontFamily: '"Plus Jakarta Sans", sans-serif',
                        fontSize: { lg: '16px', md: '15px' },
                        color: 'rgba(255, 255, 255, 0.6)',
                        maxWidth: '550px',
                        mx: 'auto',
                        lineHeight: 1.6,
                        mb: 4
                    }}>
                        Whether you need a bespoke web app, design concepts, or full-stack engineering support, let's talk and build it together.
                    </Typography>
                    <Button
                        onClick={() => navigate('/contact')}
                        className="btn-cv glow-effect"
                        sx={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 1,
                            px: 4.5,
                            py: 2,
                            background: 'linear-gradient(135deg, #e5997d, #d17d5f)',
                            color: '#fff',
                            borderRadius: '12px',
                            textDecoration: 'none',
                            fontWeight: 600,
                            fontSize: '15px',
                            transition: 'all 0.3s ease',
                            border: 'none',
                            cursor: 'pointer',
                            textTransform: 'none',
                            boxShadow: '0 4px 20px rgba(229, 153, 125, 0.3)',
                            '&:hover': {
                                transform: 'translateY(-2px)',
                                boxShadow: '0 8px 30px rgba(229, 153, 125, 0.4)',
                                background: 'linear-gradient(135deg, #e8a68a, #d17d5f)',
                            },
                        }}
                    >
                        Let's Collaborate
                        <CallMadeRoundedIcon sx={{ fontSize: 18 }} />
                    </Button>
                </Box>
            </Container>
        </Box>
    )
}

export default Portfolio
