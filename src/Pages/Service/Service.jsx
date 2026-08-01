import { Box, Container, Typography, Button, Grid, Stack } from '@mui/material';
import { Link } from 'react-router-dom';

// ============================================================
// EDIT THIS SECTION — replace with your real services
// ============================================================
const HEADER = {
    heading: 'Services built to move your project forward.',
    subheading:
        "Whether you need a brand‑new application or help improving an existing one, here's how I can help.",
};

const SERVICES = [
    {
        title: 'Web Development',
        description: 'End‑to‑end development of fast, responsive web applications using React, Node.js, and modern tooling.',
        features: ['Custom React applications', 'API & backend development', 'Database design', 'Performance optimization'],
        icon: 'code',
    },
    {
        title: 'Web Design',
        description: 'Clean, modern interfaces designed with the user in mind — built to look good and convert.',
        features: ['UI/UX design', 'Responsive layouts', 'Design systems', 'Prototyping'],
        icon: 'design',
    },
    {
        title: 'Website Support',
        description: 'Ongoing maintenance, bug fixes, and improvements to keep your site fast, secure, and up to date.',
        features: ['Bug fixes & updates', 'Performance monitoring', 'Security patches', 'Feature additions'],
        icon: 'support',
    },
    {
        title: 'Consulting & Agency Partner',
        description: 'Technical guidance for teams and agencies — architecture reviews, code audits, and dev support.',
        features: ['Code & architecture review', 'Technical consulting', 'Agency dev support', 'Team collaboration'],
        icon: 'partner',
    },
];

// Edit your real process — this shows up as numbered steps
const PROCESS = [
    { step: '01', title: 'Discovery', description: 'We talk through your goals, scope, and what success looks like.' },
    { step: '02', title: 'Plan', description: 'I put together a clear plan, timeline, and approach before writing any code.' },
    { step: '03', title: 'Build', description: 'Regular updates as the project comes together, with room for feedback.' },
    { step: '04', title: 'Launch & Support', description: "Your project goes live, and I'm around after for fixes and improvements." },
];

const CTA = {
    heading: 'Have a project in mind? Let’s build it together.',
    button: "Let's Talk",
};
// ============================================================

const cardBg = 'rgba(255,255,255,0.04)';
const cardBorder = '1px solid rgba(255,255,255,0.08)';
const accent = '#e5997d';
const accentDeep = '#d17d5f';

const SectionLabel = ({ children }) => (
    <Typography
        sx={{
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontWeight: 700,
            fontSize: '0.8rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: accent,
            mb: 1.5,
        }}
    >
        {children}
    </Typography>
);

// Small dependency-free icons so this file doesn't need an icon package
const ICONS = {
    code: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path d="M8 6L2 12l6 6M16 6l6 6-6 6" stroke={accent} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    ),
    design: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path
                d="M12 2a10 10 0 100 20 2 2 0 002-2 2 2 0 012-2h1a4 4 0 004-4c0-6.6-5-12-9-12z"
                stroke={accent}
                strokeWidth="1.6"
                strokeLinejoin="round"
            />
            <circle cx="7.5" cy="12" r="1.2" fill={accent} />
            <circle cx="9.5" cy="7.5" r="1.2" fill={accent} />
            <circle cx="14.5" cy="7" r="1.2" fill={accent} />
        </svg>
    ),
    support: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8" stroke={accent} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
    ),
    partner: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <circle cx="9" cy="8" r="3" stroke={accent} strokeWidth="1.6" />
            <path d="M3 21v-1a6 6 0 016-6h0a6 6 0 016 6v1" stroke={accent} strokeWidth="1.6" strokeLinecap="round" />
            <path d="M16 4.5a3 3 0 010 6" stroke={accent} strokeWidth="1.6" strokeLinecap="round" />
            <path d="M21 20v-1a5.5 5.5 0 00-3.5-5.1" stroke={accent} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
    ),
};

