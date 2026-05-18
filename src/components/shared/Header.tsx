"use client";

import React, { useState } from 'react';
import Link from 'next/link';

export default function Header() {
  const [wishlistCount] = useState(2);
  const [cartCount] = useState(1);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky-top w-100 z-3">
      {/* Top Announcement Bar */}
      <div className="header-announcement py-2 d-none d-md-block">
        <span className="text-uppercase fw-semibold">
          ✨ CELEBRATE THE HERITAGE: FREE SHIPPING ON ALL INTERNATIONAL ORDERS ABOVE $150 ✨
        </span>
      </div>
      <div className="header-announcement py-1 d-md-none" style={{ fontSize: '0.7rem' }}>
        <span>✨ FREE SHIPPING ON US ORDERS ABOVE $150 ✨</span>
      </div>

      {/* Main Luxury Header */}
      <nav className="header-navbar navbar navbar-expand-lg navbar-light shadow-sm position-relative">
        <div className="container px-xl-5 d-flex align-items-center justify-content-between w-100">
          
          {/* 1. Mobile Offcanvas Hamburger Button (Visible only on mobile/tablet < 992px) */}
          <button 
            className="navbar-toggler border-0 p-0 d-lg-none" 
            type="button" 
            data-bs-toggle="offcanvas" 
            data-bs-target="#manyavarOffcanvas" 
            aria-controls="manyavarOffcanvas" 
            aria-label="Toggle navigation"
            style={{ zIndex: 10 }}
          >
            <span className="navbar-toggler-icon" style={{ width: '1.25rem', height: '1.25rem' }}></span>
          </button>

          {/* 2. Desktop Left Wing Links (Visible only on >= 992px) */}
          <div className="collapse navbar-collapse d-none d-lg-block flex-grow-0" id="manyavarNavbarDesktop">
            <ul className="navbar-nav gap-3 gap-xl-4">
              <li className="nav-item">
                <Link className="nav-link header-nav-link text-nowrap" href="#men">Men</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link header-nav-link text-nowrap" href="#women">Women</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link header-nav-link text-nowrap" href="#kids">Kids</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link header-nav-link text-nowrap" href="#accessories">Accessories</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link header-nav-link text-nowrap" href="#story">Our Story</Link>
              </li>
            </ul>
          </div>

          {/* 3. Centered Brand Logo (Absolutely centered on mobile, relatively centered on desktop) */}
          <Link 
            className="navbar-brand d-flex align-items-center logo-wrapper" 
            href="/"
            style={{ zIndex: 5 }}
          >
            <img 
              src="/images/brand_logos/logo.png" 
              alt="Manyavar Mohey" 
              className="logo-img"
            />
          </Link>

          {/* 4. Right Wing Utilities (Always visible, responsive alignment) */}
          <div className="d-flex align-items-center gap-1 gap-md-2" style={{ zIndex: 10 }}>
            {/* Search Input (Collapsible in header tray) */}
            <div className="position-relative d-none d-sm-flex align-items-center">
              <input 
                type="text" 
                className={`form-control form-control-sm border-0 border-bottom bg-transparent rounded-0 px-2 py-1 ${searchOpen ? 'w-100 opacity-100' : 'w-0 opacity-0 pointer-events-none'}`} 
                placeholder="Search outfits..." 
                style={{ 
                  width: searchOpen ? '160px' : '0px', 
                  transition: 'all 0.3s ease', 
                  borderBottomColor: 'var(--color-gold)' 
                }} 
              />
              <button 
                onClick={() => setSearchOpen(!searchOpen)} 
                className="header-icon-btn" 
                aria-label="Search"
              >
                <i className={`bi ${searchOpen ? 'bi-x-lg' : 'bi-search'}`} style={{ fontSize: '1.1rem' }}></i>
              </button>
            </div>

            {/* Profile (Desktop only) */}
            <button className="header-icon-btn d-none d-sm-inline-block" aria-label="Account">
              <i className="bi bi-person" style={{ fontSize: '1.25rem' }}></i>
            </button>

            {/* Store Locator (Desktop only) */}
            <button className="header-icon-btn d-none d-md-inline-block" aria-label="Store Locator">
              <i className="bi bi-geo-alt" style={{ fontSize: '1.2rem' }}></i>
            </button>

            {/* Wishlist Icon */}
            <Link href="#loved" className="header-icon-btn position-relative animate-hover" aria-label="Wishlist">
              <i className="bi bi-heart" style={{ fontSize: '1.15rem' }}></i>
              {wishlistCount > 0 && (
                <span className="badge-count">{wishlistCount}</span>
              )}
            </Link>

            {/* Shopping Cart Icon */}
            <Link href="#cart" className="header-icon-btn position-relative animate-hover" aria-label="Shopping Cart">
              <i className="bi bi-bag" style={{ fontSize: '1.15rem' }}></i>
              {cartCount > 0 && (
                <span className="badge-count">{cartCount}</span>
              )}
            </Link>
          </div>

        </div>
      </nav>

      {/* 5. Mobile sliding Offcanvas Drawer Menu (Targeted by hamburger button) */}
      <div 
        className="offcanvas offcanvas-start d-lg-none" 
        tabIndex={-1} 
        id="manyavarOffcanvas" 
        aria-labelledby="manyavarOffcanvasLabel"
        style={{ maxWidth: '300px' }}
      >
        <div className="offcanvas-header border-bottom bg-light">
          <h5 className="offcanvas-title" id="manyavarOffcanvasLabel">
            <img 
              src="/images/brand_logos/logo.png" 
              alt="Manyavar Mohey" 
              style={{ maxHeight: '35px', width: 'auto' }}
            />
          </h5>
          <button 
            type="button" 
            className="btn-close shadow-none" 
            data-bs-dismiss="offcanvas" 
            aria-label="Close"
          ></button>
        </div>
        <div className="offcanvas-body p-0">
          {/* Mobile Links List */}
          <ul className="navbar-nav flex-column p-4 gap-3">
            <li className="nav-item">
              <Link className="nav-link header-nav-link text-uppercase font-serif" href="#men" data-bs-dismiss="offcanvas">
                Men&apos;s Collection
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link header-nav-link text-uppercase font-serif" href="#women" data-bs-dismiss="offcanvas">
                Women&apos;s Collection
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link header-nav-link text-uppercase font-serif" href="#kids" data-bs-dismiss="offcanvas">
                Kids Outfits
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link header-nav-link text-uppercase font-serif" href="#accessories" data-bs-dismiss="offcanvas">
                Accessories
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link header-nav-link text-uppercase font-serif" href="#story" data-bs-dismiss="offcanvas">
                Our Heritage Story
              </Link>
            </li>
            <hr className="my-2" style={{ color: 'var(--color-gold)' }} />
            
            {/* Mobile-only utilities */}
            <li className="nav-item mt-2">
              <Link className="nav-link text-dark py-1" href="#locator" data-bs-dismiss="offcanvas">
                <i className="bi bi-geo-alt me-2 text-danger"></i> Find Store
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-dark py-1" href="#account" data-bs-dismiss="offcanvas">
                <i className="bi bi-person me-2"></i> Account Login
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
