import React, { useState } from 'react';
import { Box, Container, Grid2, Typography } from '@mui/material';

/* -------------------------------------------------------------
   DATA — pulled straight from the resume
------------------------------------------------------------- */

const stats = [
    { value: '8+', label: 'Years Experience' },
    { value: '50+', label: 'Projects Delivered' },
    { value: '4', label: 'Companies Worked With' },
    { value: '8', label: 'AI Tools in Workflow' },
];

const skillGroups = [
    {
        id: 1,
        icon: (
            <svg width="30" height="30" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6 8l-4 8 4 8M26 8l4 8-4 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M13 27l6-22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        ),
        number: '01',
        title: 'Frontend Development',
        tagline: 'The foundation.',
        tags: ['HTML5', 'CSS3', 'JavaScript (ES6)', 'Bootstrap 5', 'Tailwind CSS', 'SCSS / SASS', 'Responsive Design', 'Cross-Browser Compatibility'],
        accent: '#0abf8e',
        gradFrom: 'hsl(162deg 90% 6%)',
        gradTo: 'hsl(162deg 60% 20%)',
        borderGrad: 'linear-gradient(160deg, hsl(162deg 92% 38%) 0%, transparent 60%)',
    },
    {
        id: 2,
        icon: (
            <svg width="30" height="30" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="16" cy="16" r="3" stroke="currentColor" strokeWidth="1.5" />
                <ellipse cx="16" cy="16" rx="12" ry="5" stroke="currentColor" strokeWidth="1.5" />
                <ellipse cx="16" cy="16" rx="12" ry="5" transform="rotate(60 16 16)" stroke="currentColor" strokeWidth="1.5" />
                <ellipse cx="16" cy="16" rx="12" ry="5" transform="rotate(120 16 16)" stroke="currentColor" strokeWidth="1.5" />
            </svg>
        ),
        number: '02',
        title: 'React Development',
        tagline: 'Components that scale.',
        tags: ['React.js (UI Dev)', 'React Project Setup', 'React Router', 'Reusable Components', 'Figma to React', 'Material UI', 'Ant Design'],
        accent: '#e5997d',
        gradFrom: 'hsl(20deg 50% 6%)',
        gradTo: 'hsl(20deg 50% 22%)',
        borderGrad: 'linear-gradient(200deg, hsl(20deg 80% 65%) 0%, transparent 60%)',
    },
    {
        id: 3,
        icon: (
            <svg width="30" height="30" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 4l4 8 8 1-6 6 1 8-7-4-7 4 1-8-6-6 8-1 4-8z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
        ),
        number: '04',
        title: 'Shopify Development',
        tagline: 'Storefronts, customized.',
        tags: ['Shopify Liquid', 'Theme Customization', 'Custom Sections', 'Dynamic Blocks', 'Snippets', 'Figma to Shopify'],
        accent: '#4db8d4',
        gradFrom: 'hsl(192deg 60% 6%)',
        gradTo: 'hsl(192deg 50% 20%)',
        borderGrad: 'linear-gradient(200deg, hsl(192deg 75% 55%) 0%, transparent 60%)',
    },
    {
        id: 3,
        icon: (
            <svg width="30" height="30" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="4" y="4" width="24" height="24" rx="2" stroke="currentColor" strokeWidth="1.5" />
                <path d="M10 4v24M4 12h6M4 20h6" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="19" cy="16" r="4" stroke="currentColor" strokeWidth="1.5" />
            </svg>
        ),
        number: '04',
        title: 'UI / UX Design',
        tagline: 'Pixel-perfect intent.',
        tags: ['Figma', 'Adobe XD', 'Photoshop', 'Wireframing', 'Landing Page Design', 'Dashboard Design', 'Design Systems'],
        accent: '#7b6af5',
        gradFrom: 'hsl(248deg 50% 6%)',
        gradTo: 'hsl(248deg 40% 22%)',
        borderGrad: 'linear-gradient(160deg, hsl(248deg 85% 68%) 0%, transparent 60%)',
    },
];

const aiTools = [
    { name: 'ChatGPT', accent: '#0abf8e' },
    { name: 'Cursor AI', accent: '#e5997d' },
    { name: 'GitHub Copilot', accent: '#7b6af5' },
    { name: 'Claude AI', accent: '#4db8d4' },
    { name: 'Figma AI', accent: '#0abf8e' },
    { name: 'v0 by Vercel', accent: '#e5997d' },
    { name: 'Lovable', accent: '#7b6af5' },
    { name: 'Bolt.new', accent: '#4db8d4' },
];

/* -------------------------------------------------------------
   SUB COMPONENTS
------------------------------------------------------------- */

const StatBlock = ({ value, label }) => (
    <Box sx={{ textAlign: { xs: 'center', md: 'left' } }}>
        <Typography sx={{
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontWeight: 700,
            fontSize: { lg: '40px', xs: '32px' },
            color: '#fff',
            lineHeight: 1,
            marginBottom: '6px',
        }}>
            {value}
        </Typography>
        <Typography sx={{
            fontFamily: '"DM Mono", monospace',
            fontSize: '12px',
            letterSpacing: '0.08em',
            color: '#6b7280',
            textTransform: 'uppercase',
        }}>
            {label}
        </Typography>
    </Box>
);