const Service = () => {
    return (
        <Box
            sx={{
                minHeight: '100vh',
                background: 'linear-gradient(135deg, #0a0e1a, #1a1f2e)',
                color: '#fff',
                py: { xs: 8, md: 12 },
                px: { xs: 2, md: 4 },
            }}
        >
            <Container maxWidth="lg">
                {/* ---------- HEADER ---------- */}
                <Box sx={{ textAlign: 'center', maxWidth: 640, mx: 'auto', mb: { xs: 8, md: 10 } }}>
                    <SectionLabel>Services</SectionLabel>
                    <Typography
                        variant="h2"
                        sx={{
                            fontFamily: '"Plus Jakarta Sans", sans-serif',
                            fontWeight: 800,
                            fontSize: { xs: '2.2rem', md: '2.8rem' },
                            lineHeight: 1.2,
                            mb: 2,
                        }}
                    >
                        {HEADER.heading}
                    </Typography>
                    <Typography sx={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.05rem', lineHeight: 1.7 }}>
                        {HEADER.subheading}
                    </Typography>
                </Box>

                {/* ---------- SERVICES GRID ---------- */}
                <Grid container spacing={3} sx={{ mb: { xs: 10, md: 14 } }}>
                    {SERVICES.map((service) => (
                        <Grid item xs={12} md={6} key={service.title}>
                            <Box
                                sx={{
                                    background: cardBg,
                                    border: cardBorder,
                                    borderRadius: 3,
                                    p: 4,
                                    height: '100%',
                                    transition: 'border-color 0.2s ease, transform 0.2s ease',
                                    '&:hover': {
                                        borderColor: 'rgba(229,153,125,0.4)',
                                        transform: 'translateY(-4px)',
                                    },
                                }}
                            >
                                <Box sx={{ mb: 2.5 }}>{ICONS[service.icon]}</Box>
                                <Typography
                                    sx={{
                                        fontFamily: '"Plus Jakarta Sans", sans-serif',
                                        fontWeight: 700,
                                        fontSize: '1.3rem',
                                        mb: 1.5,
                                    }}
                                >
                                    {service.title}
                                </Typography>
                                <Typography sx={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.95rem', lineHeight: 1.6, mb: 2.5 }}>
                                    {service.description}
                                </Typography>
                                <Stack spacing={1}>
                                    {service.features.map((f) => (
                                        <Stack key={f} direction="row" spacing={1.2} alignItems="center">
                                            <Box sx={{ width: 5, height: 5, borderRadius: '50%', background: accent, flexShrink: 0 }} />
                                            <Typography sx={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.88rem' }}>{f}</Typography>
                                        </Stack>
                                    ))}
                                </Stack>
                            </Box>
                        </Grid>
                    ))}
                </Grid>

                {/* ---------- PROCESS ---------- */}
                <Box sx={{ mb: { xs: 10, md: 14 } }}>
                    <Box sx={{ textAlign: 'center', mb: 5 }}>
                        <SectionLabel>How It Works</SectionLabel>
                        <Typography variant="h4" sx={{ fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 700 }}>
                            A simple, clear process
                        </Typography>
                    </Box>
                    <Grid container spacing={3}>
                        {PROCESS.map((p) => (
                            <Grid item xs={12} sm={6} md={3} key={p.step}>
                                <Box sx={{ background: cardBg, border: cardBorder, borderRadius: 2, p: 3, height: '100%' }}>
                                    <Typography
                                        sx={{
                                            fontFamily: '"Plus Jakarta Sans", sans-serif',
                                            fontWeight: 800,
                                            fontSize: '1.6rem',
                                            color: 'rgba(229,153,125,0.35)',
                                            mb: 1,
                                        }}
                                    >
                                        {p.step}
                                    </Typography>
                                    <Typography sx={{ fontWeight: 700, mb: 1 }}>{p.title}</Typography>
                                    <Typography sx={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                                        {p.description}
                                    </Typography>
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </Box>

                {/* ---------- CLOSING CTA ---------- */}
                <Box
                    sx={{
                        textAlign: 'center',
                        background: cardBg,
                        border: cardBorder,
                        borderRadius: 3,
                        py: { xs: 6, md: 8 },
                        px: 3,
                    }}
                >
                    <Typography
                        variant="h4"
                        sx={{
                            fontFamily: '"Plus Jakarta Sans", sans-serif',
                            fontWeight: 700,
                            mb: 4,
                            maxWidth: 520,
                            mx: 'auto',
                        }}
                    >
                        {CTA.heading}
                    </Typography>
                    <Button
                        component={Link}
                        to="/contact"
                        variant="contained"
                        sx={{
                            background: `linear-gradient(135deg, ${accent}, ${accentDeep})`,
                            color: '#fff',
                            fontWeight: 600,
                            px: 4,
                            py: 1.3,
                            '&:hover': { background: `linear-gradient(135deg, #e8a68a, ${accentDeep})` },
                        }}
                    >
                        {CTA.button}
                    </Button>
                </Box>
            </Container>
        </Box>
    );
};

export default Service;