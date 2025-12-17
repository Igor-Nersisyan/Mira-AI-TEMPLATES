export function ChatBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div 
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, #fafbfc 0%, #f5f6f8 100%)'
        }}
      />
      
      <div 
        className="absolute inset-0 opacity-[0.4]"
        style={{
          background: `
            linear-gradient(135deg, transparent 0%, transparent 40%, rgba(255, 139, 54, 0.03) 50%, transparent 60%, transparent 100%),
            linear-gradient(225deg, transparent 0%, transparent 40%, rgba(45, 140, 255, 0.02) 50%, transparent 60%, transparent 100%)
          `
        }}
      />
      
      <div 
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}
