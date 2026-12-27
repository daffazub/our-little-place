'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Sparkles,
  Share2,
  Check,
  LogOut,
  Image as ImageIcon,
  Calendar,
  BookOpen,
  Gift,
  Settings,
  Home,
  Crown,
  Users,
} from 'lucide-react'
import { useSession } from '@/context/SessionContext'
import { getActiveInviteTokens, generateInviteToken } from '@/lib/auth'

export default function RoomNavbar() {
  const { session, logout, isOwner } = useSession()
  const pathname = usePathname()
  const [copied, setCopied] = useState(false)
  const [isSharing, setIsSharing] = useState(false)
  const [showLogoutModal, setShowLogoutModal] = useState(false)

  if (!session) return null

  const roomId = session.room_id
  const roomName = session.room?.name || 'Our Little Place'

  const navItems = [
    { label: 'Beranda', href: `/room/${roomId}`, icon: Home },
    { label: 'Kenangan', href: `/room/${roomId}/memories`, icon: ImageIcon },
    { label: 'Cerita', href: `/room/${roomId}/stories`, icon: BookOpen },
    { label: 'Rencana', href: `/room/${roomId}/plans`, icon: Calendar },
    { label: 'Kalender', href: `/room/${roomId}/calendar`, icon: Gift },
    { label: 'Pengaturan', href: `/room/${roomId}/settings`, icon: Settings },
  ]

  const handleCopyInvite = async () => {
    try {
      setIsSharing(true)
      let token = ''
      const tokens = await getActiveInviteTokens(roomId)
      if (tokens.length > 0) {
        token = tokens[0].token
      } else if (isOwner) {
        token = await generateInviteToken(roomId, session.id)
      }

      if (token && typeof window !== 'undefined') {
        const inviteUrl = `${window.location.origin}/join/${roomId}/${token}`
        if (navigator.share) {
          try {
            await navigator.share({
              title: `Undangan Bergabung ke ${roomName}`,
              text: `Yuk gabung ke ruang kenangan kita "${roomName}":`,
              url: inviteUrl,
            })
            setCopied(true)
            setTimeout(() => setCopied(false), 2500)
            return
          } catch {
            // If user closed share dialog, fallback to clipboard copy
          }
        }
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(inviteUrl)
          setCopied(true)
          setTimeout(() => setCopied(false), 2500)
        }
      }
    } catch (err) {
      console.error('Failed to copy/share invite token:', err)
    } finally {
      setIsSharing(false)
    }
  }

  return (
    <header
      className="sticky top-0 z-40 backdrop-blur-md border-b"
      style={{
        background: 'rgba(255,255,255,0.88)',
        borderColor: 'var(--border)',
        boxShadow: '0 1px 12px rgba(168,213,186,0.15)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Left: Brand & Room Name */}
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href={`/room/${roomId}`}
            className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 shadow-sm"
            style={{ background: 'var(--gradient-story)' }}
          >
            <Sparkles className="w-5 h-5" style={{ color: 'var(--joy-charcoal)' }} />
          </Link>
          <div className="truncate">
            <h1
              className="text-base font-bold truncate leading-tight"
              style={{ color: 'var(--joy-charcoal)', fontFamily: 'var(--font-heading)' }}
            >
              {roomName}
            </h1>
            <p className="text-xs truncate inline-flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
              {session.role === 'owner' ? (
                <>
                  <Crown className="w-3 h-3" aria-hidden="true" />
                  Pemilik Room
                </>
              ) : (
                <>
                  <Users className="w-3 h-3" aria-hidden="true" />
                  Sahabat
                </>
              )}
            </p>
          </div>
        </div>

        {/* Center: Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.slice(0, 6).map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className="px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all hover:bg-black/5"
                style={
                  isActive
                    ? {
                        background: 'var(--joy-yellow-light)',
                        color: 'var(--joy-charcoal)',
                      }
                    : { color: '#57534e' }
                }
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Right: Actions & Profile */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleCopyInvite}
            disabled={isSharing}
            title="Salin link undangan"
            className="px-3 py-1.5 rounded-xl border border-[var(--border)] hover:border-[var(--accent-border)] hover:bg-[var(--accent-tint)] text-[var(--accent-text)] text-xs font-semibold flex items-center gap-1.5 transition-all active:scale-95"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[var(--success)]" />
                <span className="hidden sm:inline text-[var(--success-text)]">Tersalin!</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Undang</span>
              </>
            )}
          </button>

          {/* Member Avatar */}
          <div className="flex items-center gap-2 pl-1">
            <div className="w-9 h-9 rounded-xl overflow-hidden border border-[var(--border)] bg-[var(--surface-elevated)]">
              {session.avatar_url ? (
                <img
                  src={session.avatar_url}
                  alt={session.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center font-bold text-xs text-[var(--accent-text)]">
                  {session.name.slice(0, 2).toUpperCase()}
                </div>
              )}
            </div>

            <button
              onClick={() => setShowLogoutModal(true)}
              title="Keluar dari room"
              className="p-2 rounded-xl text-[var(--text-muted)] hover:text-[#FF8C69] hover:bg-[#FF8C69]/10 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ── Modal Konfirmasi Keluar / Logout ── */}
      {showLogoutModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowLogoutModal(false)
          }}
        >
          <div
            className="rounded-3xl w-full max-w-sm p-6 shadow-2xl space-y-4 text-center animate-fade-in-up border"
            style={{
              background: '#FFFFFF',
              borderColor: 'rgba(255, 140, 105, 0.35)',
              boxShadow: '0 20px 50px -10px rgba(0, 0, 0, 0.25)',
            }}
          >
            {/* Friendly Peach Icon */}
            <div
              className="w-14 h-14 rounded-2xl mx-auto flex items-center justify-center shadow-xs"
              style={{ background: 'rgba(255, 140, 105, 0.12)', color: '#FF8C69' }}
            >
              <LogOut className="w-7 h-7" />
            </div>

            <div className="space-y-1.5">
              <h3
                className="text-base font-bold"
                style={{ color: 'var(--joy-charcoal)', fontFamily: 'var(--font-heading)' }}
              >
                Yakin ingin keluar dari room ini?
              </h3>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                Kamu bisa masuk kembali kapan saja menggunakan tautan undangan.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowLogoutModal(false)}
                className="flex-1 py-2.5 rounded-2xl text-xs font-semibold text-[var(--text-secondary)] bg-[var(--surface-elevated)] hover:bg-[var(--border)] border border-[var(--border)] transition-colors cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowLogoutModal(false)
                  logout()
                }}
                className="flex-1 py-2.5 rounded-2xl text-xs font-bold text-white transition-all hover:opacity-90 active:scale-95 shadow-sm cursor-pointer"
                style={{
                  background: '#FF8C69',
                  boxShadow: '0 4px 14px rgba(255, 140, 105, 0.35)',
                }}
              >
                Ya, Keluar
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

