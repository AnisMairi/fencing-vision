"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-[#2a2a2a] bg-[#0a0a0a]/95 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <Image
              src="/vane-logo.png"
              alt="Vane Solutions Logo"
              width={40}
              height={40}
              className="object-contain"
              style={{ mixBlendMode: 'normal' }}
            />
            <span className="text-2xl font-bold text-[#00d4ff]">Vane Solutions</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            <Link href="/produit" className="text-sm font-medium text-gray-300 hover:text-[#00d4ff] transition-colors">
              Produit
            </Link>
            <Link href="/coach" className="text-sm font-medium text-gray-300 hover:text-[#00d4ff] transition-colors">
              Pour les coachs
            </Link>
            <Link href="/academies" className="text-sm font-medium text-gray-300 hover:text-[#00d4ff] transition-colors">
              Pour les académies
            </Link>
            <Link href="/tarifs" className="text-sm font-medium text-gray-300 hover:text-[#00d4ff] transition-colors">
              Tarifs
            </Link>
            <Link href="/a-propos" className="text-sm font-medium text-gray-300 hover:text-[#00d4ff] transition-colors">
              À propos
            </Link>
            <Link
              href="/contact"
              className="rounded-full bg-[#00d4ff] px-6 py-2 text-sm font-semibold text-black transition-all hover:bg-[#00b8e6] hover:shadow-lg hover:shadow-[#00d4ff]/20"
            >
              Demander une démo
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-gray-300 hover:text-[#00d4ff]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            <Link href="/produit" className="block text-sm font-medium text-gray-300 hover:text-[#00d4ff]">
              Produit
            </Link>
            <Link href="/coach" className="block text-sm font-medium text-gray-300 hover:text-[#00d4ff]">
              Pour les coachs
            </Link>
            <Link href="/academies" className="block text-sm font-medium text-gray-300 hover:text-[#00d4ff]">
              Pour les académies
            </Link>
            <Link href="/tarifs" className="block text-sm font-medium text-gray-300 hover:text-[#00d4ff]">
              Tarifs
            </Link>
            <Link href="/a-propos" className="block text-sm font-medium text-gray-300 hover:text-[#00d4ff]">
              À propos
            </Link>
            <Link
              href="/contact"
              className="block rounded-full bg-[#00d4ff] px-6 py-2 text-center text-sm font-semibold text-black"
            >
              Demander une démo
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}