const SkillCard = ({ group, index }) => {
    const [hovered, setHovered] = useState(false);
    const isOffset = index % 2 !== 0;

    return (
        <Box
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            sx={{
                position: 'relative',
                borderRadius: '4px',
                overflow: 'hidden',
                padding: '2px',
                marginTop: { lg: isOffset ? '48px' : '0', md: isOffset ? '48px' : '0', sm: '0', xs: '0' },
                cursor: 'default',
                '&::before': {
                    content: "''",
                    position: 'absolute',
                    inset: 0,
                    background: group.borderGrad,
                    borderRadius: '4px',
                    opacity: hovered ? 1 : 0.5,
                    transition: 'opacity 0.5s ease',
                    zIndex: 0,
                },
            }}
        >
            <Box sx={{
                position: 'relative',
                zIndex: 1,
                background: hovered
                    ? `linear-gradient(160deg, ${group.gradFrom} 0%, ${group.gradTo} 100%)`
                    : '#080b0f',
                borderRadius: '3px',
                padding: { lg: '32px 26px', md: '28px 22px', sm: '26px 20px', xs: '22px 16px' },
                minHeight: { lg: '360px', md: '340px', sm: 'auto', xs: 'auto' },
                transition: 'background 0.6s ease',
                display: 'flex',
                flexDirection: 'column',
            }}>
                {/* top row: number + icon */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
                    <Typography sx={{
                        fontFamily: '"DM Mono", monospace',
                        fontSize: '13px',
                        color: group.accent,
                        letterSpacing: '0.08em',
                        opacity: 0.8,
                    }}>
                        {group.number}
                    </Typography>
                    <Box sx={{
                        width: '50px',
                        height: '50px',
                        borderRadius: '4px',
                        background: `${group.accent}18`,
                        border: `1px solid ${group.accent}35`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: group.accent,
                        transition: 'all 0.4s ease',
                        transform: hovered ? 'rotate(-6deg) scale(1.08)' : 'rotate(0deg) scale(1)',
                    }}>
                        {group.icon}
                    </Box>
                </Box>

                {/* title + tagline */}
                <Box sx={{ marginBottom: '16px' }}>
                    <Typography sx={{
                        color: '#fff',
                        fontSize: { lg: '20px', md: '19px', sm: '19px', xs: '18px' },
                        fontWeight: 700,
                        letterSpacing: '-0.02em',
                        fontFamily: '"Plus Jakarta Sans", sans-serif',
                        lineHeight: 1.2,
                        marginBottom: '6px',
                    }}>
                        {group.title}
                    </Typography>
                    <Typography sx={{
                        color: group.accent,
                        fontSize: '13px',
                        fontFamily: '"DM Mono", monospace',
                        opacity: 0.85,
                    }}>
                        {group.tagline}
                    </Typography>
                </Box>

                {/* divider */}
                <Box sx={{
                    width: hovered ? '100%' : '32px',
                    height: '1px',
                    background: `linear-gradient(90deg, ${group.accent}80, transparent)`,
                    marginBottom: '18px',
                    transition: 'width 0.5s ease',
                }} />

                {/* skill tags */}
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: '8px', flex: 1, alignContent: 'flex-start' }}>
                    {group.tags.map((tag) => (
                        <Box key={tag} sx={{
                            fontFamily: '"DM Mono", monospace',
                            fontSize: '12px',
                            color: hovered ? 'rgba(255,255,255,0.9)' : '#8a8f98',
                            border: `1px solid ${hovered ? group.accent + '55' : '#ffffff1a'}`,
                            borderRadius: '20px',
                            padding: '5px 12px',
                            transition: 'all 0.4s ease',
                        }}>
                            {tag}
                        </Box>
                    ))}
                </Box>
            </Box>
        </Box>
    );
};

const AIToolPill = ({ tool }) => {
    const [hovered, setHovered] = useState(false);
    return (
        <Box
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            sx={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '14px 20px',
                borderRadius: '6px',
                border: `1px solid ${hovered ? tool.accent + '70' : '#ffffff14'}`,
                background: hovered ? `${tool.accent}12` : 'rgba(255,255,255,0.02)',
                transition: 'all 0.35s ease',
                cursor: 'default',
            }}
        >
            <Box sx={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: tool.accent,
                boxShadow: hovered ? `0 0 10px ${tool.accent}` : 'none',
                transition: 'box-shadow 0.35s ease',
                flexShrink: 0,
            }} />
            <Typography sx={{
                fontFamily: '"Plus Jakarta Sans", sans-serif',
                fontSize: '14px',
                fontWeight: 500,
                color: hovered ? '#fff' : '#c4c8cf',
                transition: 'color 0.35s ease',
                whiteSpace: 'nowrap',
            }}>
                {tool.name}
            </Typography>
        </Box>
    );
};

