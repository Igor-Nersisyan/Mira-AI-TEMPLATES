export function ChatBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div 
        className="absolute inset-0"
        style={{
          background: `
            linear-gradient(135deg, #f8f9fc 0%, #f0f4f8 50%, #e8eef5 100%)
          `
        }}
      />
      
      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 150% 100% at -10% -20%, rgba(255, 139, 54, 0.25) 0%, transparent 50%),
            radial-gradient(ellipse 120% 80% at 110% -10%, rgba(45, 140, 255, 0.20) 0%, transparent 50%),
            radial-gradient(ellipse 100% 80% at 50% 120%, rgba(255, 139, 54, 0.15) 0%, transparent 50%),
            radial-gradient(ellipse 80% 60% at 110% 100%, rgba(45, 140, 255, 0.12) 0%, transparent 40%)
          `
        }}
      />
      
      <div 
        className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(255, 139, 54, 0.15) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />
      
      <div 
        className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(45, 140, 255, 0.12) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />
      
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}
