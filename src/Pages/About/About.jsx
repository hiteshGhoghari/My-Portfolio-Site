import React, { useMemo } from 'react';
import {
    Box,
    Container,
    Typography,
    Button,
    Grid,
    Chip,
    Stack,
    Paper,
} from '@mui/material';
import {
    Download,
    ArrowForward,
    Code,
    Rocket,
    Star,
    TrendingUp,
    Verified,
    DesignServices,
    Devices,
    Chat,
    WorkspacePremium
} from '@mui/icons-material';
import { Link } from 'react-router-dom';

import ProfilePhoto from '../Components/ProfilePhoto';

// Asset Imports
import CvPdf from '../../assets/image/Frontend-Developer-Hitesh-Resume.pdf';
// Theme Constants
const accentCyan = '#07B4BB';
const accentEmerald = '#0abf8e';
const accentCoral = '#e5997d';
const accentPurple = '#7c3aed';

const glassBg = 'rgba(255, 255, 255, 0.03)';
const glassBorder = '1px solid rgba(255, 255, 255, 0.08)';

// Data Definitions
const PROFILE = {
    name: 'Hitesh Ghoghari',
    role: 'Senior Frontend Developer',
    location: 'Surat, Gujarat, India',
    experience: '8+ Years',
    headlinePrefix: 'Passionate about creating',
    headlineAccent: 'exceptional, user-centric digital experiences.',
    bio: [
        "I'm Hitesh Ghoghari, and Senior Web Developer with 8+ years of industry experience creating high-impact websites, web applications, and UI/UX design systems. Currently leading design and frontend initiatives at Logix Built Solutions Limited.",
        "I specialize in bridging the gap between design and technology. From crafting intuitive wireframes & visual designs in Figma to writing clean, production-ready React, Vue, and JavaScript code, I build scalable digital products that deliver extraordinary user experiences.",
        "I leverage AI-powered tools such as ChatGPT, GitHub Copilot, Claude, and AI design/content assistants to accelerate development, improve code quality, streamline content creation, and enhance productivity while maintaining high standards of performance and user experience.",
        "Whether you need a complete web application, custom UI system, or platform redesign, I bring technical precision, clear communication, and passion for pixel perfection to every project."
    ],
};

const STATS = [
    { value: '8+', label: 'Years Experience', icon: <TrendingUp sx={{ color: accentEmerald }} /> },
    { value: '50+', label: 'Projects Delivered', icon: <Rocket sx={{ color: accentCoral }} /> },
    { value: '50+', label: 'Satisfied Clients', icon: <Star sx={{ color: accentCyan }} /> },
    { value: '100%', label: 'On-Time Quality Delivery', icon: <Verified sx={{ color: accentPurple }} /> },
];


const VALUE_PROPS = [
    {
        title: 'Clear & Transparent Communication',
        description: "You'll receive regular, honest updates and proactive collaboration from start to launch — no jargon, no guesswork.",
        icon: <Chat sx={{ fontSize: 28, color: accentCyan }} />,
    },
    {
        title: 'Clean & Scalable Code',
        description: 'I write well-structured, maintainable, and optimized code designed for long-term scalability and easy maintenance.',
        icon: <Code sx={{ fontSize: 28, color: accentEmerald }} />,
    },
    {
        title: 'User-Centric & Pixel-Perfect Design',
        description: 'Every interface is built with extreme attention to detail, responsiveness, accessibility, and intuitive navigation.',
        icon: <DesignServices sx={{ fontSize: 28, color: accentCoral }} />,
    },
    {
        title: 'High Performance & Speed',
        description: 'Optimized assets, fast load times, smooth transitions, and fluid micro-animations for a high-end experience.',
        icon: <Devices sx={{ fontSize: 28, color: accentPurple }} />,
    },
];