/* -------------------------------------------------------------
   SECTION HEADING (reused 3x)
------------------------------------------------------------- */

const SectionHeading = ({ eyebrow, first, second, accent }) => (
    <Box sx={{ textAlign: 'center', marginBottom: { lg: '64px', md: '52px', sm: '42px', xs: '36px' } }}>
        <Typography sx={{
            fontFamily: '"DM Mono", monospace',
            fontSize: '12px',
            letterSpacing: '0.2em',
            color: '#555',
            textTransform: 'uppercase',
            marginBottom: '16px',
            display: 'block',
        }}>
            {eyebrow}
        </Typography>

        <Typography variant="h2" sx={{
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontSize: { lg: '48px', md: '40px', sm: '34px', xs: '28px' },
            fontWeight: 700,
            letterSpacing: '-0.03em',
            lineHeight: 1.1,
            marginBottom: '20px',
            color: 'transparent',
            WebkitTextStroke: '1px #de9b7e',
        }}>
            {first}{' '}
            <Box component="span" sx={{ color: 'transparent', WebkitTextStroke: `1px ${accent}` }}>
                {second}
            </Box>
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            {[28, 14, 28].map((w, i) => (
                <Box key={i} sx={{
                    width: `${w}px`,
                    height: '2px',
                    borderRadius: '2px',
                    background: i === 1 ? '#e5997d' : accent,
                }} />
            ))}
        </Box>
    </Box>
);

/* -------------------------------------------------------------
   MAIN EXPORT
------------------------------------------------------------- */

const MyProfile = () => {
    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700&family=DM+Mono:wght@400;500&display=swap');
      `}</style>

            <Box sx={{
                background: '#080b0f',
                padding: { lg: '120px 0', md: '100px 0', sm: '70px 0', xs: '60px 0' },
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                    content: "''",
                    position: 'absolute',
                    top: '-200px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '600px',
                    height: '600px',
                    background: 'radial-gradient(circle, rgba(10,191,142,0.06) 0%, transparent 70%)',
                    pointerEvents: 'none',
                },
            }}>
                <Container maxWidth="xl">

                    {/* ============ SUMMARY ============ */}
                    <SectionHeading eyebrow="Who I Am" first="Professional" second="Summary" accent="#0abf8e" />

                    <Grid2 container spacing={{ lg: 8, md: 6, xs: 4 }} alignItems="center" sx={{ marginBottom: { lg: '120px', md: '90px', sm: '70px', xs: '56px' } }}>
                        <Grid2 size={{ xs: 12, md: 12 }}>
                            <Typography sx={{
                                fontFamily: '"Plus Jakarta Sans", sans-serif',
                                fontWeight: 500,
                                fontSize: { lg: '20px', xs: '16px' },
                                lineHeight: 1.9,
                                color: 'rgba(255,255,255,0.75)',
                                textAlign: 'center',
                            }}>
                                Senior Frontend Developer with <Box component="span" sx={{ color: '#0abf8e', fontWeight: 500 }}>8+ years of experience</Box> designing
                                and developing responsive, pixel-perfect websites and modern user interfaces. Specialized in converting Figma
                                designs into production-ready web applications using HTML5, CSS3, JavaScript, Tailwind CSS, Bootstrap, Material UI,
                                React.js, WordPress (Elementor) and Shopify Liquid. Experienced in React project setup, routing, reusable UI
                                component development, and Shopify theme customization including custom sections, dynamic blocks, and Liquid
                                template modifications. Passionate about creating clean, user-friendly digital experiences while
                                <Box component="span" sx={{ color: '#e5997d', fontWeight: 500 }}> leveraging AI tools</Box> to improve frontend
                                development workflow, productivity, and design quality.
                            </Typography>
                        </Grid2>


                    </Grid2>

                    {/* ============ SKILLS ============ */}
                    <Box sx={{ marginBottom: { lg: '120px', md: '90px', sm: '70px', xs: '56px' } }}>
                        <SectionHeading eyebrow="What I Know" first="Core" second="Skills" accent="#7b6af5" />

                        <Grid2 container spacing={{ lg: 3, md: 2.5, sm: 2, xs: 2 }}>
                            {skillGroups.map((group, i) => (
                                <Grid2 key={group.id} size={{ xs: 12, sm: 6, md: 6, lg: 3 }}>
                                    <SkillCard group={group} index={i} />
                                </Grid2>
                            ))}
                        </Grid2>
                    </Box>

                    {/* ============ AI TOOLS ============ */}
                    <Box>
                        <SectionHeading eyebrow="How I Work Faster" first="AI-Powered" second="Workflow" accent="#4db8d4" />

                        <Box sx={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            justifyContent: 'center',
                            gap: { lg: '14px', xs: '10px' },
                        }}>
                            {aiTools.map((tool) => (
                                <AIToolPill key={tool.name} tool={tool} />
                            ))}
                        </Box>
                    </Box>

                </Container>
            </Box>
        </>
    );
};

export default MyProfile;