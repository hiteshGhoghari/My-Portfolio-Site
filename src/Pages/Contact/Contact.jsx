import React, { useState, useEffect } from 'react'
import { Box, Container, Button, Grid2, Link, Typography, TextField } from '@mui/material'
import CallMadeRoundedIcon from '@mui/icons-material/CallMadeRounded'
import EmailIcon from '@mui/icons-material/Email'
import PhoneIcon from '@mui/icons-material/Phone'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import LinkedinIcon from '../../assets/image/linkedin.svg'
import InstagramIcon from '../../assets/image/instagram.svg'
import FacebookIcon from '../../assets/image/facebook.svg'
import emailjs from "@emailjs/browser"

const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        subject: "",
        email: "",
        phone: "",
        message: "",
    })
    const [errors, setErrors] = useState({})
    const [loading, setLoading] = useState(false)
    const [particlePositions, setParticlePositions] = useState([])

    // Generate random particles matching home page styles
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

    // Handle input change
    const handleChange = (e) => {
        const { name, value } = e.target
        if (name === 'phone') {
            let val = value
            val = val.replace(/[^\d+]/g, '')
            if (val.includes('+')) {
                val = '+' + val.replace(/\+/g, '')
            }
            const digits = val.replace(/\D/g, '')
            if (digits.length > 15) {
                val = val.startsWith('+')
                    ? '+' + digits.slice(0, 15)
                    : digits.slice(0, 15)
            }
            setFormData(prev => ({
                ...prev,
                phone: val,
            }))
            if (val.length > 0) {
                setErrors(prev => ({ ...prev, phone: '' }))
            }
            return
        }
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }))
        if (value.trim()) {
            setErrors(prev => ({ ...prev, [name]: '' }))
        }
    }

    const validateForm = () => {
        let tempErrors = {}
        if (!formData.name.trim()) {
            tempErrors.name = "Name is required"
        }
        if (!formData.subject.trim()) {
            tempErrors.subject = "Subject is required"
        }
        if (!formData.email.trim()) {
            tempErrors.email = "Email is required"
        } else if (
            !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
        ) {
            tempErrors.email = "Enter a valid email address"
        }
        if (!formData.phone.trim()) {
            tempErrors.phone = "Phone number is required"
        } else if (!/^[0-9+\-\s]{8,15}$/.test(formData.phone)) {
            tempErrors.phone = "Enter a valid phone number"
        }
        if (!formData.message.trim()) {
            tempErrors.message = "Message is required"
        }
        setErrors(tempErrors)
        return Object.keys(tempErrors).length === 0
    }

    // Submit form
    const handleSubmit = (e) => {
        e.preventDefault()
        if (!validateForm()) {
            return
        }
        setLoading(true)
        emailjs
            .send(
                "service_r0k0nuo",
                "template_45x21o1",
                {
                    name: formData.name,
                    subject: formData.subject,
                    email: formData.email,
                    phone: formData.phone,
                    message: formData.message,
                },
                "QEXNybz-zt3Ix4ane"
            )
            .then(() => {
                alert("Message sent successfully!")
                setFormData({
                    name: "",
                    subject: "",
                    email: "",
                    phone: "",
                    message: "",
                })
                setErrors({})
                setLoading(false)
            })
            .catch((error) => {
                console.error(error)
                alert("Failed to send message!")
                setLoading(false)
            })
    }

    const socialLinks = [
        { name: 'LinkedIn', icon: LinkedinIcon, url: 'https://www.linkedin.com/in/hitesh-ghoghari-97b497135' },
        { name: 'Instagram', icon: InstagramIcon, url: 'https://instagram.com' },
        { name: 'Facebook', icon: FacebookIcon, url: 'https://facebook.com' }
    ]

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

            {/* Background glowing shape */}
            <Box className="morph-shape" sx={{
                position: 'absolute',
                top: '15%',
                left: '-5%',
                width: '300px',
                height: '300px',
                background: 'linear-gradient(45deg, rgba(10,191,142,0.08), rgba(229,153,125,0.08))',
                filter: 'blur(65px)',
                zIndex: 0,
            }} />
            <Box className="morph-shape" sx={{
                position: 'absolute',
                bottom: '10%',
                right: '-5%',
                width: '350px',
                height: '350px',
                background: 'linear-gradient(135deg, rgba(124,58,237,0.08), rgba(10,191,142,0.08))',
                filter: 'blur(75px)',
                zIndex: 0,
            }} />

            <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
                {/* Page title and description */}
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
                        Get In Touch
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
                        Let's{' '}
                        <Box component="span" sx={{
                            position: 'relative',
                            color: 'transparent',
                            WebkitTextStroke: '1px #0abf8e',
                        }}>
                            Work Together!
                        </Box>
                    </Typography>

                    <Typography sx={{
                        fontFamily: '"Plus Jakarta Sans", sans-serif',
                        fontSize: { lg: '18px', md: '16px', sm: '15px' },
                        color: 'rgba(255, 255, 255, 0.7)',
                        maxWidth: '600px',
                        mx: 'auto',
                        lineHeight: 1.6,
                    }}>
                        Have a project in mind, looking to hire, or just want to connect? Send a message and let's bring your ideas to life.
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

                {/* Main Content Grid */}
                <Grid2 container spacing={{ lg: 6, md: 4, sm: 4, xs: 4 }}>
                    {/* Left Column: Info Cards & Map */}
                    <Grid2 size={{ xs: 12, md: 5 }}>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                            {/* Location Card */}
                            <Box className="glass-card hero-scale-in" sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 2.5,
                                borderRadius: '16px',
                                p: { lg: 3.5, md: 3, xs: 2.5 },
                                transition: 'all 0.3s ease',
                                '&:hover': {
                                    background: 'rgba(255, 255, 255, 0.06)',
                                    transform: 'translateY(-3px)',
                                    border: '1px solid rgba(229, 153, 125, 0.3)',
                                }
                            }}>
                                <Box sx={{
                                    width: 50,
                                    height: 50,
                                    borderRadius: '12px',
                                    background: 'rgba(229, 153, 125, 0.1)',
                                    border: '1px solid rgba(229, 153, 125, 0.2)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: '#e5997d',
                                    flexShrink: 0
                                }}>
                                    <LocationOnIcon sx={{ fontSize: 26 }} />
                                </Box>
                                <Box>
                                    <Typography sx={{
                                        fontFamily: '"Plus Jakarta Sans", sans-serif',
                                        fontSize: '13px',
                                        color: 'rgba(255, 255, 255, 0.5)',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.1em',
                                        mb: 0.5
                                    }}>
                                        Location
                                    </Typography>
                                    <Typography sx={{
                                        fontFamily: '"Plus Jakarta Sans", sans-serif',
                                        fontSize: '16px',
                                        fontWeight: 600,
                                        color: '#fff'
                                    }}>
                                        Surat, Gujarat, India
                                    </Typography>
                                </Box>
                            </Box>

                            {/* Email Card */}
                            <Box className="glass-card hero-scale-in" sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 2.5,
                                borderRadius: '16px',
                                p: { lg: 3.5, md: 3, xs: 2.5 },
                                transition: 'all 0.3s ease',
                                '&:hover': {
                                    background: 'rgba(255, 255, 255, 0.06)',
                                    transform: 'translateY(-3px)',
                                    border: '1px solid rgba(10, 191, 142, 0.3)',
                                }
                            }}>
                                <Box sx={{
                                    width: 50,
                                    height: 50,
                                    borderRadius: '12px',
                                    background: 'rgba(10, 191, 142, 0.1)',
                                    border: '1px solid rgba(10, 191, 142, 0.2)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: '#0abf8e',
                                    flexShrink: 0
                                }}>
                                    <EmailIcon sx={{ fontSize: 26 }} />
                                </Box>
                                <Box>
                                    <Typography sx={{
                                        fontFamily: '"Plus Jakarta Sans", sans-serif',
                                        fontSize: '13px',
                                        color: 'rgba(255, 255, 255, 0.5)',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.1em',
                                        mb: 0.5
                                    }}>
                                        Email
                                    </Typography>
                                    <Link href="mailto:hitesh.ghoghari007@gmail.com" sx={{
                                        fontFamily: '"Plus Jakarta Sans", sans-serif',
                                        fontSize: '16px',
                                        fontWeight: 600,
                                        color: '#fff',
                                        textDecoration: 'none',
                                        transition: 'color 0.2s',
                                        '&:hover': { color: '#0abf8e' }
                                    }}>
                                        hitesh.ghoghari007@gmail.com
                                    </Link>
                                </Box>
                            </Box>

                            {/* Phone Card */}
                            <Box className="glass-card hero-scale-in" sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 2.5,
                                borderRadius: '16px',
                                p: { lg: 3.5, md: 3, xs: 2.5 },
                                transition: 'all 0.3s ease',
                                '&:hover': {
                                    background: 'rgba(255, 255, 255, 0.06)',
                                    transform: 'translateY(-3px)',
                                    border: '1px solid rgba(124, 58, 237, 0.3)',
                                }
                            }}>
                                <Box sx={{
                                    width: 50,
                                    height: 50,
                                    borderRadius: '12px',
                                    background: 'rgba(124, 58, 237, 0.1)',
                                    border: '1px solid rgba(124, 58, 237, 0.2)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: '#7c3aed',
                                    flexShrink: 0
                                }}>
                                    <PhoneIcon sx={{ fontSize: 26 }} />
                                </Box>
                                <Box>
                                    <Typography sx={{
                                        fontFamily: '"Plus Jakarta Sans", sans-serif',
                                        fontSize: '13px',
                                        color: 'rgba(255, 255, 255, 0.5)',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.1em',
                                        mb: 0.5
                                    }}>
                                        Phone
                                    </Typography>
                                    <Link href="tel:+(91) 8530 309 370" sx={{
                                        fontFamily: '"Plus Jakarta Sans", sans-serif',
                                        fontSize: '16px',
                                        fontWeight: 600,
                                        color: '#fff',
                                        textDecoration: 'none',
                                        transition: 'color 0.2s',
                                        '&:hover': { color: '#7c3aed' }
                                    }}>
                                        +(91) 8530 309 370
                                    </Link>
                                </Box>
                            </Box>

                            {/* Google Map Section */}
                            <Box className="hero-scale-in" sx={{
                                borderRadius: '16px',
                                overflow: 'hidden',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                                height: '300px',
                                width: '100%',
                                position: 'relative',
                                display: 'block',
                                transition: 'all 0.3s ease',
                                '&:hover': {
                                    border: '1px solid rgba(10, 191, 142, 0.3)',
                                },
                                '& iframe': {
                                    width: '100%',
                                    height: '100%',
                                    border: 'none',
                                    filter: 'grayscale(1) invert(0.92) contrast(1.1) brightness(0.95)',
                                }
                            }}>
                                <iframe
                                    title="Surat, Gujarat, India Map"
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119066.41709425442!2d72.7311145118779!3d21.15946252988358!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04e59411d1563%3A0xfe4558290938b042!2sSurat%2C%20Gujarat%2C%20India!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                />
                            </Box>
                        </Box>
                    </Grid2>

                    {/* Right Column: Contact Form */}
                    <Grid2 size={{ xs: 12, md: 7 }} id="contact">
                        <Box className="glass-card hero-scale-in" sx={{
                            borderRadius: '16px',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            p: { lg: 5, md: 4, sm: 4, xs: 3 },
                            background: 'rgba(255, 255, 255, 0.02)',
                            backdropFilter: 'blur(10px)',
                            transition: 'all 0.3s ease',
                            '&:hover': {
                                border: '1px solid rgba(229, 153, 125, 0.3)',
                                background: 'rgba(255, 255, 255, 0.03)',
                            },
                            '& .MuiFormLabel-root': {
                                color: 'rgba(255, 255, 255, 0.7)',
                                fontFamily: '"Plus Jakarta Sans", sans-serif',
                                fontSize: '14px',
                                fontWeight: 500,
                                '&.Mui-focused': {
                                    color: '#e5997d',
                                },
                            },
                            '& .MuiInputBase-root': {
                                background: 'rgba(255, 255, 255, 0.02)',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                                borderRadius: '12px',
                                '&:after': { display: 'none' },
                                '&:before': { display: 'none' },
                                '&:hover': {
                                    border: '1px solid rgba(229, 153, 125, 0.3)',
                                },
                                '& .MuiInputBase-input': {
                                    color: 'rgba(255, 255, 255, 0.8)',
                                    fontFamily: '"Plus Jakarta Sans", sans-serif',
                                    fontSize: '15px',
                                    padding: '16px 14px',
                                },
                            },
                            '& .MuiFilledInput-root': {
                                backgroundColor: 'rgba(255, 255, 255, 0.02)',
                                borderRadius: '12px',
                                '&:hover': {
                                    backgroundColor: 'rgba(255, 255, 255, 0.03)',
                                    border: '1px solid rgba(229, 153, 125, 0.3)',
                                },
                                '&.Mui-focused': {
                                    backgroundColor: 'rgba(255, 255, 255, 0.03)',
                                    border: '1px solid rgba(229, 153, 125, 0.5)',
                                },
                                '& input': {
                                    color: 'rgba(255, 255, 255, 0.8)',
                                    fontFamily: '"Plus Jakarta Sans", sans-serif',
                                    fontSize: '15px',
                                    padding: '16px 14px',
                                    '&:-webkit-autofill': {
                                        WebkitBoxShadow: '0 0 0 1000px rgba(255, 255, 255, 0.02) inset',
                                        WebkitTextFillColor: 'rgba(255, 255, 255, 0.8)',
                                        transition: 'background-color 5000s ease-in-out 0s',
                                    },
                                },
                            },
                            '& .MuiFormHelperText-root': {
                                color: '#e5997d',
                                fontFamily: '"Plus Jakarta Sans", sans-serif',
                                fontSize: '12px',
                                marginInline: '0',
                                marginTop: '4px',
                            },
                        }}>
                            <Typography variant="h3" sx={{
                                fontFamily: '"Plus Jakarta Sans", sans-serif',
                                fontSize: { lg: '28px', md: '24px', xs: '20px' },
                                fontWeight: 700,
                                color: '#fff',
                                mb: 4
                            }}>
                                Send Me A Message
                            </Typography>

                            <Grid2 container spacing={3}>
                                {/* Name */}
                                <Grid2 size={{ xs: 12, sm: 6 }}>
                                    <TextField
                                        fullWidth
                                        label="Name"
                                        variant="filled"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        error={!!errors.name}
                                        helperText={errors.name}
                                    />
                                </Grid2>

                                {/* Subject */}
                                <Grid2 size={{ xs: 12, sm: 6 }}>
                                    <TextField
                                        fullWidth
                                        label="Subject"
                                        variant="filled"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        error={!!errors.subject}
                                        helperText={errors.subject}
                                    />
                                </Grid2>

                                {/* Email */}
                                <Grid2 size={{ xs: 12, sm: 6 }}>
                                    <TextField
                                        fullWidth
                                        label="Email"
                                        variant="filled"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        error={!!errors.email}
                                        helperText={errors.email}
                                    />
                                </Grid2>

                                {/* Phone */}
                                <Grid2 size={{ xs: 12, sm: 6 }}>
                                    <TextField
                                        fullWidth
                                        label="Phone"
                                        variant="filled"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        error={!!errors.phone}
                                        helperText={errors.phone}
                                        type="tel"
                                        inputProps={{
                                            inputMode: 'numeric',
                                            pattern: '[0-9]*',
                                        }}
                                        sx={{
                                            '& input': {
                                                '&::-webkit-outer-spin-button, &::-webkit-inner-spin-button': {
                                                    WebkitAppearance: 'none',
                                                    margin: 0,
                                                },
                                                MozAppearance: 'textfield',
                                            },
                                        }}
                                    />
                                </Grid2>

                                {/* Message */}
                                <Grid2 size={{ xs: 12 }}>
                                    <TextField
                                        fullWidth
                                        multiline
                                        rows={6}
                                        label="Message..."
                                        variant="filled"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        error={!!errors.message}
                                        helperText={errors.message}
                                    />
                                </Grid2>

                                {/* Submit Button */}
                                <Grid2 size={{ xs: 12 }}>
                                    <Box sx={{ mt: 2 }}>
                                        <Button
                                            onClick={handleSubmit}
                                            disabled={loading}
                                            sx={{
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: 1,
                                                px: 4,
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
                                                minWidth: '180px',
                                                boxShadow: '0 4px 20px rgba(229, 153, 125, 0.3)',
                                                '&:hover': {
                                                    transform: 'translateY(-2px)',
                                                    boxShadow: '0 8px 30px rgba(229, 153, 125, 0.4)',
                                                    background: 'linear-gradient(135deg, #e8a68a, #d17d5f)',
                                                },
                                                '&.Mui-disabled': {
                                                    background: 'rgba(255, 255, 255, 0.1)',
                                                    color: 'rgba(255, 255, 255, 0.4)',
                                                    boxShadow: 'none',
                                                },
                                            }}
                                        >
                                            {loading ? "Sending..." : "Send Message"}
                                            {!loading && <CallMadeRoundedIcon sx={{ fontSize: 16, ml: 1 }} />}
                                        </Button>
                                    </Box>
                                </Grid2>
                            </Grid2>
                        </Box>
                    </Grid2>
                </Grid2>
            </Container>
        </Box>
    )
}

export default Contact