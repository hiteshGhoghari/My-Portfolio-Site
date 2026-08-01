import React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import WorkspacePremium from '@mui/icons-material/WorkspacePremium';
import profileImg from '../../assets/image/hitesh.png';

const accentCyan = '#07B4BB';
const accentEmerald = '#0abf8e';
const accentCoral = '#e5997d';

const glassBg = 'rgba(255, 255, 255, 0.03)';
const glassBorder = '1px solid rgba(255, 255, 255, 0.08)';

const ProfilePhoto = ({ showBadges = true, maxWidth = '440px' }) => {
    return (
        <Box sx={{ position: 'relative', maxWidth, mx: 'auto' }}>
            {/* Decorative Frame Glow */}
            <Box
                sx={{
                    position: 'absolute',
                    inset: -12,
                    borderRadius: '24px',
                    background: `linear-gradient(135deg, ${accentCyan}, ${accentCoral})`,
                    opacity: 0.25,
                    filter: 'blur(15px)',
                    transition: 'all 0.5s ease',
                }}
            />

            {/* Profile Image Container */}
            <Box
                sx={{
                    position: 'relative',
                    borderRadius: '20px',
                    overflow: 'hidden',
                    border: glassBorder,
                    background: glassBg,
                    boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                }}
            >
                <Box
                    component="img"
                    src={profileImg}
                    alt="Hitesh Ghoghari"
                    sx={{
                        width: '100%',
                        height: 'auto',
                        display: 'block',
                        objectFit: 'cover',
                        transition: 'transform 0.5s ease',
                        '&:hover': {
                            transform: 'scale(1.03)',
                        },
                    }}
                />
            </Box>

            {showBadges && (
                <>
                    {/* Floating Badge 1 */}
                    <Paper
                        className="badge-up"
                        sx={{
                            position: 'absolute',
                            top: { xs: -4, sm: 24 },
                            right: { xs: 0, sm: -20 },
                            background: 'rgba(15, 23, 42, 0.85)',
                            backdropFilter: 'blur(12px)',
                            border: '1px solid rgba(7, 180, 187, 0.3)',
                            borderRadius: '12px',
                            px: 2,
                            py: 1,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1.5,
                            boxShadow: '0 10px 25px rgba(0,0,0,0.4)',
                        }}
                    >
                        <WorkspacePremium sx={{ color: accentCyan }} />
                        <Box>
                            <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#fff', fontSize: '13px', lineHeight: 1.2 }}>
                                Frontend Developer
                            </Typography>
                        </Box>
                    </Paper>

                    {/* Floating Badge 2 */}
                    <Paper
                        className="badge-down"
                        sx={{
                            position: 'absolute',
                            bottom: { xs: -10, sm: 24 },
                            left: { xs: 0, sm: -20 },
                            background: 'rgba(15, 23, 42, 0.85)',
                            backdropFilter: 'blur(12px)',
                            border: '1px solid rgba(229, 153, 125, 0.3)',
                            borderRadius: '12px',
                            px: 2,
                            py: 1,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1.5,
                            boxShadow: '0 10px 25px rgba(0,0,0,0.4)',
                        }}
                    >
                        <Box sx={{ width: 10, height: 10, borderRadius: '50%', background: accentEmerald }} />
                        <Box>
                            <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#fff', fontSize: '13px', lineHeight: 1.2 }}>
                                8+ Years Experience
                            </Typography>
                        </Box>
                    </Paper>
                </>
            )}
        </Box>
    );
};

export default ProfilePhoto;
