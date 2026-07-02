export function InstagramIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function FacebookIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

export function WhatsAppIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export function StarIcon({ className = "w-5 h-5", filled = true }: { className?: string; filled?: boolean }) {
  return filled ? (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  ) : (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

export function SunLogo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none">
      {/* Sun rays - coral & magenta */}
      <g opacity="0.9">
        <line x1="24" y1="4" x2="24" y2="10" stroke="#F26B5E" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="24" y1="38" x2="24" y2="44" stroke="#F26B5E" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="4" y1="24" x2="10" y2="24" stroke="#E91E63" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="38" y1="24" x2="44" y2="24" stroke="#E91E63" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="9.86" y1="9.86" x2="14.1" y2="14.1" stroke="#F26B5E" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="33.9" y1="33.9" x2="38.14" y2="38.14" stroke="#F26B5E" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="9.86" y1="38.14" x2="14.1" y2="33.9" stroke="#E91E63" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="33.9" y1="14.1" x2="38.14" y2="9.86" stroke="#E91E63" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      {/* Sun body - soft pink */}
      <circle cx="24" cy="24" r="10" fill="#F4B5B0" />
      {/* Inner glow */}
      <circle cx="24" cy="24" r="7" fill="#F26B5E" opacity="0.4" />
      {/* Coffee cup silhouette */}
      <path d="M20 22h8v5a4 4 0 01-4 4h0a4 4 0 01-4-4v-5z" fill="white" opacity="0.9" />
      <path d="M28 23.5h1.5a1.5 1.5 0 010 3H28" stroke="white" strokeWidth="1.2" fill="none" opacity="0.9" />
      <path d="M22 21c0-1 0.5-1.5 0.5-2.5M24 21c0-1 0.5-1.5 0.5-2.5M26 21c0-1 0.5-1.5 0.5-2.5" stroke="white" strokeWidth="0.8" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}
