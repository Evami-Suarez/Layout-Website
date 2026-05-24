// Layouts Dataset for Layout Hub
window.LAYOUTS_DATA = [
  {
    id: "sticky-nav",
    title: "Sticky Navigation with Search",
    category: "navigation",
    description: "A sleek, modern header featuring a brand logo, layout links, centered responsive search input, and profile controls. Sticks to the top of the viewport on scroll with a translucent backdrop filter effect.",
    tags: ["Sticky", "Clean", "Search", "Responsive"],
    mockupType: "header",
    code: {
      "html-tailwind": `<!-- Sticky Navigation Bar -->
<header class="sticky top-0 z-50 w-full bg-slate-900/80 backdrop-blur-md border-b border-slate-800 px-6 py-4 flex items-center justify-between">
  <!-- Logo -->
  <div class="flex items-center gap-2">
    <div class="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold">L</div>
    <span class="text-white font-semibold text-lg">LayoutFlow</span>
  </div>

  <!-- Centered Navigation Links (Hidden on Mobile) -->
  <nav class="hidden md:flex items-center gap-6">
    <a href="#" class="text-indigo-400 font-medium text-sm transition-colors">Home</a>
    <a href="#" class="text-slate-300 hover:text-white font-medium text-sm transition-colors">Features</a>
    <a href="#" class="text-slate-300 hover:text-white font-medium text-sm transition-colors">Pricing</a>
    <a href="#" class="text-slate-300 hover:text-white font-medium text-sm transition-colors">Docs</a>
  </nav>

  <!-- Search & Profile -->
  <div class="flex items-center gap-4">
    <!-- Search Bar (Hidden on Mobile) -->
    <div class="relative hidden sm:block">
      <input type="text" placeholder="Search layouts..." class="w-48 focus:w-64 bg-slate-800 border border-slate-700 text-white rounded-full py-1.5 pl-8 pr-4 text-xs transition-all focus:outline-none focus:border-indigo-500" />
      <svg class="w-4 h-4 text-slate-500 absolute left-3 top-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
    </div>

    <!-- Action Button -->
    <button class="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-4 py-2 rounded-full transition-all">Get Started</button>
  </div>
</header>`,

      "react-tailwind": `import React, { useState } from 'react';
import { Search, Menu, X, ArrowRight } from 'lucide-react';

export default function StickyNavbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-slate-900/80 backdrop-blur-md border-b border-slate-800 px-6 py-4 flex items-center justify-between">
      {/* Brand */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold">L</div>
        <span className="text-white font-semibold text-lg">LayoutFlow</span>
      </div>

      {/* Nav Links */}
      <nav className="hidden md:flex items-center gap-6">
        <a href="#" className="text-indigo-400 font-medium text-sm">Home</a>
        <a href="#" className="text-slate-300 hover:text-white font-medium text-sm transition-colors">Features</a>
        <a href="#" className="text-slate-300 hover:text-white font-medium text-sm transition-colors">Pricing</a>
        <a href="#" className="text-slate-300 hover:text-white font-medium text-sm transition-colors">Docs</a>
      </nav>

      {/* Actions */}
      <div className="flex items-center gap-4">
        <div className="relative hidden sm:block">
          <input 
            type="text" 
            placeholder="Search..." 
            className="w-48 focus:w-64 bg-slate-800 border border-slate-700 text-white rounded-full py-1.5 pl-8 pr-4 text-xs transition-all focus:outline-none focus:border-indigo-500"
          />
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2" />
        </div>
        
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-4 py-2 rounded-full transition-all flex items-center gap-1">
          Start <ArrowRight className="w-3.5 h-3.5" />
        </button>

        {/* Mobile menu trigger */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-slate-400 hover:text-white">
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
    </header>
  );
}`,

      "bootstrap": `<!-- Sticky Bootstrap 5 Navbar -->
<nav class="navbar navbar-expand-md navbar-dark bg-dark sticky-top border-bottom border-secondary py-3">
  <div class="container-fluid px-4">
    <!-- Logo -->
    <a class="navbar-brand d-flex align-items-center gap-2" href="#">
      <span class="badge bg-primary fs-6 p-2 rounded">L</span>
      <span class="fw-semibold">LayoutFlow</span>
    </a>

    <!-- Hamburger menu -->
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent" aria-controls="navbarContent" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>

    <!-- Nav Items & Search -->
    <div class="collapse navbar-collapse" id="navbarContent">
      <ul class="navbar-nav me-auto mb-2 mb-md-0 ms-md-4 gap-2">
        <li class="nav-item">
          <a class="nav-link active text-primary" aria-current="page" href="#">Home</a>
        </li>
        <li class="nav-item">
          <a class="nav-link text-light-50" href="#">Features</a>
        </li>
        <li class="nav-item">
          <a class="nav-link text-light-50" href="#">Pricing</a>
        </li>
        <li class="nav-item">
          <a class="nav-link text-light-50" href="#">Docs</a>
        </li>
      </ul>
      
      <form class="d-flex align-items-center gap-3">
        <div class="position-relative d-none d-sm-block">
          <input class="form-control bg-secondary text-white rounded-pill px-4 py-1.5 border-secondary" type="search" placeholder="Search..." aria-label="Search" style="font-size: 0.8rem; width: 200px;">
        </div>
        <button class="btn btn-primary rounded-pill px-4 text-xs font-semibold py-2" type="submit" style="font-size: 0.8rem;">Get Started</button>
      </form>
    </div>
  </div>
</nav>`,

      "react-mui": `import React from 'react';
import { AppBar, Toolbar, Typography, Button, InputBase, Box, Avatar } from '@mui/material';
import { styled, alpha } from '@mui/material/styles';
import SearchIcon from '@mui/icons-material/Search';

const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: '20px',
  backgroundColor: alpha(theme.palette.common.white, 0.08),
  '&:hover': {
    backgroundColor: alpha(theme.palette.common.white, 0.12),
  },
  marginRight: theme.spacing(2),
  width: '180px',
  transition: 'width 0.3s',
  '&:focus-within': {
    width: '240px',
  }
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#64748b'
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  paddingLeft: \`calc(1em + \${theme.spacing(4)})\`,
  fontSize: '0.8rem',
  paddingTop: theme.spacing(0.75),
  paddingBottom: theme.spacing(0.75),
}));

export default function StickyNavbarMUI() {
  return (
    <AppBar position="sticky" sx={{ bgcolor: 'rgba(9, 13, 22, 0.8)', backdropFilter: 'blur(10px)', borderBottom: '1px solid rgba(255,255,255,0.08)', boxShadow: 'none' }}>
      <Toolbar sx={{ justifyContent: 'space-between', px: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Avatar sx={{ bgcolor: '#6366f1', width: 32, height: 32, fontWeight: 'bold', fontSize: '1rem', borderRadius: 1.5 }}>L</Avatar>
          <Typography variant="h6" sx={{ fontWeight: 700, letterSpacing: -0.5 }}>LayoutFlow</Typography>
        </Box>

        <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 3 }}>
          <Button sx={{ color: '#818cf8', fontWeight: 600, fontSize: '0.85rem' }}>Home</Button>
          <Button sx={{ color: '#94a3b8', fontWeight: 500, fontSize: '0.85rem', '&:hover': { color: '#fff' } }}>Features</Button>
          <Button sx={{ color: '#94a3b8', fontWeight: 500, fontSize: '0.85rem', '&:hover': { color: '#fff' } }}>Pricing</Button>
          <Button sx={{ color: '#94a3b8', fontWeight: 500, fontSize: '0.85rem', '&:hover': { color: '#fff' } }}>Docs</Button>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Search>
            <SearchIconWrapper><SearchIcon fontSize="small" /></SearchIconWrapper>
            <StyledInputBase placeholder="Search..." inputProps={{ 'aria-label': 'search' }} />
          </Search>
          <Button variant="contained" sx={{ bgcolor: '#6366f1', hover: { bgcolor: '#4f46e5' }, borderRadius: '20px', textTransform: 'none', px: 3, py: 0.75, fontSize: '0.8rem', fontWeight: 600 }}>
            Get Started
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}`,

      "react-shadcn": `import React from "react"
import { Search, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from "@/components/ui/navigation-menu"

export default function StickyNavbarShadcn() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold">L</div>
        <span className="font-semibold text-lg tracking-tight">LayoutFlow</span>
      </div>

      <NavigationMenu className="hidden md:flex">
        <NavigationMenuList className="gap-6">
          <NavigationMenuItem>
            <NavigationMenuLink className="text-sm font-medium text-primary">Home</NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Features</NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Pricing</NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Docs</NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>

      <div className="flex items-center gap-4">
        <div className="relative hidden sm:block max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input type="search" placeholder="Search..." className="pl-8 w-[200px] lg:w-[300px] h-9 rounded-full bg-muted" />
        </div>
        <Button size="sm" className="rounded-full flex items-center gap-1">
          Get Started <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </header>
  )
}`
    }
  },
  {
    id: "split-hero",
    title: "Split-Screen Banner Hero",
    category: "hero",
    description: "An elegant, conversion-focused split landing section. The left column details main value pitches, badges, CTAs, and customer satisfaction proofs, while the right highlights feature illustrations/graphics.",
    tags: ["Landing Page", "Hero", "Split-Screen", "CTAs"],
    mockupType: "hero",
    code: {
      "html-tailwind": `<!-- Split Screen Hero Section -->
<section class="w-full bg-slate-950 px-6 py-20 lg:py-32 grid lg:grid-cols-2 gap-12 items-center">
  <!-- Text Column -->
  <div class="space-y-6 max-w-xl">
    <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
      ⚡ Version 2.0 Launching
    </span>
    
    <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
      Build beautiful sites <span class="text-teal-400">10x faster</span>
    </h1>
    
    <p class="text-slate-400 text-lg">
      Stop starting from absolute scratch. Browse through dozens of responsive design layouts, copy snippets instantly, and glue them into your production environment.
    </p>

    <!-- CTAs -->
    <div class="flex flex-wrap gap-4 pt-4">
      <button class="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-lg transition-all shadow-lg shadow-indigo-600/30">
        Browse Library
      </button>
      <button class="bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 font-semibold px-6 py-3 rounded-lg transition-all">
        Read documentation
      </button>
    </div>

    <!-- Stats/Reviews -->
    <div class="border-t border-slate-900 pt-8 flex gap-8">
      <div>
        <p class="text-2xl font-bold text-white">45k+</p>
        <p class="text-xs text-slate-500">Active Developers</p>
      </div>
      <div>
        <p class="text-2xl font-bold text-white">99.8%</p>
        <p class="text-xs text-slate-500">Satisfaction Rate</p>
      </div>
    </div>
  </div>

  <!-- Visual Column -->
  <div class="relative w-full aspect-video bg-slate-900 rounded-2xl border border-slate-800 flex items-center justify-center p-6 shadow-2xl">
    <div class="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px] rounded-2xl"></div>
    <div class="relative z-10 text-center space-y-4">
      <!-- Layout mock mockup graphic -->
      <div class="w-64 h-36 bg-slate-900 border border-slate-800 rounded-lg p-3 mx-auto shadow-xl flex flex-col gap-2">
        <div class="flex items-center gap-1.5"><div class="w-3 h-3 bg-red-500 rounded-full"></div><div class="w-3 h-3 bg-yellow-500 rounded-full"></div><div class="w-3 h-3 bg-green-500 rounded-full"></div></div>
        <div class="w-full h-4 bg-slate-800 rounded"></div>
        <div class="grid grid-cols-3 gap-2 flex-1">
          <div class="bg-slate-800/50 rounded"></div>
          <div class="bg-slate-800/50 rounded col-span-2"></div>
        </div>
      </div>
      <p class="text-xs font-mono text-indigo-400">Interactive preview engine loaded</p>
    </div>
  </div>
</section>`,

      "react-tailwind": `import React from 'react';
import { ArrowRight, Star, ArrowUpRight } from 'lucide-react';

export default function SplitHero() {
  return (
    <section className="w-full bg-slate-950 px-6 py-20 lg:py-32 grid lg:grid-cols-2 gap-12 items-center">
      {/* Description Column */}
      <div className="space-y-6 max-w-xl">
        <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-ping"></span>
          Active library beta
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
          Accelerate your styling with <span className="text-teal-400">ready componentry</span>
        </h1>

        <p className="text-slate-400 text-lg">
          Zero build steps, responsive out of the box, and structured code snippets. Simply click to copy your favorite layout template and make it yours.
        </p>

        <div className="flex flex-wrap gap-4 pt-4">
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-lg transition-all flex items-center gap-2 shadow-lg shadow-indigo-600/30">
            Browse Components <ArrowRight className="w-4 h-4" />
          </button>
          <button className="bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 font-semibold px-6 py-3 rounded-lg transition-all flex items-center gap-1.5">
            Documentation <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Social Proof */}
        <div className="border-t border-slate-900 pt-8 flex items-center gap-6">
          <div className="flex -space-x-2">
            <div className="w-8 h-8 rounded-full bg-indigo-500 border-2 border-slate-950 flex items-center justify-center text-[10px] font-bold text-white">JD</div>
            <div className="w-8 h-8 rounded-full bg-purple-500 border-2 border-slate-950 flex items-center justify-center text-[10px] font-bold text-white">MK</div>
            <div className="w-8 h-8 rounded-full bg-emerald-500 border-2 border-slate-950 flex items-center justify-center text-[10px] font-bold text-white">SL</div>
          </div>
          <div className="text-xs text-slate-500">
            <div className="flex text-amber-500"><Star className="w-3 h-3 fill-current"/><Star className="w-3 h-3 fill-current"/><Star className="w-3 h-3 fill-current"/><Star className="w-3 h-3 fill-current"/><Star className="w-3 h-3 fill-current"/></div>
            <span>Trusted by 2,000+ developers</span>
          </div>
        </div>
      </div>

      {/* Mock Illustration Column */}
      <div className="relative w-full aspect-video bg-slate-900 rounded-2xl border border-slate-800 flex items-center justify-center p-6 shadow-2xl">
        <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px] rounded-2xl"></div>
        <div className="relative z-10 text-center space-y-4">
          <div className="w-64 h-36 bg-slate-900 border border-slate-800 rounded-lg p-3 mx-auto shadow-xl flex flex-col gap-2">
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 bg-red-500 rounded-full"></div><div class="w-3 h-3 bg-yellow-500 rounded-full"></div><div className="w-3 h-3 bg-green-500 rounded-full"></div></div>
            <div className="w-full h-4 bg-slate-800 rounded"></div>
            <div className="grid grid-cols-3 gap-2 flex-1">
              <div className="bg-slate-800/50 rounded"></div>
              <div className="bg-slate-800/50 rounded col-span-2"></div>
            </div>
          </div>
          <p className="text-xs font-mono text-indigo-400">Interactive live sandbox frame</p>
        </div>
      </div>
    </section>
  );
}`,

      "bootstrap": `<!-- Split Screen Bootstrap 5 Hero Section -->
<section class="bg-dark text-white py-5 px-4" style="min-height: 80vh; display: flex; align-items: center;">
  <div class="container">
    <div class="row align-items-center g-5">
      <!-- Text Col -->
      <div class="col-lg-6">
        <span class="badge bg-primary bg-opacity-10 text-primary border border-primary border-opacity-20 px-3 py-2 rounded-pill mb-3" style="font-size: 0.8rem;">
          ⚡ Version 2.0 Launching
        </span>
        <h1 class="display-4 fw-bold mb-3">
          Build beautiful sites <span class="text-primary">10x faster</span>
        </h1>
        <p class="lead text-secondary mb-4" style="font-size: 1.1rem;">
          Stop starting from absolute scratch. Browse through dozens of responsive design layouts, copy snippets instantly, and glue them into your production environment.
        </p>
        
        <div class="d-flex flex-wrap gap-3">
          <button class="btn btn-primary btn-lg px-4 py-3" style="font-size: 0.95rem; font-weight: 600;">Browse Library</button>
          <button class="btn btn-outline-secondary btn-lg px-4 py-3 text-white border-secondary" style="font-size: 0.95rem; font-weight: 600;">Read documentation</button>
        </div>

        <hr class="my-5 border-secondary">
        <div class="d-flex gap-5">
          <div>
            <h4 class="fw-bold mb-0">45k+</h4>
            <small class="text-secondary">Active Developers</small>
          </div>
          <div>
            <h4 class="fw-bold mb-0">99.8%</h4>
            <small class="text-secondary">Satisfaction Rate</small>
          </div>
        </div>
      </div>

      <!-- Graphic Col -->
      <div class="col-lg-6">
        <div class="p-5 rounded-4 border border-secondary" style="background: #212529;">
          <div class="bg-dark p-3 rounded border border-secondary shadow-lg mx-auto" style="max-width: 400px;">
            <div class="d-flex gap-1.5 mb-3">
              <span class="badge bg-danger rounded-circle p-1" style="width: 8px; height: 8px;"></span>
              <span class="badge bg-warning rounded-circle p-1" style="width: 8px; height: 8px;"></span>
              <span class="badge bg-success rounded-circle p-1" style="width: 8px; height: 8px;"></span>
            </div>
            <div class="w-100 bg-secondary rounded mb-2" style="height: 15px;"></div>
            <div class="row g-2">
              <div class="col-4"><div class="bg-secondary rounded" style="height: 60px;"></div></div>
              <div class="col-8"><div class="bg-secondary rounded" style="height: 60px;"></div></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>`,

      "react-mui": `import React from 'react';
import { Box, Container, Grid, Typography, Button, Chip, Stack } from '@mui/material';
import SpeedIcon from '@mui/icons-material/Speed';

export default function SplitHeroMUI() {
  return (
    <Box sx={{ bgcolor: '#020617', color: '#fff', py: { xs: 10, md: 15 }, px: 3 }}>
      <Container maxWidth="lg">
        <Grid container spacing={8} alignItems="center">
          {/* Text Column */}
          <Grid item xs={12} md={6}>
            <Stack spacing={4}>
              <Box>
                <Chip 
                  icon={<SpeedIcon style={{ color: '#818cf8', fontSize: '1rem' }} />} 
                  label="Version 2.0 Launching" 
                  variant="outlined"
                  sx={{ 
                    color: '#818cf8', 
                    borderColor: 'rgba(99, 102, 241, 0.3)',
                    bgcolor: 'rgba(99, 102, 241, 0.08)',
                    fontWeight: 600,
                    fontSize: '0.75rem'
                  }} 
                />
              </Box>

              <Typography variant="h2" component="h1" sx={{ fontWeight: 800, fontSize: { xs: '2.5rem', sm: '3.5rem' }, lineHeight: 1.1 }}>
                Build beautiful sites{' '}
                <Box component="span" sx={{ color: '#2dd4bf' }}>
                  10x faster
                </Box>
              </Typography>

              <Typography variant="body1" sx={{ color: '#94a3b8', fontSize: '1.1rem', lineHeight: 1.6 }}>
                Stop starting from absolute scratch. Browse through dozens of responsive design layouts, copy snippets instantly, and glue them into your production environment.
              </Typography>

              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <Button variant="contained" sx={{ bgcolor: '#6366f1', hover: { bgcolor: '#4f46e5' }, textTransform: 'none', px: 4, py: 1.5, fontWeight: 600, borderRadius: 2 }}>
                  Browse Library
                </Button>
                <Button variant="outlined" sx={{ color: '#cbd5e1', borderColor: 'rgba(255,255,255,0.08)', textTransform: 'none', px: 4, py: 1.5, fontWeight: 600, borderRadius: 2, '&:hover': { bgcolor: 'rgba(255,255,255,0.03)' } }}>
                  Read docs
                </Button>
              </Stack>

              <Box sx={{ borderTop: '1px solid rgba(255,255,255,0.05)', pt: 4, display: 'flex', gap: 5 }}>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 700 }}>45k+</Typography>
                  <Typography variant="caption" sx={{ color: '#64748b' }}>Active Developers</Typography>
                </Box>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 700 }}>99.8%</Typography>
                  <Typography variant="caption" sx={{ color: '#64748b' }}>Satisfaction Rate</Typography>
                </Box>
              </Box>
            </Stack>
          </Grid>

          {/* Visual Column */}
          <Grid item xs={12} md={6}>
            <Box sx={{ 
              p: 5, 
              borderRadius: 4, 
              border: '1px solid rgba(255,255,255,0.05)', 
              bgcolor: '#0f172a',
              display: 'flex',
              justifyContent: 'center'
            }}>
              <Box sx={{ bgcolor: '#0b1329', border: '1px solid rgba(255,255,255,0.08)', p: 3, borderRadius: 2, width: '100%', maxWidth: 360, boxShadow: 10 }}>
                <Stack spacing={2}>
                  <Stack direction="row" spacing={1}>
                    <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#ef4444' }} />
                    <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#eab308' }} />
                    <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#22c55e' }} />
                  </Stack>
                  <Box sx={{ height: 16, bgcolor: 'rgba(255,255,255,0.05)', borderRadius: 1 }} />
                  <Grid container spacing={1}>
                    <Grid item xs={4}><Box sx={{ height: 50, bgcolor: 'rgba(255,255,255,0.03)', borderRadius: 1 }} /></Grid>
                    <Grid item xs={8}><Box sx={{ height: 50, bgcolor: 'rgba(255,255,255,0.03)', borderRadius: 1 }} /></Grid>
                  </Grid>
                </Stack>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}`,

      "react-shadcn": `import React from "react"
import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export default function SplitHeroShadcn() {
  return (
    <section className="container grid lg:grid-cols-2 gap-10 py-20 md:py-32 items-center">
      <div className="flex flex-col items-start gap-6">
        <Badge variant="outline" className="gap-1.5 py-1 px-3 bg-muted">
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          Version 2.0 Launching
        </Badge>
        
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-6xl">
          Build beautiful sites{" "}
          <span className="text-primary">10x faster</span>
        </h1>
        
        <p className="text-xl text-muted-foreground">
          Stop starting from absolute scratch. Browse through dozens of responsive design layouts, copy snippets instantly, and glue them into your production environment.
        </p>

        <div className="flex flex-wrap gap-4">
          <Button size="lg" className="rounded-lg gap-2">
            Browse Library <ArrowRight className="h-4 w-4" />
          </Button>
          <Button size="lg" variant="outline" className="rounded-lg">
            Read documentation
          </Button>
        </div>

        <div className="border-t w-full pt-8 mt-4 flex gap-10">
          <div>
            <p className="text-3xl font-bold tracking-tight">45k+</p>
            <p className="text-sm text-muted-foreground">Active Developers</p>
          </div>
          <div>
            <p className="text-3xl font-bold tracking-tight">99.8%</p>
            <p className="text-sm text-muted-foreground">Satisfaction Rate</p>
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-xl border bg-muted/50 p-8 aspect-video flex items-center justify-center">
        <div className="w-[300px] bg-background border rounded-lg p-4 shadow-xl flex flex-col gap-3">
          <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 bg-red-500 rounded-full"></div><div className="w-2.5 h-2.5 bg-yellow-500 rounded-full"></div><div className="w-2.5 h-2.5 bg-green-500 rounded-full"></div></div>
          <div className="w-full h-4 bg-muted rounded"></div>
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-muted rounded h-12"></div>
            <div className="bg-muted rounded h-12 col-span-2"></div>
          </div>
        </div>
      </div>
    </section>
  )`
    }
  },
  {
    id: "bento-grid",
    title: "Bento Box Gallery Grid",
    category: "grids",
    description: "A popular dynamic layout styled like a Bento Box. Integrates columns and rows of varied width/height proportions to display features, images, and integrations in a modern structured showcase grid.",
    tags: ["Grid", "Bento Box", "Feature Gallery", "Modern"],
    mockupType: "bento",
    code: {
      "html-tailwind": `<!-- Bento Grid Layout -->
<div class="w-full bg-slate-950 px-6 py-12">
  <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[200px]">
    
    <!-- Large Highlight Block (row-span-2) -->
    <div class="md:col-span-2 md:row-span-2 rounded-2xl bg-slate-900 p-8 flex flex-col justify-between border border-teal-500/30 shadow-lg text-white">
      <div>
        <span class="text-xs bg-indigo-400/20 px-2.5 py-1 rounded-full font-semibold">Integrations</span>
        <h3 class="text-2xl font-bold mt-4">Connect anything, sync everywhere</h3>
        <p class="text-indigo-100 text-sm mt-2">Connect your designs directly to active development API pipes to automate layouts rendering in real-time.</p>
      </div>
      <div class="w-full bg-slate-950/20 backdrop-blur rounded-lg p-3 text-xs font-mono">
        npm install @layoutflow/core
      </div>
    </div>

    <!-- Small Square Block (Top Row) -->
    <div class="rounded-2xl bg-slate-900 border border-slate-800 p-6 flex flex-col justify-between hover:border-slate-700 transition-colors">
      <div class="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
        ⚡
      </div>
      <div>
        <h4 class="text-white font-semibold text-base">Ultra Fast</h4>
        <p class="text-slate-500 text-xs mt-1">Lightweight bundles loading in less than 20ms.</p>
      </div>
    </div>

    <!-- Wide Block (Top Row) -->
    <div class="rounded-2xl bg-slate-900 border border-slate-800 p-6 flex flex-col justify-between hover:border-slate-700 transition-colors">
      <div class="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
        🔒
      </div>
      <div>
        <h4 class="text-white font-semibold text-base">Fully Secure</h4>
        <p class="text-slate-500 text-xs mt-1">Client side sandboxing for clean outputs.</p>
      </div>
    </div>

    <!-- Dynamic Span Block (Bottom Row) -->
    <div class="md:col-span-2 rounded-2xl bg-slate-900 border border-slate-800 p-6 flex flex-col justify-between hover:border-slate-700 transition-colors">
      <div class="flex items-center justify-between">
        <span class="text-xs text-slate-500 font-medium">Layout Metrics</span>
        <span class="text-xs text-emerald-400 font-semibold">+22% gain</span>
      </div>
      <div>
        <h4 class="text-white font-semibold text-lg">Performance Lift</h4>
        <p class="text-slate-500 text-sm mt-1">Smarter DOM updates leading to major rendering efficiency boosts.</p>
      </div>
    </div>

  </div>
</div>`,

      "react-tailwind": `import React from 'react';
import { ShieldCheck, Zap, BarChart2, Layers } from 'lucide-react';

export default function BentoGrid() {
  return (
    <div className="w-full bg-slate-950 px-6 py-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[200px]">
        
        {/* RowSpan Feature Card */}
        <div className="md:col-span-2 md:row-span-2 rounded-2xl bg-slate-900 p-8 flex flex-col justify-between border border-teal-500/30 text-white shadow-xl">
          <div>
            <span className="text-xs bg-indigo-400/20 px-2.5 py-1 rounded-full font-semibold">Integrations</span>
            <h3 className="text-2xl font-bold mt-4">Connect anything, sync everywhere</h3>
            <p className="text-indigo-100 text-sm mt-2">Connect your designs directly to active development API pipes to automate layouts rendering.</p>
          </div>
          <div className="w-full bg-slate-950/20 backdrop-blur rounded-lg p-3 text-xs font-mono">
            npm install @layoutflow/core
          </div>
        </div>

        {/* Square Features */}
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 flex flex-col justify-between hover:border-slate-700 transition-colors">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-white font-semibold">Ultra Fast</h4>
            <p className="text-slate-500 text-xs mt-1">Lightweight bundles loading in less than 20ms.</p>
          </div>
        </div>

        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 flex flex-col justify-between hover:border-slate-700 transition-colors">
          <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-white font-semibold">Fully Secure</h4>
            <p className="text-slate-500 text-xs mt-1">Client side sandboxing for clean outputs.</p>
          </div>
        </div>

        {/* Wide Block */}
        <div className="md:col-span-2 rounded-2xl bg-slate-900 border border-slate-800 p-6 flex flex-col justify-between hover:border-slate-700 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">Layout Metrics</span>
            <span className="text-xs text-emerald-400 font-semibold">+22% gain</span>
          </div>
          <div>
            <h4 className="text-white font-semibold text-lg">Performance Lift</h4>
            <p className="text-slate-500 text-sm mt-1">Smarter DOM updates leading to major rendering efficiency boosts.</p>
          </div>
        </div>

      </div>
    </div>
  );
}`,

      "bootstrap": `<!-- Bootstrap Bento Grid -->
<div class="container-fluid bg-dark py-5 px-4">
  <div class="row g-3" style="min-height: 400px;">
    <!-- Large Card -->
    <div class="col-md-6 d-flex">
      <div class="card bg-primary text-white border-0 p-4 rounded-4 flex-fill d-flex flex-column justify-content-between">
        <div>
          <span class="badge bg-white bg-opacity-25 rounded-pill mb-3" style="font-size: 0.75rem;">Integrations</span>
          <h3 class="fw-bold mb-2">Connect anything, sync everywhere</h3>
          <p class="text-white-50" style="font-size: 0.9rem;">Connect your designs directly to active development API pipes to automate layouts rendering in real-time.</p>
        </div>
        <div class="bg-black bg-opacity-25 p-3 rounded font-monospace" style="font-size: 0.8rem;">
          npm install @layoutflow/core
        </div>
      </div>
    </div>

    <!-- Small Cards Stacked/Grided -->
    <div class="col-md-6">
      <div class="row g-3 h-100">
        <div class="col-sm-6 d-flex">
          <div class="card bg-secondary text-white border-secondary p-4 rounded-4 flex-fill d-flex flex-column justify-content-between hover-border-light">
            <div class="badge bg-success bg-opacity-10 text-success p-2 rounded-3" style="width: fit-content;">⚡</div>
            <div class="mt-4">
              <h5 class="fw-semibold mb-1">Ultra Fast</h5>
              <p class="text-secondary mb-0" style="font-size: 0.75rem;">Lightweight bundles loading in less than 20ms.</p>
            </div>
          </div>
        </div>
        <div class="col-sm-6 d-flex">
          <div class="card bg-secondary text-white border-secondary p-4 rounded-4 flex-fill d-flex flex-column justify-content-between">
            <div class="badge bg-primary bg-opacity-10 text-primary p-2 rounded-3" style="width: fit-content;">🔒</div>
            <div class="mt-4">
              <h5 class="fw-semibold mb-1">Fully Secure</h5>
              <p class="text-secondary mb-0" style="font-size: 0.75rem;">Client side sandboxing for clean outputs.</p>
            </div>
          </div>
        </div>
        
        <!-- Wide Bottom Card -->
        <div class="col-12 d-flex">
          <div class="card bg-secondary text-white border-secondary p-4 rounded-4 flex-fill d-flex flex-column justify-content-between">
            <div class="d-flex justify-content-between align-items-center">
              <small class="text-secondary">Layout Metrics</small>
              <span class="badge bg-success text-success bg-opacity-10">+22% gain</span>
            </div>
            <div class="mt-4">
              <h5 class="fw-semibold mb-1">Performance Lift</h5>
              <p class="text-secondary mb-0" style="font-size: 0.85rem;">Smarter DOM updates leading to major rendering efficiency boosts.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`,

      "react-mui": `import React from 'react';
import { Grid, Paper, Typography, Box, Chip } from '@mui/material';
import FlashOnIcon from '@mui/icons-material/FlashOn';
import SecurityIcon from '@mui/icons-material/Security';

export default function BentoGridMUI() {
  return (
    <Box sx={{ bgcolor: '#020617', py: 8, px: 3 }}>
      <Grid container spacing={3} maxWidth="lg" sx={{ mx: 'auto' }}>
        
        {/* Large Highlight Block */}
        <Grid item xs={12} md={6} sx={{ display: 'flex' }}>
          <Paper sx={{ 
            p: 4, 
            borderRadius: 4, 
            bgcolor: '#0f172a', 
            border: '1px solid rgba(13, 148, 136, 0.3)',
            color: '#fff', 
            flexGrow: 1, 
            display: 'flex', 
            flexDirection: 'column', 
            justifyContent: 'space-between',
            border: '1px solid rgba(255,255,255,0.08)'
          }}>
            <Box>
              <Chip label="Integrations" size="small" sx={{ bgcolor: 'rgba(255,255,255,0.15)', color: '#fff', fontWeight: 600 }} />
              <Typography variant="h4" sx={{ fontWeight: 700, mt: 3, mb: 1 }}>Connect anything, sync everywhere</Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>Connect your designs directly to active development API pipes to automate layouts rendering.</Typography>
            </Box>
            <Box sx={{ bgcolor: 'rgba(0,0,0,0.2)', p: 2, borderRadius: 2, fontFamily: 'monospace', fontSize: '0.8rem', mt: 3 }}>
              npm install @layoutflow/core
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Grid container spacing={3}>
            {/* Square Blocks */}
            <Grid item xs={12} sm={6} sx={{ display: 'flex' }}>
              <Paper sx={{ p: 3, borderRadius: 4, bgcolor: '#0b1329', border: '1px solid rgba(255,255,255,0.05)', flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <Box sx={{ bgcolor: 'rgba(16, 185, 129, 0.08)', color: '#10b981', p: 1, borderRadius: 1.5, width: 'fit-content' }}>
                  <FlashOnIcon fontSize="small" />
                </Box>
                <Box sx={{ mt: 3 }}>
                  <Typography variant="subtitle1" sx={{ color: '#fff', fontWeight: 600 }}>Ultra Fast</Typography>
                  <Typography variant="caption" sx={{ color: '#64748b' }}>Lightweight bundles loading in less than 20ms.</Typography>
                </Box>
              </Paper>
            </Grid>

            <Grid item xs={12} sm={6} sx={{ display: 'flex' }}>
              <Paper sx={{ p: 3, borderRadius: 4, bgcolor: '#0b1329', border: '1px solid rgba(255,255,255,0.05)', flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <Box sx={{ bgcolor: 'rgba(99, 102, 241, 0.08)', color: '#818cf8', p: 1, borderRadius: 1.5, width: 'fit-content' }}>
                  <SecurityIcon fontSize="small" />
                </Box>
                <Box sx={{ mt: 3 }}>
                  <Typography variant="subtitle1" sx={{ color: '#fff', fontWeight: 600 }}>Fully Secure</Typography>
                  <Typography variant="caption" sx={{ color: '#64748b' }}>Client side sandboxing for clean outputs.</Typography>
                </Box>
              </Paper>
            </Grid>

            {/* Wide Block */}
            <Grid item xs={12} sx={{ display: 'flex' }}>
              <Paper sx={{ p: 3, borderRadius: 4, bgcolor: '#0b1329', border: '1px solid rgba(255,255,255,0.05)', flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="caption" sx={{ color: '#64748b' }}>Layout Metrics</Typography>
                  <Chip label="+22% gain" size="small" sx={{ bgcolor: 'rgba(16, 185, 129, 0.08)', color: '#10b981', fontWeight: 600 }} />
                </Box>
                <Box sx={{ mt: 2 }}>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 600 }}>Performance Lift</Typography>
                  <Typography variant="body2" sx={{ color: '#64748b' }}>Smarter DOM updates leading to major rendering efficiency boosts.</Typography>
                </Box>
              </Paper>
            </Grid>
          </Grid>
        </Grid>

      </Grid>
    </Box>
  );
}`,

      "react-shadcn": `import React from "react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Zap, ShieldCheck } from "lucide-react"

export default function BentoGridShadcn() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[200px] max-w-6xl mx-auto p-4">
      {/* Featured Card */}
      <Card className="md:col-span-2 md:row-span-2 bg-primary text-primary-foreground border-none flex flex-col justify-between p-6">
        <div>
          <Badge className="bg-primary-foreground/15 text-primary-foreground hover:bg-primary-foreground/20">Integrations</Badge>
          <h3 className="text-2xl font-bold tracking-tight mt-4">Connect anything, sync everywhere</h3>
          <p className="text-primary-foreground/75 text-sm mt-2">Connect your designs directly to active development API pipes to automate layouts rendering.</p>
        </div>
        <code className="bg-primary-foreground/10 p-3 rounded font-mono text-xs block">
          npm install @layoutflow/core
        </code>
      </Card>

      {/* Small Cards */}
      <Card className="flex flex-col justify-between p-6 bg-card border">
        <Zap className="h-8 w-8 text-emerald-500" />
        <div>
          <h4 className="font-semibold text-sm">Ultra Fast</h4>
          <p className="text-xs text-muted-foreground mt-1">Lightweight bundles loading in 20ms.</p>
        </div>
      </Card>

      <Card className="flex flex-col justify-between p-6 bg-card border">
        <ShieldCheck className="h-8 w-8 text-primary" />
        <div>
          <h4 className="font-semibold text-sm">Fully Secure</h4>
          <p className="text-xs text-muted-foreground mt-1">Client side sandboxing outputs.</p>
        </div>
      </Card>

      {/* Wide Card */}
      <Card className="md:col-span-2 flex flex-col justify-between p-6 bg-card border">
        <div className="flex justify-between items-center">
          <span className="text-xs text-muted-foreground font-medium">Layout Metrics</span>
          <Badge variant="secondary" className="text-emerald-500 bg-emerald-500/10 hover:bg-emerald-500/15">+22% gain</Badge>
        </div>
        <div>
          <h4 className="font-semibold text-lg">Performance Lift</h4>
          <p className="text-muted-foreground text-sm mt-1">Smarter DOM updates leading to major rendering efficiency boosts.</p>
        </div>
      </Card>
    </div>
  )`
    }
  },
  {
    id: "dashboard-layout",
    title: "Responsive Dashboard Grid Shell",
    category: "dashboards",
    description: "A professional grid-based backend portal layout. Includes a fixed left-side dashboard sidebar with toggle states, sticky top navigation widget with avatar popover, and responsive content charts/table containers.",
    tags: ["Dashboard", "Sidebar", "Admin", "Grid Shell"],
    mockupType: "sidebar",
    code: {
      "html-tailwind": `<!-- Admin Dashboard Shell Layout -->
<div class="min-height-screen bg-slate-950 flex">
  
  <!-- Sidebar Widget -->
  <aside class="w-64 border-r border-slate-800 bg-slate-900 flex flex-col justify-between">
    <div>
      <div class="px-6 py-5 border-b border-slate-800 flex items-center gap-2">
        <div class="w-6 h-6 bg-indigo-600 rounded flex items-center justify-center text-xs font-bold text-white">D</div>
        <span class="text-white font-semibold text-sm">DashFlow</span>
      </div>
      <nav class="p-4 space-y-1">
        <a href="#" class="flex items-center gap-3 px-3 py-2 rounded-lg bg-indigo-600/15 text-indigo-400 text-sm font-semibold">
          📊 <span>Overview</span>
        </a>
        <a href="#" class="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/50 text-sm transition-all">
          📈 <span>Analytics</span>
        </a>
        <a href="#" class="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/50 text-sm transition-all">
          ⚙️ <span>Settings</span>
        </a>
      </nav>
    </div>
    <div class="p-4 border-t border-slate-800">
      <div class="flex items-center gap-3">
        <div class="w-8 h-8 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-xs">U</div>
        <div>
          <p class="text-xs text-white font-semibold">Alex Miller</p>
          <p class="text-[10px] text-slate-500">alex@dashflow.io</p>
        </div>
      </div>
    </div>
  </aside>

  <!-- Content Container -->
  <div class="flex-1 flex flex-col">
    <!-- Header -->
    <header class="h-16 border-b border-slate-800 bg-slate-900/50 backdrop-blur px-8 flex items-center justify-between">
      <h2 class="text-white font-semibold text-lg">System Status</h2>
      <div class="flex items-center gap-4">
        <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
        <span class="text-slate-400 text-xs">All API systems operational</span>
      </div>
    </header>

    <!-- Inner Grid Workspace -->
    <main class="flex-1 p-8 space-y-6 overflow-y-auto">
      <!-- Top Cards Row -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-slate-900 border border-slate-800 p-5 rounded-xl">
          <p class="text-slate-500 text-xs">Monthly Revenue</p>
          <p class="text-2xl font-bold text-white mt-1">$48,259.00</p>
        </div>
        <div class="bg-slate-900 border border-slate-800 p-5 rounded-xl">
          <p class="text-slate-500 text-xs">New Developers</p>
          <p class="text-2xl font-bold text-white mt-1">+1,849</p>
        </div>
        <div class="bg-slate-900 border border-slate-800 p-5 rounded-xl">
          <p class="text-slate-500 text-xs">Active Clusters</p>
          <p class="text-2xl font-bold text-white mt-1">42 / 42</p>
        </div>
      </div>

      <!-- Main Graph Simulated Area -->
      <div class="h-64 bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
        <div class="flex items-center justify-between">
          <span class="text-white font-semibold text-sm">Cluster Load Trend</span>
          <span class="text-indigo-400 text-xs cursor-pointer">View full reports</span>
        </div>
        <div class="h-40 border-b border-l border-slate-800 flex items-end justify-between px-4 pb-2">
          <!-- Bars -->
          <div class="w-8 bg-indigo-600/40 rounded-t h-[40%]"></div>
          <div class="w-8 bg-indigo-600/40 rounded-t h-[60%]"></div>
          <div class="w-8 bg-indigo-600/40 rounded-t h-[55%]"></div>
          <div class="w-8 bg-indigo-600/80 rounded-t h-[85%]"></div>
          <div class="w-8 bg-indigo-600/50 rounded-t h-[70%]"></div>
        </div>
      </div>
    </main>
  </div>
</div>`,

      "react-tailwind": `import React, { useState } from 'react';
import { LayoutDashboard, BarChart3, Settings, Bell, CircleCheck, User } from 'lucide-react';

export default function DashboardShell() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen bg-slate-950 flex text-slate-100">
      {/* Sidebar navigation */}
      <aside className="w-64 border-r border-slate-800 bg-slate-900 flex flex-col justify-between">
        <div>
          <div className="px-6 py-5 border-b border-slate-800 flex items-center gap-2">
            <div className="w-6 h-6 bg-indigo-600 rounded flex items-center justify-center text-xs font-bold text-white">D</div>
            <span className="text-white font-semibold text-sm">DashFlow</span>
          </div>
          <nav className="p-4 space-y-1">
            <button 
              onClick={() => setActiveTab('overview')}
              className={\`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all \${activeTab === 'overview' ? 'bg-indigo-600/15 text-indigo-400 font-semibold' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}\`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Overview</span>
            </button>
            <button 
              onClick={() => setActiveTab('analytics')}
              className={\`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all \${activeTab === 'analytics' ? 'bg-indigo-600/15 text-indigo-400 font-semibold' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}\`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>Analytics</span>
            </button>
            <button 
              onClick={() => setActiveTab('settings')}
              className={\`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all \${activeTab === 'settings' ? 'bg-indigo-600/15 text-indigo-400 font-semibold' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}\`}
            >
              <Settings className="w-4 h-4" />
              <span>Settings</span>
            </button>
          </nav>
        </div>

        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-xs">U</div>
            <div>
              <p className="text-xs text-white font-semibold">Alex Miller</p>
              <p className="text-[10px] text-slate-500">alex@dashflow.io</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main body area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="h-16 border-b border-slate-800 bg-slate-900/50 backdrop-blur px-8 flex items-center justify-between">
          <h2 className="text-white font-semibold text-lg capitalize">{activeTab} Status</h2>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-slate-400 text-xs">Operational</span>
            </div>
            <button className="text-slate-400 hover:text-white"><Bell className="w-4 h-4" /></button>
          </div>
        </header>

        {/* Dashboard contents */}
        <main className="flex-1 p-8 space-y-6 overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">
              <p className="text-slate-500 text-xs">Monthly Revenue</p>
              <p className="text-2xl font-bold text-white mt-1">$48,259.00</p>
            </div>
            <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">
              <p className="text-slate-500 text-xs">New Developers</p>
              <p className="text-2xl font-bold text-white mt-1">+1,849</p>
            </div>
            <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">
              <p className="text-slate-500 text-xs">Active Clusters</p>
              <p className="text-2xl font-bold text-white mt-1">42 / 42</p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}`,

      "bootstrap": `<!-- Admin Dashboard Bootstrap 5 layout -->
<div class="container-fluid bg-dark text-light p-0" style="min-height: 100vh;">
  <div class="row g-0 h-100" style="min-height: 100vh;">
    <!-- Sidebar -->
    <div class="col-md-3 col-lg-2 bg-black border-end border-secondary d-flex flex-column justify-content-between p-3" style="min-height: 100vh;">
      <div>
        <div class="d-flex align-items-center gap-2 pb-3 mb-3 border-bottom border-secondary">
          <span class="badge bg-primary fs-6 p-2 rounded">D</span>
          <span class="fw-semibold">DashFlow</span>
        </div>
        <ul class="nav nav-pills flex-column gap-1">
          <li class="nav-item">
            <a class="nav-link active bg-primary text-white" href="#">📊 Overview</a>
          </li>
          <li class="nav-item">
            <a class="nav-link text-secondary text-hover-white" href="#">📈 Analytics</a>
          </li>
          <li class="nav-item">
            <a class="nav-link text-secondary text-hover-white" href="#">⚙️ Settings</a>
          </li>
        </ul>
      </div>
      
      <div class="border-top border-secondary pt-3">
        <div class="d-flex align-items-center gap-3">
          <div class="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center" style="width: 32px; height: 32px; font-size: 0.8rem; font-weight: bold;">U</div>
          <div>
            <p class="mb-0 text-white" style="font-size: 0.8rem; font-weight: 600;">Alex Miller</p>
            <p class="mb-0 text-secondary" style="font-size: 0.65rem;">alex@dashflow.io</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Content Area -->
    <div class="col-md-9 col-lg-10 d-flex flex-column">
      <header class="navbar navbar-dark bg-secondary bg-opacity-25 border-bottom border-secondary px-4 py-3 justify-content-between">
        <h4 class="mb-0 fw-semibold text-white">System Status</h4>
        <div class="d-flex align-items-center gap-2">
          <span class="badge bg-success rounded-circle p-1" style="width: 8px; height: 8px;"></span>
          <span class="text-secondary" style="font-size: 0.75rem;">Systems operational</span>
        </div>
      </header>

      <main class="flex-grow-1 p-4">
        <div class="row g-4">
          <div class="col-md-4">
            <div class="card bg-secondary bg-opacity-25 border-secondary text-white p-3 rounded-3">
              <small class="text-secondary">Monthly Revenue</small>
              <h3 class="fw-bold mt-1 mb-0">$48,259.00</h3>
            </div>
          </div>
          <div class="col-md-4">
            <div class="card bg-secondary bg-opacity-25 border-secondary text-white p-3 rounded-3">
              <small class="text-secondary">New Developers</small>
              <h3 class="fw-bold mt-1 mb-0">+1,849</h3>
            </div>
          </div>
          <div class="col-md-4">
            <div class="card bg-secondary bg-opacity-25 border-secondary text-white p-3 rounded-3">
              <small class="text-secondary">Active Clusters</small>
              <h3 class="fw-bold mt-1 mb-0">42 / 42</h3>
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
</div>`,

      "react-mui": `import React, { useState } from 'react';
import { Box, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography, AppBar, Toolbar, Avatar, Grid, Paper, Card, CardContent } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import BarChartIcon from '@mui/icons-material/BarChart';
import SettingsIcon from '@mui/icons-material/Settings';

const drawerWidth = 240;

export default function DashboardShellMUI() {
  const [activeItem, setActiveItem] = useState('Overview');

  return (
    <Box sx={{ display: 'flex', bgcolor: '#020617', minHeight: '100vh', color: '#fff' }}>
      {/* Sidebar Drawer */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
            bgcolor: '#090d1a',
            borderRight: '1px solid rgba(255,255,255,0.05)',
            color: '#94a3b8'
          },
        }}
      >
        <Box sx={{ px: 3, py: 2.5, borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: 1 }}>
          <Avatar sx={{ bgcolor: '#6366f1', width: 24, height: 24, fontSize: '0.8rem', borderRadius: 1 }}>D</Avatar>
          <Typography variant="subtitle1" sx={{ color: '#fff', fontWeight: 600 }}>DashFlow</Typography>
        </Box>

        <List sx={{ px: 2, py: 2 }}>
          {['Overview', 'Analytics', 'Settings'].map((text, idx) => (
            <ListItem key={text} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton 
                onClick={() => setActiveItem(text)}
                sx={{ 
                  borderRadius: 2, 
                  bgcolor: activeItem === text ? 'rgba(99, 102, 241, 0.08)' : 'transparent',
                  color: activeItem === text ? '#818cf8' : '#94a3b8',
                  '&:hover': { bgcolor: 'rgba(255,255,255,0.02)' }
                }}
              >
                <ListItemIcon sx={{ color: 'inherit', minWidth: 36 }}>
                  {idx === 0 && <DashboardIcon fontSize="small" />}
                  {idx === 1 && <BarChartIcon fontSize="small" />}
                  {idx === 2 && <SettingsIcon fontSize="small" />}
                </ListItemIcon>
                <ListItemText primary={text} primaryTypographyProps={{ fontSize: '0.85rem', fontWeight: 600 }} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>

      {/* Workspace App Layout */}
      <Box component="main" sx={{ flexGrow: 1, p: 4 }}>
        <AppBar position="static" sx={{ bgcolor: 'transparent', boxShadow: 'none', borderBottom: '1px solid rgba(255,255,255,0.05)', mb: 4 }}>
          <Toolbar sx={{ justifyContent: 'space-between', px: 0 }}>
            <Typography variant="h5" sx={{ fontWeight: 700 }}>{activeItem}</Typography>
            <Avatar sx={{ width: 32, height: 32, bgcolor: '#818cf8', fontSize: '0.85rem' }}>U</Avatar>
          </Toolbar>
        </AppBar>

        <Grid container spacing={3}>
          {['Monthly Revenue', 'New Developers', 'Active Clusters'].map((title, i) => (
            <Grid item xs={12} sm={4} key={title}>
              <Card sx={{ bgcolor: '#0b1329', border: '1px solid rgba(255,255,255,0.05)', color: '#fff', borderRadius: 3 }}>
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="caption" sx={{ color: '#64748b' }}>{title}</Typography>
                  <Typography variant="h4" sx={{ mt: 1, fontWeight: 700 }}>
                    {i === 0 && '$48,259.00'}
                    {i === 1 && '+1,849'}
                    {i === 2 && '42 / 42'}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}`,

      "react-shadcn": `import React from "react"
import { LayoutDashboard, BarChart3, Settings, Bell } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export default function DashboardShellShadcn() {
  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Sidebar */}
      <aside className="w-64 border-r bg-muted/40 flex flex-col justify-between p-4">
        <div>
          <div className="flex items-center gap-2 px-2 py-1.5 font-semibold text-lg">
            <LayoutDashboard className="h-5 w-5 text-primary" />
            <span>DashFlow</span>
          </div>
          <Separator className="my-4" />
          <nav className="space-y-1">
            <button className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md bg-secondary text-primary">
              <LayoutDashboard className="h-4 w-4" />
              Overview
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-muted-foreground hover:bg-muted hover:text-foreground">
              <BarChart3 className="h-4 w-4" />
              Analytics
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-muted-foreground hover:bg-muted hover:text-foreground">
              <Settings className="h-4 w-4" />
              Settings
            </button>
          </nav>
        </div>
        
        <div className="flex items-center gap-3 border-t pt-4">
          <Avatar className="h-9 w-9">
            <AvatarFallback className="bg-primary/10 text-primary">U</AvatarFallback>
          </Avatar>
          <div className="text-left">
            <p className="text-sm font-medium">Alex Miller</p>
            <p className="text-xs text-muted-foreground">alex@dashflow.io</p>
          </div>
        </div>
      </aside>

      {/* Main Container */}
      <main className="flex-1 flex flex-col">
        <header className="h-16 border-b flex items-center justify-between px-8 bg-background">
          <h2 className="font-semibold text-lg">System Status</h2>
          <div className="flex items-center gap-4">
            <Bell className="h-4 w-4 text-muted-foreground cursor-pointer hover:text-foreground" />
            <span className="text-xs text-muted-foreground">All systems operational</span>
          </div>
        </header>

        <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-xs font-medium text-muted-foreground">Monthly Revenue</CardTitle></CardHeader>
            <CardContent><p className="text-2xl font-bold">$48,259.00</p></CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-xs font-medium text-muted-foreground">New Developers</CardTitle></CardHeader>
            <CardContent><p className="text-2xl font-bold">+1,849</p></CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-xs font-medium text-muted-foreground">Active Clusters</CardTitle></CardHeader>
            <CardContent><p className="text-2xl font-bold">42 / 42</p></CardContent>
          </Card>
        </div>
      </main>
    </div>
  )`
    }
  },
  {
    id: "multi-col-footer",
    title: "Multi-Column Footer & Newsletter",
    category: "footers",
    description: "A gorgeous, descriptive company footer. Arranges categorized quick-links (Product, Resources, Company, Legal) on top of a newsletter opt-in field, social icons grid, and copyright signatures.",
    tags: ["Footer", "Forms", "Grid", "Newsletter"],
    mockupType: "footer",
    code: {
      "html-tailwind": `<!-- Detailed Multi-Column Footer -->
<footer class="w-full bg-slate-950 border-t border-slate-900 px-8 py-16 text-slate-400">
  <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-6 gap-8 mb-12">
    <!-- Brand / Column 1 -->
    <div class="md:col-span-2 space-y-4">
      <div class="flex items-center gap-2">
        <div class="w-7 h-7 rounded bg-indigo-600 flex items-center justify-center text-white font-bold text-sm">L</div>
        <span class="text-white font-semibold">LayoutFlow</span>
      </div>
      <p class="text-xs text-slate-500 leading-relaxed max-w-sm">
        Providing modern layout blocks and UI styling assets to expedite front-end developer timelines.
      </p>
      <!-- Socials -->
      <div class="flex gap-4 text-slate-500 pt-2">
        <a href="#" class="hover:text-white transition-colors">𝕏</a>
        <a href="#" class="hover:text-white transition-colors">🐱</a>
        <a href="#" class="hover:text-white transition-colors">💬</a>
      </div>
    </div>

    <!-- Links Categories -->
    <div class="space-y-3">
      <h5 class="text-white text-xs font-bold uppercase tracking-wider">Product</h5>
      <ul class="space-y-2 text-xs">
        <li><a href="#" class="hover:text-white transition-colors">Components</a></li>
        <li><a href="#" class="hover:text-white transition-colors">Templates</a></li>
        <li><a href="#" class="hover:text-white transition-colors">Pricing</a></li>
      </ul>
    </div>

    <div class="space-y-3">
      <h5 class="text-white text-xs font-bold uppercase tracking-wider">Resources</h5>
      <ul class="space-y-2 text-xs">
        <li><a href="#" class="hover:text-white transition-colors">Documentation</a></li>
        <li><a href="#" class="hover:text-white transition-colors">Changelog</a></li>
        <li><a href="#" class="hover:text-white transition-colors">Community</a></li>
      </ul>
    </div>

    <!-- Newsletter Widget / Column 5-6 -->
    <div class="md:col-span-2 space-y-3">
      <h5 class="text-white text-xs font-bold uppercase tracking-wider">Subscribe to newsletter</h5>
      <p class="text-xs text-slate-500">The latest components, releases, and guides, straight to your inbox.</p>
      <form class="flex gap-2 pt-2">
        <input type="email" placeholder="you@email.com" class="bg-slate-900 border border-slate-800 rounded px-3 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500 flex-1" />
        <button class="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs px-4 py-1.5 rounded transition-all">Subscribe</button>
      </form>
    </div>
  </div>

  <div class="max-w-6xl mx-auto pt-8 border-t border-slate-900/60 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
    <p>&copy; 2026 LayoutFlow Inc. All rights reserved.</p>
    <div class="flex gap-4">
      <a href="#" class="hover:text-slate-400">Privacy Policy</a>
      <a href="#" class="hover:text-slate-400">Terms of Service</a>
    </div>
  </div>
</footer>`,

      "react-tailwind": `import React from 'react';
import { Github, Twitter, MessageSquare, Send } from 'lucide-react';

export default function MultiColFooter() {
  return (
    <footer className="w-full bg-slate-950 border-t border-slate-900 px-8 py-16 text-slate-400">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-6 gap-8 mb-12">
        {/* Brand */}
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded bg-indigo-600 flex items-center justify-center text-white font-bold text-sm">L</div>
            <span className="text-white font-semibold">LayoutFlow</span>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
            Providing modern layout blocks and UI styling assets to expedite front-end developer timelines.
          </p>
          <div className="flex gap-4 text-slate-500 pt-2">
            <a href="#" className="hover:text-white"><Twitter className="w-4 h-4" /></a>
            <a href="#" className="hover:text-white"><Github className="w-4 h-4" /></a>
            <a href="#" className="hover:text-white"><MessageSquare className="w-4 h-4" /></a>
          </div>
        </div>

        {/* Links Column 1 */}
        <div className="space-y-3">
          <h5 className="text-white text-xs font-bold uppercase tracking-wider">Product</h5>
          <ul className="space-y-2 text-xs">
            <li><a href="#" className="hover:text-white">Components</a></li>
            <li><a href="#" className="hover:text-white">Templates</a></li>
            <li><a href="#" className="hover:text-white">Pricing</a></li>
          </ul>
        </div>

        {/* Links Column 2 */}
        <div className="space-y-3">
          <h5 className="text-white text-xs font-bold uppercase tracking-wider">Resources</h5>
          <ul className="space-y-2 text-xs">
            <li><a href="#" className="hover:text-white">Documentation</a></li>
            <li><a href="#" className="hover:text-white">Changelog</a></li>
            <li><a href="#" className="hover:text-white">Community</a></li>
          </ul>
        </div>

        {/* Newsletter subscription form */}
        <div className="md:col-span-2 space-y-3">
          <h5 className="text-white text-xs font-bold uppercase tracking-wider">Subscribe to newsletter</h5>
          <p className="text-xs text-slate-500">The latest components, releases, and guides, straight to your inbox.</p>
          <form className="flex gap-2 pt-2" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="you@email.com" 
              className="bg-slate-900 border border-slate-800 rounded px-3 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500 flex-1" 
            />
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs px-4 py-1.5 rounded transition-all flex items-center gap-1">
              Subscribe <Send className="w-3 h-3" />
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-6xl mx-auto pt-8 border-t border-slate-900/60 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
        <p>&copy; 2026 LayoutFlow Inc. All rights reserved.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-slate-400">Privacy Policy</a>
          <a href="#" className="hover:text-slate-400">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}`,

      "bootstrap": `<!-- Bootstrap 5 Footer -->
<footer class="bg-black text-secondary py-5 px-4 border-top border-secondary">
  <div class="container">
    <div class="row g-4 mb-5">
      <!-- Logo column -->
      <div class="col-md-4">
        <div class="d-flex align-items-center gap-2 mb-3">
          <span class="badge bg-primary fs-6 p-1.5 rounded">L</span>
          <span class="fw-semibold text-white">LayoutFlow</span>
        </div>
        <p class="text-secondary" style="font-size: 0.8rem; line-height: 1.6; max-width: 320px;">
          Providing modern layout blocks and UI styling assets to expedite front-end developer timelines.
        </p>
      </div>

      <!-- Links categories -->
      <div class="col-6 col-md-2">
        <h6 class="text-white text-uppercase tracking-wider mb-3" style="font-size: 0.75rem; font-weight: bold;">Product</h6>
        <ul class="nav flex-column gap-2" style="font-size: 0.8rem;">
          <li class="nav-item"><a class="nav-link p-0 text-secondary text-hover-white" href="#">Components</a></li>
          <li class="nav-item"><a class="nav-link p-0 text-secondary text-hover-white" href="#">Templates</a></li>
          <li class="nav-item"><a class="nav-link p-0 text-secondary text-hover-white" href="#">Pricing</a></li>
        </ul>
      </div>

      <div class="col-6 col-md-2">
        <h6 class="text-white text-uppercase tracking-wider mb-3" style="font-size: 0.75rem; font-weight: bold;">Resources</h6>
        <ul class="nav flex-column gap-2" style="font-size: 0.8rem;">
          <li class="nav-item"><a class="nav-link p-0 text-secondary text-hover-white" href="#">Documentation</a></li>
          <li class="nav-item"><a class="nav-link p-0 text-secondary text-hover-white" href="#">Changelog</a></li>
          <li class="nav-item"><a class="nav-link p-0 text-secondary text-hover-white" href="#">Community</a></li>
        </ul>
      </div>

      <!-- Newsletter sign-up -->
      <div class="col-md-4">
        <h6 class="text-white text-uppercase tracking-wider mb-3" style="font-size: 0.75rem; font-weight: bold;">Subscribe to newsletter</h6>
        <p class="text-secondary" style="font-size: 0.8rem;">The latest components, releases, and guides, straight to your inbox.</p>
        <form class="d-flex gap-2 mt-3">
          <input type="email" class="form-control bg-dark border-secondary text-white" placeholder="you@email.com" style="font-size: 0.8rem;">
          <button class="btn btn-primary btn-sm px-4" style="font-size: 0.8rem; font-weight: 600;">Subscribe</button>
        </form>
      </div>
    </div>

    <hr class="border-secondary my-4">

    <div class="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-3 text-secondary" style="font-size: 0.75rem;">
      <p class="mb-0">&copy; 2026 LayoutFlow Inc. All rights reserved.</p>
      <div class="d-flex gap-3">
        <a class="text-secondary text-hover-white text-decoration-none" href="#">Privacy Policy</a>
        <a class="text-secondary text-hover-white text-decoration-none" href="#">Terms of Service</a>
      </div>
    </div>
  </div>
</footer>`,

      "react-mui": `import React from 'react';
import { Box, Container, Grid, Typography, Link, TextField, Button, Stack, IconButton } from '@mui/material';
import TwitterIcon from '@mui/icons-material/Twitter';
import GitHubIcon from '@mui/icons-material/GitHub';
import ForumIcon from '@mui/icons-material/Forum';

export default function MultiColFooterMUI() {
  return (
    <Box sx={{ bgcolor: '#020617', color: '#94a3b8', py: 8, borderTop: '1px solid rgba(255,255,255,0.05)', px: 3 }}>
      <Container maxWidth="lg">
        <Grid container spacing={5} sx={{ mb: 6 }}>
          {/* Logo column */}
          <Grid item xs={12} md={4}>
            <Stack spacing={2}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ width: 28, height: 28, bgcolor: '#6366f1', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 0.75, color: '#fff', fontWeight: 'bold', fontSize: '0.85rem' }}>L</Box>
                <Typography variant="subtitle1" sx={{ color: '#fff', fontWeight: 600 }}>LayoutFlow</Typography>
              </Box>
              <Typography variant="body2" sx={{ color: '#64748b', maxWidth: 320 }}>
                Providing modern layout blocks and UI styling assets to expedite front-end developer timelines.
              </Typography>
              <Stack direction="row" spacing={1}>
                <IconButton sx={{ color: '#64748b', '&:hover': { color: '#fff' } }} size="small"><TwitterIcon fontSize="small" /></IconButton>
                <IconButton sx={{ color: '#64748b', '&:hover': { color: '#fff' } }} size="small"><GitHubIcon fontSize="small" /></IconButton>
                <IconButton sx={{ color: '#64748b', '&:hover': { color: '#fff' } }} size="small"><ForumIcon fontSize="small" /></IconButton>
              </Stack>
            </Stack>
          </Grid>

          {/* Links collections */}
          <Grid item xs={6} md={2}>
            <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1 }}>Product</Typography>
            <Stack spacing={1.5} sx={{ mt: 3, fontSize: '0.85rem' }}>
              <Link href="#" color="inherit" underline="hover">Components</Link>
              <Link href="#" color="inherit" underline="hover">Templates</Link>
              <Link href="#" color="inherit" underline="hover">Pricing</Link>
            </Stack>
          </Grid>

          <Grid item xs={6} md={2}>
            <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1 }}>Resources</Typography>
            <Stack spacing={1.5} sx={{ mt: 3, fontSize: '0.85rem' }}>
              <Link href="#" color="inherit" underline="hover">Documentation</Link>
              <Link href="#" color="inherit" underline="hover">Changelog</Link>
              <Link href="#" color="inherit" underline="hover">Community</Link>
            </Stack>
          </Grid>

          {/* Newsletter subscription form */}
          <Grid item xs={12} md={4}>
            <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1 }}>Subscribe to newsletter</Typography>
            <Typography variant="body2" sx={{ color: '#64748b', mt: 1, mb: 3 }}>The latest components, releases, and guides, straight to your inbox.</Typography>
            <Stack direction="row" spacing={1}>
              <TextField 
                placeholder="you@email.com" 
                variant="outlined" 
                size="small" 
                sx={{ 
                  flexGrow: 1, 
                  bgcolor: '#090d1a', 
                  borderRadius: 1, 
                  input: { color: '#fff', fontSize: '0.8rem' },
                  '& .MuiOutlinedInput-root': {
                    '& fieldset': { borderColor: 'rgba(255,255,255,0.05)' },
                    '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.1)' },
                    '&.Mui-focused fieldset': { borderColor: '#6366f1' },
                  }
                }} 
              />
              <Button variant="contained" sx={{ bgcolor: '#6366f1', textTransform: 'none', px: 3, fontSize: '0.85rem', fontWeight: 600 }}>Subscribe</Button>
            </Stack>
          </Grid>
        </Grid>

        <Box sx={{ borderTop: '1px solid rgba(255,255,255,0.05)', pt: 4, display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: 'center', gap: 2, fontSize: '0.75rem', color: '#64748b' }}>
          <Typography variant="caption">&copy; 2026 LayoutFlow Inc. All rights reserved.</Typography>
          <Stack direction="row" spacing={3}>
            <Link href="#" color="inherit" underline="hover">Privacy Policy</Link>
            <Link href="#" color="inherit" underline="hover">Terms of Service</Link>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}`,

      "react-shadcn": `import React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Twitter, Github, MessageSquare } from "lucide-react"

export default function MultiColFooterShadcn() {
  return (
    <footer className="w-full border-t bg-background px-8 py-16 text-muted-foreground">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-6 gap-8 mb-12">
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">L</div>
            <span className="text-foreground font-semibold">LayoutFlow</span>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed max-w-sm">
            Providing modern layout blocks and UI styling assets to expedite front-end developer timelines.
          </p>
          <div className="flex gap-4 pt-2">
            <Button size="icon" variant="ghost" className="h-8 w-8 text-muted-foreground hover:text-foreground"><Twitter className="h-4 w-4" /></Button>
            <Button size="icon" variant="ghost" className="h-8 w-8 text-muted-foreground hover:text-foreground"><Github className="h-4 w-4" /></Button>
            <Button size="icon" variant="ghost" className="h-8 w-8 text-muted-foreground hover:text-foreground"><MessageSquare className="h-4 w-4" /></Button>
          </div>
        </div>

        <div className="space-y-3">
          <h5 className="text-foreground text-xs font-semibold uppercase tracking-wider">Product</h5>
          <ul className="space-y-2 text-xs">
            <li><a href="#" className="hover:text-foreground">Components</a></li>
            <li><a href="#" className="hover:text-foreground">Templates</a></li>
            <li><a href="#" className="hover:text-foreground">Pricing</a></li>
          </ul>
        </div>

        <div className="space-y-3">
          <h5 className="text-foreground text-xs font-semibold uppercase tracking-wider">Resources</h5>
          <ul className="space-y-2 text-xs">
            <li><a href="#" className="hover:text-foreground">Documentation</a></li>
            <li><a href="#" className="hover:text-foreground">Changelog</a></li>
            <li><a href="#" className="hover:text-foreground">Community</a></li>
          </ul>
        </div>

        <div className="md:col-span-2 space-y-3">
          <h5 className="text-foreground text-xs font-semibold uppercase tracking-wider">Subscribe to newsletter</h5>
          <p className="text-xs text-muted-foreground">The latest components, releases, and guides, straight to your inbox.</p>
          <div className="flex gap-2 pt-2">
            <Input type="email" placeholder="you@email.com" className="bg-muted text-xs h-9" />
            <Button size="sm" className="h-9">Subscribe</Button>
          </div>
        </div>
      </div>

      <Separator className="my-8" />

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
        <p>&copy; 2026 LayoutFlow Inc. All rights reserved.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:underline">Privacy Policy</a>
          <a href="#" className="hover:underline">Terms of Service</a>
        </div>
      </div>
    </footer>
  )`
    }
  }
];
