import React from 'react';

export function StreamlineLogoMark({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="18"
        y="2.5"
        width="21.92"
        height="21.92"
        rx="5"
        transform="rotate(45 18 2.5)"
        fill="#1D6CF5"
      />
      <path
        d="M18 9.2C18.5 14.1 21.9 17.5 26.8 18C21.9 18.5 18.5 21.9 18 26.8C17.5 21.9 14.1 18.5 9.2 18C14.1 17.5 17.5 14.1 18 9.2Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function UserProfileAvatar({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="20" cy="20" r="20" fill="#1E293B" />
      <circle cx="20" cy="15.5" r="6" fill="#FDE68A" />
      <path
        d="M13.5 14.5C13.5 10.6 16.4 8 20 8C23.6 8 26.5 10.6 26.5 14.5C25.2 12.6 22.8 11.8 20 11.8C17.2 11.8 14.8 12.6 13.5 14.5Z"
        fill="#0F172A"
      />
      <path
        d="M9.5 34C10.8 27.6 14.9 24.5 20 24.5C25.1 24.5 29.2 27.6 30.5 34C27.6 37.6 24 40 20 40C16 40 12.4 37.6 9.5 34Z"
        fill="#3B82F6"
      />
    </svg>
  );
}

export function InfluencerAvatar({
  username,
  className = 'w-16 h-16',
}: {
  username: string;
  className?: string;
}) {
  const isDefault = username.toLowerCase().includes('nevrisasondana');
  if (!isDefault) {
    const initials = username.replace('@', '').slice(0, 2).toUpperCase() || 'IN';
    return (
      <div
        className={`${className} rounded-full bg-[#FEF08A] border-2 border-white/80 flex items-center justify-center font-display font-bold text-slate-900 text-lg shrink-0 shadow-sm`}
        aria-hidden="true"
      >
        {initials}
      </div>
    );
  }

  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} shrink-0`}
      aria-hidden="true"
    >
      <circle cx="40" cy="40" r="38" fill="#FDE047" stroke="#FFFFFF" strokeWidth="2.5" />
      {/* Hair back */}
      <path
        d="M21 44C21 27 29 19 40 19C51 19 59 27 59 44V58H21V44Z"
        fill="#451A03"
      />
      {/* Neck & Shirt */}
      <path d="M26 68C27.5 58.5 33 55 40 55C47 55 52.5 58.5 54 68" fill="#BAE6FD" />
      <rect x="35.5" y="48" width="9" height="9" rx="3" fill="#FDBA74" />
      {/* Face */}
      <circle cx="40" cy="38" r="14" fill="#FED7AA" />
      {/* Bangs */}
      <path
        d="M26 35C27 25 33 21 40 21C47 21 53 25 54 35C50 31.5 45 30 40 30C35 30 30 31.5 26 35Z"
        fill="#451A03"
      />
      {/* Eyes & Smile */}
      <circle cx="35" cy="38.5" r="1.6" fill="#1E293B" />
      <circle cx="45" cy="38.5" r="1.6" fill="#1E293B" />
      <circle cx="31.5" cy="41.5" r="2.2" fill="#FDA4AF" fillOpacity="0.6" />
      <circle cx="48.5" cy="41.5" r="2.2" fill="#FDA4AF" fillOpacity="0.6" />
      <path
        d="M36.5 43.5C37.8 45.2 42.2 45.2 43.5 43.5"
        stroke="#9A3412"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Waving hand */}
      <circle cx="24" cy="57" r="4.5" fill="#FED7AA" />
    </svg>
  );
}

export function BlueStarsIcon({ className = 'w-14 h-12' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M17 6L19.6 13.4L27 16L19.6 18.6L17 26L14.4 18.6L7 16L14.4 13.4L17 6Z"
        stroke="#2563EB"
        strokeWidth="2.2"
        strokeLinejoin="round"
        fill="#DBEAFE"
      />
      <path
        d="M44 10L46.1 15.9L52 18L46.1 20.1L44 26L41.9 20.1L36 18L41.9 15.9L44 10Z"
        stroke="#2563EB"
        strokeWidth="2.2"
        strokeLinejoin="round"
        fill="#DBEAFE"
      />
      <path
        d="M23 30L25.1 35.9L31 38L25.1 40.1L23 46L20.9 40.1L15 38L20.9 35.9L23 30Z"
        stroke="#2563EB"
        strokeWidth="2.2"
        strokeLinejoin="round"
        fill="#DBEAFE"
      />
      <path
        d="M47 32L48.7 36.8L53.5 38.5L48.7 40.2L47 45L45.3 40.2L40.5 38.5L45.3 36.8L47 32Z"
        stroke="#2563EB"
        strokeWidth="2"
        strokeLinejoin="round"
        fill="#EFF6FF"
      />
    </svg>
  );
}