const SectionHeader = ({ badge, title, subtitle }) => (
    <Box sx={{ textAlign: 'center', mb: 6 }}>
        {badge && (
            <Chip
                label={badge}
                size="small"
                sx={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: '12px',
                    fontWeight: 700,
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: accentCyan,
                    background: 'rgba(7, 180, 187, 0.1)',
                    border: '1px solid rgba(7, 180, 187, 0.3)',
                    mb: 1.5,
                }}
            />
        )}
        <Typography
            variant="h3"
            sx={{
                fontFamily: '"Plus Jakarta Sans", sans-serif',
                fontWeight: 800,
                fontSize: { xs: '1.8rem', sm: '2.3rem', md: '2.8rem' },
                color: '#fff',
                mb: 1,
            }}
        >
            {title}
        </Typography>
        {subtitle && (
            <Typography
                sx={{
                    color: 'rgba(255, 255, 255, 0.6)',
                    fontSize: { xs: '0.95rem', md: '1.05rem' },
                    maxWidth: '650px',
                    mx: 'auto',
                }}
            >
                {subtitle}
            </Typography>
        )}
    </Box>
);

const About = () => {
    const particlePositions = useMemo(
        () =>
            Array.from({ length: 25 }).map((_, i) => ({
                id: i,
                left: Math.random() * 100,
                size: Math.random() * 6 + 3,
                duration: Math.random() * 8 + 10,
                animationDelay: Math.random() * 5,
            })),
        []
    );

    return (
        <Box
            sx={{
                minHeight: '100vh',
                background: '#080b0f',
                color: '#fff',
                py: { xs: 8, md: 12 },
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            {/* Background Particles */}
            {particlePositions.map((particle) => (
                <Box
                    key={particle.id}
                    className="particle"
                    sx={{
                        position: 'absolute',
                        left: `${particle.left}%`,
                        width: `${particle.size}px`,
                        height: `${particle.size}px`,
                        background: `radial-gradient(circle, rgba(7,180,187,0.5) 0%, rgba(229,153,125,0.3) 50%, transparent 70%)`,
                        borderRadius: '50%',
                        animationDelay: `${particle.animationDelay}s`,
                        animationDuration: `${particle.duration}s`,
                        top: '100%',
                    }}
                />
            ))}

            {/* Glowing Gradient Background Shapes */}
            <Box
                className="morph-shape"
                sx={{
                    position: 'absolute',
                    top: '5%',
                    left: '-5%',
                    width: '350px',
                    height: '350px',
                    background: 'linear-gradient(45deg, rgba(7,180,187,0.12), rgba(10,191,142,0.12))',
                    filter: 'blur(70px)',
                    zIndex: 0,
                }}
            />
            <Box
                className="morph-shape"
                sx={{
                    position: 'absolute',
                    top: '40%',
                    right: '-5%',
                    width: '400px',
                    height: '400px',
                    background: 'linear-gradient(135deg, rgba(124,58,237,0.12), rgba(229,153,125,0.12))',
                    filter: 'blur(80px)',
                    zIndex: 0,
                }}
            />

            <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 2 }}>

                {/* HERO SECTION */}
                <Grid container spacing={6} alignItems="center" sx={{ mb: { xs: 10, md: 14 } }}>
                    {/* Left Column: Image Frame */}
                    <Grid item xs={12} md={5}>
                        <ProfilePhoto />
                    </Grid>

                    {/* Right Column: Profile Info & Intro */}
                    <Grid item xs={12} md={7}>
                        <Chip
                            icon={<Box sx={{ width: 8, height: 8, borderRadius: '50%', background: accentEmerald }} />}
                            label="Available for Projects & Freelance"
                            sx={{
                                background: 'rgba(10, 191, 142, 0.1)',
                                color: accentEmerald,
                                border: '1px solid rgba(10, 191, 142, 0.3)',
                                fontWeight: 600,
                                fontSize: '12px',
                                mb: 3,
                                '& .MuiChip-icon': { color: accentEmerald },
                            }}
                        />

                        <Typography
                            variant="h1"
                            sx={{
                                fontFamily: '"Plus Jakarta Sans", sans-serif',
                                fontWeight: 800,
                                fontSize: { xs: '2.2rem', sm: '3rem', md: '3.4rem' },
                                lineHeight: 1.15,
                                mb: 1.5,
                            }}
                        >
                            Hi, I'm{' '}
                            <Box component="span" sx={{ color: accentCyan }}>
                                {PROFILE.name}
                            </Box>
                        </Typography>

                        <Typography
                            variant="h5"
                            sx={{
                                fontFamily: '"Plus Jakarta Sans", sans-serif',
                                fontWeight: 600,
                                color: accentCoral,
                                mb: 3,
                                fontSize: { xs: '1.1rem', md: '1.35rem' },
                            }}
                        >
                            {PROFILE.role}
                        </Typography>

                        <Stack spacing={2} sx={{ mb: 4 }}>
                            {PROFILE.bio.map((paragraph, idx) => (
                                <Typography
                                    key={idx}
                                    sx={{
                                        color: 'rgba(255, 255, 255, 0.75)',
                                        fontSize: { xs: '0.98rem', md: '1.05rem' },
                                        lineHeight: 1.7,
                                    }}
                                >
                                    {paragraph}
                                </Typography>
                            ))}
                        </Stack>

                        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 4 }}>
                            <Button
                                component="a"
                                href={CvPdf}
                                download="Hitesh-UI-Designer-Resume"
                                variant="contained"
                                startIcon={<Download />}
                                sx={{
                                    background: accentCyan,
                                    color: '#fff',
                                    fontWeight: 700,
                                    px: 3.5,
                                    py: 1.4,
                                    borderRadius: '12px',
                                    textTransform: 'none',
                                    fontSize: '15px',
                                    boxShadow: '0 8px 25px rgba(7, 180, 187, 0.35)',
                                    transition: 'all 0.3s ease',
                                    '&:hover': {
                                        background: '#05979d',
                                        transform: 'translateY(-2px)',
                                        boxShadow: '0 12px 30px rgba(7, 180, 187, 0.5)',
                                    },
                                }}
                            >
                                Download Resume (CV)
                            </Button>

                            <Button
                                component={Link}
                                to="/contact"
                                variant="outlined"
                                endIcon={<ArrowForward />}
                                sx={{
                                    color: '#fff',
                                    borderColor: 'rgba(255, 255, 255, 0.2)',
                                    fontWeight: 600,
                                    px: 3.5,
                                    py: 1.4,
                                    borderRadius: '12px',
                                    textTransform: 'none',
                                    fontSize: '15px',
                                    backdropFilter: 'blur(10px)',
                                    background: 'rgba(255, 255, 255, 0.03)',
                                    transition: 'all 0.3s ease',
                                    '&:hover': {
                                        borderColor: accentCoral,
                                        color: accentCoral,
                                        background: 'rgba(229, 153, 125, 0.1)',
                                        transform: 'translateY(-2px)',
                                    },
                                }}
                            >
                                Get In Touch
                            </Button>
                        </Stack>
                    </Grid>
                </Grid>

                {/* STATS SECTION */}
                <Grid container spacing={3} sx={{ mb: { xs: 10, md: 14 } }}>
                    {STATS.map((stat, idx) => (
                        <Grid item xs={6} md={3} key={idx}>
                            <Box
                                sx={{
                                    background: glassBg,
                                    border: glassBorder,
                                    borderRadius: '16px',
                                    p: 3,
                                    textAlign: 'center',
                                    backdropFilter: 'blur(10px)',
                                    transition: 'all 0.3s ease',
                                    '&:hover': {
                                        transform: 'translateY(-5px)',
                                        borderColor: 'rgba(7, 180, 187, 0.4)',
                                        boxShadow: '0 10px 30px rgba(7, 180, 187, 0.15)',
                                    },
                                }}
                            >
                                <Box sx={{ mb: 1, display: 'flex', justifyContent: 'center' }}>
                                    {stat.icon}
                                </Box>
                                <Typography
                                    variant="h3"
                                    sx={{
                                        fontFamily: '"Plus Jakarta Sans", sans-serif',
                                        fontWeight: 800,
                                        fontSize: { xs: '1.8rem', md: '2.4rem' },
                                        color: '#fff',
                                        mb: 0.5,
                                    }}
                                >
                                    {stat.value}
                                </Typography>
                                <Typography sx={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.88rem' }}>
                                    {stat.label}
                                </Typography>
                            </Box>
                        </Grid>
                    ))}
                </Grid>

                {/* HOW I WORK / VALUE PROPS */}
                <Box sx={{ mb: { xs: 10, md: 14 } }}>
                    <SectionHeader
                        badge="Work Ethic"
                        title="How I Bring Ideas To Life"
                        subtitle="Built upon 8+ years of delivering high quality digital products for startups, agencies, and global clients."
                    />

                    <Grid container spacing={3}>
                        {VALUE_PROPS.map((vp, idx) => (
                            <Grid item xs={12} sm={6} md={3} key={idx}>
                                <Box
                                    sx={{
                                        background: glassBg,
                                        border: glassBorder,
                                        borderRadius: '16px',
                                        p: 3.5,
                                        height: '100%',
                                        backdropFilter: 'blur(10px)',
                                        transition: 'all 0.3s ease',
                                        '&:hover': {
                                            transform: 'translateY(-4px)',
                                            borderColor: 'rgba(229, 153, 125, 0.4)',
                                            boxShadow: '0 10px 30px rgba(229, 153, 125, 0.1)',
                                        },
                                    }}
                                >
                                    <Box sx={{ mb: 2 }}>{vp.icon}</Box>
                                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#fff', fontSize: '1.05rem', mb: 1.5 }}>
                                        {vp.title}
                                    </Typography>
                                    <Typography sx={{ color: 'rgba(255, 255, 255, 0.65)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                                        {vp.description}
                                    </Typography>
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </Box>

                {/* CLOSING CTA BANNER */}
                <Paper
                    sx={{
                        background: 'linear-gradient(135deg, rgba(7, 180, 187, 0.1), rgba(229, 153, 125, 0.1))',
                        border: glassBorder,
                        borderRadius: '24px',
                        py: { xs: 6, md: 8 },
                        px: { xs: 3, md: 6 },
                        textAlign: 'center',
                        backdropFilter: 'blur(12px)',
                        boxShadow: '0 20px 50px rgba(0,0,0,0.4)',
                    }}
                >
                    <Chip
                        label="Open for New Opportunities"
                        size="small"
                        sx={{
                            mb: 3,
                            background: 'rgba(10, 191, 142, 0.15)',
                            color: accentEmerald,
                            border: '1px solid rgba(10, 191, 142, 0.3)',
                            fontWeight: 600,
                        }}
                    />
                    <Typography
                        variant="h3"
                        sx={{
                            fontFamily: '"Plus Jakarta Sans", sans-serif',
                            fontWeight: 800,
                            fontSize: { xs: '1.8rem', sm: '2.3rem', md: '2.8rem' },
                            color: '#fff',
                            mb: 2,
                            maxWidth: '700px',
                            mx: 'auto',
                        }}
                    >
                        Want to turn your vision into a scalable digital product?
                    </Typography>
                    <Typography
                        sx={{
                            color: 'rgba(255, 255, 255, 0.7)',
                            fontSize: { xs: '1rem', md: '1.1rem' },
                            maxWidth: '550px',
                            mx: 'auto',
                            mb: 4,
                        }}
                    >
                        Whether you need a custom UI design, web app development, or a complete website makeover, let's build something remarkable together.
                    </Typography>

                    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
                        <Button
                            component={Link}
                            to="/contact"
                            variant="contained"
                            endIcon={<ArrowForward />}
                            sx={{
                                background: accentCyan,
                                color: '#fff',
                                fontWeight: 700,
                                px: 4,
                                py: 1.4,
                                borderRadius: '12px',
                                textTransform: 'none',
                                fontSize: '15px',
                                boxShadow: '0 8px 25px rgba(7, 180, 187, 0.35)',
                                '&:hover': {
                                    background: '#05979d',
                                    transform: 'translateY(-2px)',
                                },
                            }}
                        >
                            Let's Work Together
                        </Button>

                        <Button
                            component="a"
                            href={CvPdf}
                            download="Hitesh-UI-Designer-Resume"
                            variant="outlined"
                            startIcon={<Download />}
                            sx={{
                                color: '#fff',
                                borderColor: 'rgba(255, 255, 255, 0.2)',
                                fontWeight: 600,
                                px: 4,
                                py: 1.4,
                                borderRadius: '12px',
                                textTransform: 'none',
                                fontSize: '15px',
                                '&:hover': {
                                    borderColor: accentCoral,
                                    color: accentCoral,
                                    background: 'rgba(229, 153, 125, 0.1)',
                                },
                            }}
                        >
                            Download CV
                        </Button>
                    </Stack>
                </Paper>

            </Container>
        </Box>
    );
};

export default About;