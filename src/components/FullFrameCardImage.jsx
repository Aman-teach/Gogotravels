export default function FullFrameCardImage({ src, alt, className = 'h-72', children }) {
  return (
    <div className={`relative overflow-hidden bg-[#080D12] ${className}`}>
      <img
        src={src}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-45 blur-2xl"
      />
      <img
        src={src}
        alt={alt}
        className="relative z-10 h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
      />
      {children}
    </div>
  )
}
