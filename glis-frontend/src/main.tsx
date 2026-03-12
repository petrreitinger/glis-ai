import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import StoryStudio from './pages/StoryStudio'
import DiaryDashboard from './pages/DiaryDashboard'
import IdentityVault from './pages/IdentityVault'
import MyVideos from './pages/MyVideos'
import PublicLibrary from './pages/PublicLibrary'
import Membership from './pages/Membership'
import './index.css'

// Hlavní vstupní bod – nastavení routeru a stránek // Main entry point – router and page setup
ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <BrowserRouter>
            <Routes>
                <Route element={<MainLayout />}>
                    <Route path="/" element={<StoryStudio />} />
                    <Route path="/diary" element={<DiaryDashboard />} />
                    <Route path="/vault" element={<IdentityVault />} />
                    <Route path="/videos" element={<MyVideos />} />
                    <Route path="/library" element={<PublicLibrary />} />
                    <Route path="/membership" element={<Membership />} />
                </Route>
            </Routes>
        </BrowserRouter>
    </React.StrictMode>,
)
