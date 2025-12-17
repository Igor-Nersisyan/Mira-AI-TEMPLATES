export function ChatBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 120% 80% at 0% 0%, rgba(255, 139, 54, 0.12) 0%, transparent 50%),
            radial-gradient(ellipse 100% 100% at 100% 0%, rgba(45, 140, 255, 0.10) 0%, transparent 50%),
            radial-gradient(ellipse 80% 60% at 50% 100%, rgba(255, 139, 54, 0.08) 0%, transparent 50%),
            radial-gradient(ellipse 60% 40% at 100% 100%, rgba(45, 140, 255, 0.06) 0%, transparent 40%),
            linear-gradient(180deg, #f8f9fc 0%, #f0f2f7 50%, #e8ebf2 100%)
          `
        }}
      />
      
      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 20% 30%, rgba(255, 139, 54, 0.06) 0%, transparent 25%),
            radial-gradient(circle at 80% 70%, rgba(45, 140, 255, 0.05) 0%, transparent 25%)
          `
        }}
      />
      
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />
      
      <svg className="absolute top-0 left-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="1" className="text-foreground"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
    </div>
  );
}
