export interface TemplateBlock {
  id: string;
  name: string;
  description: string;
  useCase: string;
  placeholders: string[];
  html: string;
}

export const TEMPLATE_BLOCKS: TemplateBlock[] = [
  // ═══════════════════════════════════════════════════════════════════════════
  // TEMPLATE 1: HERO METRICS - Премиальный hero с floating метриками и фото
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "hero-metrics",
    name: "Hero с метриками",
    description: "Впечатляющий hero-блок с заголовком, фото и плавающими метриками",
    useCase: "Вопросы о продукте, возможностях, общее знакомство",
    placeholders: ["{{TITLE}}", "{{SUBTITLE}}", "{{DESCRIPTION}}", "{{IMAGE}}", "{{METRIC_1_VALUE}}", "{{METRIC_1_LABEL}}", "{{METRIC_2_VALUE}}", "{{METRIC_2_LABEL}}", "{{METRIC_3_VALUE}}", "{{METRIC_3_LABEL}}", "{{CTA_TEXT}}"],
    html: `<div style="position: relative; padding: 80px 56px; border-radius: 32px; background: linear-gradient(145deg, #0a0a0f 0%, #1a1a2e 50%, #16213e 100%); overflow: hidden; isolation: isolate;">
  
  <!-- Animated mesh gradient background -->
  <div style="position: absolute; inset: 0; background: 
    radial-gradient(ellipse 80% 50% at 20% 40%, rgba(255, 139, 54, 0.25) 0%, transparent 50%),
    radial-gradient(ellipse 60% 80% at 80% 60%, rgba(45, 140, 255, 0.2) 0%, transparent 50%),
    radial-gradient(ellipse 40% 40% at 50% 90%, rgba(255, 139, 54, 0.15) 0%, transparent 50%);"></div>
  
  <!-- Noise texture overlay -->
  <div style="position: absolute; inset: 0; opacity: 0.4; background-image: url('data:image/svg+xml,%3Csvg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E'); mix-blend-mode: overlay;"></div>
  
  <!-- Grid pattern -->
  <div style="position: absolute; inset: 0; background-image: linear-gradient(rgba(255, 139, 54, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 139, 54, 0.03) 1px, transparent 1px); background-size: 60px 60px;"></div>
  
  <div style="position: relative; z-index: 10; display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: center;">
    
    <div>
      <!-- Animated badge -->
      <div class="lux-badge" style="display: inline-flex; align-items: center; gap: 10px; padding: 14px 28px; margin-bottom: 32px; border-radius: 999px; background: linear-gradient(135deg, rgba(255, 139, 54, 0.2), rgba(255, 139, 54, 0.05)); border: 1px solid rgba(255, 139, 54, 0.3); backdrop-filter: blur(10px); box-shadow: 0 0 40px rgba(255, 139, 54, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.1);">
        <div style="width: 8px; height: 8px; border-radius: 50%; background: #FF8B36; box-shadow: 0 0 12px #FF8B36; animation: pulse 2s ease-in-out infinite;"></div>
        <span style="font-size: 14px; font-weight: 700; letter-spacing: 0.5px; color: #FF8B36;">{{SUBTITLE}}</span>
      </div>
      
      <!-- Main headline with gradient -->
      <h1 style="font-size: 48px; font-weight: 800; margin-bottom: 24px; line-height: 1.1; letter-spacing: -0.02em; background: linear-gradient(135deg, #FFFFFF 0%, rgba(255, 255, 255, 0.8) 50%, #FF8B36 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">{{TITLE}}</h1>
      
      <!-- Description -->
      <p style="font-size: 18px; margin-bottom: 36px; line-height: 1.7; color: rgba(255, 255, 255, 0.7); font-weight: 400;">{{DESCRIPTION}}</p>
      
      <!-- Premium CTA button -->
      <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" class="lux-btn-primary"
         style="display: inline-flex; align-items: center; gap: 14px; padding: 22px 44px; border-radius: 18px; font-weight: 700; font-size: 17px; background: linear-gradient(135deg, #FF8B36 0%, #FF6B10 50%, #FF8B36 100%); background-size: 200% 200%; color: #FFFFFF; text-decoration: none; box-shadow: 0 0 0 1px rgba(255, 139, 54, 0.5), 0 4px 15px rgba(255, 139, 54, 0.4), 0 20px 40px -10px rgba(255, 139, 54, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2);">
        {{CTA_TEXT}}
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </a>
    </div>
    
    <!-- Hero image -->
    <div style="position: relative;">
      <div style="position: absolute; inset: -40px; border-radius: 32px; background: radial-gradient(ellipse at center, rgba(255, 139, 54, 0.2), transparent 70%);"></div>
      <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" style="display: block; position: relative; padding: 3px; border-radius: 24px; background: linear-gradient(145deg, rgba(255, 139, 54, 0.5), rgba(45, 140, 255, 0.3), rgba(255, 139, 54, 0.5));">
        <img class="lux-image" src="{{IMAGE}}" alt="AIR Mira" style="display: block; width: 100%; border-radius: 21px; box-shadow: 0 25px 60px -15px rgba(0, 0, 0, 0.4);" />
      </a>
    </div>
  </div>
  
  <!-- Floating metrics cards -->
  <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; margin-top: 64px; position: relative; z-index: 10;">
    
    <div class="lux-metric" style="position: relative; background: linear-gradient(145deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.02)); backdrop-filter: blur(20px); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 24px; padding: 36px 28px; text-align: center; overflow: hidden; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1);">
      <div style="position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 60%; height: 1px; background: linear-gradient(90deg, transparent, #FF8B36, transparent);"></div>
      <div style="font-size: 44px; font-weight: 800; margin-bottom: 10px; color: #FF8B36; text-shadow: 0 0 40px rgba(255, 139, 54, 0.6), 0 0 80px rgba(255, 139, 54, 0.3);">{{METRIC_1_VALUE}}</div>
      <div style="font-size: 15px; font-weight: 600; color: rgba(255, 255, 255, 0.8); letter-spacing: 0.3px;">{{METRIC_1_LABEL}}</div>
    </div>
    
    <div class="lux-metric lux-metric-blue" style="position: relative; background: linear-gradient(145deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.02)); backdrop-filter: blur(20px); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 24px; padding: 36px 28px; text-align: center; overflow: hidden; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1); transform: translateY(-12px);">
      <div style="position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 60%; height: 1px; background: linear-gradient(90deg, transparent, #2D8CFF, transparent);"></div>
      <div style="font-size: 44px; font-weight: 800; margin-bottom: 10px; color: #2D8CFF; text-shadow: 0 0 40px rgba(45, 140, 255, 0.6), 0 0 80px rgba(45, 140, 255, 0.3);">{{METRIC_2_VALUE}}</div>
      <div style="font-size: 15px; font-weight: 600; color: rgba(255, 255, 255, 0.8); letter-spacing: 0.3px;">{{METRIC_2_LABEL}}</div>
    </div>
    
    <div class="lux-metric" style="position: relative; background: linear-gradient(145deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.02)); backdrop-filter: blur(20px); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 24px; padding: 36px 28px; text-align: center; overflow: hidden; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1);">
      <div style="position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 60%; height: 1px; background: linear-gradient(90deg, transparent, #FF8B36, transparent);"></div>
      <div style="font-size: 44px; font-weight: 800; margin-bottom: 10px; color: #FF8B36; text-shadow: 0 0 40px rgba(255, 139, 54, 0.6), 0 0 80px rgba(255, 139, 54, 0.3);">{{METRIC_3_VALUE}}</div>
      <div style="font-size: 15px; font-weight: 600; color: rgba(255, 255, 255, 0.8); letter-spacing: 0.3px;">{{METRIC_3_LABEL}}</div>
    </div>
  </div>
  
  <style>
    @keyframes float { 0%, 100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-20px) rotate(5deg); } }
    @keyframes pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.7; transform: scale(1.2); } }
  </style>
</div>`
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TEMPLATE 2: BENTO FEATURES - Ассиметричная Bento-сетка с изображением
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "bento-features",
    name: "Bento-сетка возможностей",
    description: "Современная Bento-сетка с карточками и изображением",
    useCase: "Описание функций продукта, возможностей",
    placeholders: ["{{SECTION_TITLE}}", "{{MAIN_TITLE}}", "{{MAIN_DESC}}", "{{MAIN_IMAGE}}", "{{FEATURE_1_TITLE}}", "{{FEATURE_1_DESC}}", "{{FEATURE_2_TITLE}}", "{{FEATURE_2_DESC}}", "{{FEATURE_3_TITLE}}", "{{FEATURE_3_DESC}}", "{{FEATURE_4_TITLE}}", "{{FEATURE_4_DESC}}"],
    html: `<div style="position: relative; padding: 56px; border-radius: 32px; background: linear-gradient(145deg, #0a0a0f 0%, #1a1a2e 50%, #16213e 100%); overflow: hidden;">
  
  <!-- Animated mesh gradient background -->
  <div style="position: absolute; inset: 0; background: 
    radial-gradient(ellipse 60% 40% at 10% 20%, rgba(255, 139, 54, 0.2) 0%, transparent 50%),
    radial-gradient(ellipse 50% 60% at 90% 80%, rgba(45, 140, 255, 0.15) 0%, transparent 50%);"></div>
  
  <!-- Noise texture overlay -->
  <div style="position: absolute; inset: 0; opacity: 0.4; background-image: url('data:image/svg+xml,%3Csvg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E'); mix-blend-mode: overlay;"></div>
  
  <!-- Grid pattern -->
  <div style="position: absolute; inset: 0; background-image: linear-gradient(rgba(255, 139, 54, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 139, 54, 0.03) 1px, transparent 1px); background-size: 60px 60px;"></div>
  
  <div style="position: relative; z-index: 10;">
    
    <!-- Section header -->
    <div style="text-align: center; margin-bottom: 48px;">
      <div class="lux-badge" style="display: inline-flex; padding: 12px 24px; margin-bottom: 20px; border-radius: 999px; background: linear-gradient(135deg, rgba(255, 139, 54, 0.2), rgba(255, 139, 54, 0.05)); border: 1px solid rgba(255, 139, 54, 0.3); backdrop-filter: blur(10px); box-shadow: 0 0 40px rgba(255, 139, 54, 0.15);">
        <span style="font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 1.5px; color: #FF8B36;">{{SECTION_TITLE}}</span>
      </div>
    </div>
    
    <!-- Bento grid -->
    <div style="display: grid; grid-template-columns: repeat(12, 1fr); grid-template-rows: repeat(2, auto); gap: 24px;">
      
      <!-- Large feature card with image -->
      <div class="lux-card" style="grid-column: span 7; grid-row: span 2; position: relative; background: linear-gradient(145deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.02)); backdrop-filter: blur(20px); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 28px; padding: 0; overflow: hidden; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1);">
        <div style="position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 80%; height: 1px; background: linear-gradient(90deg, transparent, #FF8B36, transparent);"></div>
        <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" style="display: block;">
          <img class="lux-image" src="{{MAIN_IMAGE}}" alt="{{MAIN_TITLE}}" style="width: 100%; height: 200px; object-fit: cover; border-radius: 28px 28px 0 0;" />
        </a>
        <div style="padding: 36px;">
          <h3 style="font-size: 26px; font-weight: 800; margin-bottom: 14px; color: #FFFFFF; letter-spacing: -0.02em;">{{MAIN_TITLE}}</h3>
          <p style="font-size: 16px; line-height: 1.8; color: rgba(255, 255, 255, 0.7); margin-bottom: 24px;">{{MAIN_DESC}}</p>
          
          <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" class="lux-link" style="display: inline-flex; align-items: center; gap: 12px; text-decoration: none;">
            <span style="font-size: 15px; font-weight: 700; color: #FF8B36;">Подробнее</span>
            <div style="width: 32px; height: 32px; border-radius: 10px; background: rgba(255, 139, 54, 0.2); display: flex; align-items: center; justify-content: center; box-shadow: 0 0 20px rgba(255, 139, 54, 0.3);">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FF8B36" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </div>
          </a>
        </div>
      </div>
      
      <!-- Orange accent card -->
      <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" class="lux-card-dark" style="grid-column: span 5; position: relative; background: linear-gradient(145deg, rgba(255, 139, 54, 0.15), rgba(255, 139, 54, 0.05)); backdrop-filter: blur(20px); border: 1px solid rgba(255, 139, 54, 0.3); border-radius: 28px; padding: 36px; overflow: hidden; box-shadow: 0 0 40px rgba(255, 139, 54, 0.15), 0 25px 50px -12px rgba(0, 0, 0, 0.4); text-decoration: none;">
        <div style="position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 60%; height: 1px; background: linear-gradient(90deg, transparent, #FF8B36, transparent);"></div>
        <div style="position: absolute; top: 0; right: 0; width: 150px; height: 150px; background: radial-gradient(circle, rgba(255, 139, 54, 0.3), transparent 70%);"></div>
        
        <div style="position: relative; z-index: 5;">
          <div class="lux-icon" style="width: 52px; height: 52px; margin-bottom: 24px; border-radius: 16px; background: linear-gradient(135deg, #FF8B36, #FF6B10); display: flex; align-items: center; justify-content: center; box-shadow: 0 0 30px rgba(255, 139, 54, 0.5);">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
          </div>
          <h4 style="font-size: 20px; font-weight: 700; margin-bottom: 12px; color: #FFFFFF;">{{FEATURE_1_TITLE}}</h4>
          <p style="font-size: 15px; line-height: 1.7; color: rgba(255, 255, 255, 0.7);">{{FEATURE_1_DESC}}</p>
        </div>
      </a>
      
      <!-- Blue accent card -->
      <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" class="lux-card" style="grid-column: span 5; position: relative; background: linear-gradient(145deg, rgba(45, 140, 255, 0.15), rgba(45, 140, 255, 0.05)); backdrop-filter: blur(20px); border: 1px solid rgba(45, 140, 255, 0.3); border-radius: 28px; padding: 36px; overflow: hidden; box-shadow: 0 0 40px rgba(45, 140, 255, 0.15), 0 25px 50px -12px rgba(0, 0, 0, 0.4); text-decoration: none;">
        <div style="position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 60%; height: 1px; background: linear-gradient(90deg, transparent, #2D8CFF, transparent);"></div>
        <div style="position: relative; z-index: 5;">
          <div class="lux-icon lux-icon-blue" style="width: 52px; height: 52px; margin-bottom: 24px; border-radius: 16px; background: linear-gradient(135deg, #2D8CFF, #1A6FD9); display: flex; align-items: center; justify-content: center; box-shadow: 0 0 30px rgba(45, 140, 255, 0.5);">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <h4 style="font-size: 20px; font-weight: 700; margin-bottom: 12px; color: #FFFFFF;">{{FEATURE_2_TITLE}}</h4>
          <p style="font-size: 15px; line-height: 1.7; color: rgba(255, 255, 255, 0.7);">{{FEATURE_2_DESC}}</p>
        </div>
      </a>
      
      <!-- Small cards row -->
      <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" class="lux-card" style="grid-column: span 6; position: relative; background: linear-gradient(145deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.02)); backdrop-filter: blur(20px); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 24px; padding: 32px; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1); text-decoration: none;">
        <div style="position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 60%; height: 1px; background: linear-gradient(90deg, transparent, #FF8B36, transparent);"></div>
        <div class="lux-icon" style="width: 48px; height: 48px; margin-bottom: 20px; border-radius: 14px; background: linear-gradient(135deg, rgba(255, 139, 54, 0.2), rgba(255, 139, 54, 0.1)); border: 1px solid rgba(255, 139, 54, 0.3); display: flex; align-items: center; justify-content: center; box-shadow: 0 0 20px rgba(255, 139, 54, 0.2);">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FF8B36" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
        </div>
        <h4 style="font-size: 18px; font-weight: 700; margin-bottom: 10px; color: #FFFFFF;">{{FEATURE_3_TITLE}}</h4>
        <p style="font-size: 14px; line-height: 1.7; color: rgba(255, 255, 255, 0.7);">{{FEATURE_3_DESC}}</p>
      </a>
      
      <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" class="lux-card" style="grid-column: span 6; position: relative; background: linear-gradient(145deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.02)); backdrop-filter: blur(20px); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 24px; padding: 32px; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1); text-decoration: none;">
        <div style="position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 60%; height: 1px; background: linear-gradient(90deg, transparent, #2D8CFF, transparent);"></div>
        <div class="lux-icon lux-icon-blue" style="width: 48px; height: 48px; margin-bottom: 20px; border-radius: 14px; background: linear-gradient(135deg, rgba(45, 140, 255, 0.2), rgba(45, 140, 255, 0.1)); border: 1px solid rgba(45, 140, 255, 0.3); display: flex; align-items: center; justify-content: center; box-shadow: 0 0 20px rgba(45, 140, 255, 0.2);">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2D8CFF" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
        </div>
        <h4 style="font-size: 18px; font-weight: 700; margin-bottom: 10px; color: #FFFFFF;">{{FEATURE_4_TITLE}}</h4>
        <p style="font-size: 14px; line-height: 1.7; color: rgba(255, 255, 255, 0.7);">{{FEATURE_4_DESC}}</p>
      </a>
    </div>
  </div>
</div>`
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TEMPLATE 3: PROCESS STEPS - Timeline с изображениями шагов
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "process-steps",
    name: "Шаги процесса",
    description: "Визуальная timeline с изображениями шагов",
    useCase: "Как работает продукт, этапы процесса",
    placeholders: ["{{TITLE}}", "{{STEP_1_IMAGE}}", "{{STEP_1_TITLE}}", "{{STEP_1_DESC}}", "{{STEP_2_IMAGE}}", "{{STEP_2_TITLE}}", "{{STEP_2_DESC}}", "{{STEP_3_IMAGE}}", "{{STEP_3_TITLE}}", "{{STEP_3_DESC}}", "{{STEP_4_IMAGE}}", "{{STEP_4_TITLE}}", "{{STEP_4_DESC}}"],
    html: `<div style="position: relative; padding: 64px 56px; border-radius: 32px; background: linear-gradient(145deg, #0a0a0f 0%, #1a1a2e 50%, #16213e 100%); overflow: hidden;">
  
  <!-- Animated mesh gradient background -->
  <div style="position: absolute; inset: 0; background: 
    radial-gradient(ellipse 80% 50% at 50% 0%, rgba(255, 139, 54, 0.2) 0%, transparent 50%),
    radial-gradient(ellipse 60% 40% at 20% 100%, rgba(45, 140, 255, 0.15) 0%, transparent 50%),
    radial-gradient(ellipse 60% 40% at 80% 100%, rgba(255, 139, 54, 0.1) 0%, transparent 50%);"></div>
  
  <!-- Noise texture overlay -->
  <div style="position: absolute; inset: 0; opacity: 0.4; background-image: url('data:image/svg+xml,%3Csvg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E'); mix-blend-mode: overlay;"></div>
  
  <!-- Grid pattern -->
  <div style="position: absolute; inset: 0; background-image: linear-gradient(rgba(255, 139, 54, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 139, 54, 0.03) 1px, transparent 1px); background-size: 60px 60px;"></div>
  
  <div style="position: relative; z-index: 10;">
    
    <!-- Section header -->
    <div style="text-align: center; margin-bottom: 64px;">
      <h2 style="font-size: 40px; font-weight: 800; letter-spacing: -0.02em; background: linear-gradient(135deg, #FFFFFF 0%, rgba(255, 255, 255, 0.8) 50%, #FF8B36 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">{{TITLE}}</h2>
    </div>
    
    <!-- Timeline grid -->
    <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; position: relative;">
      
      <!-- Glowing connector line -->
      <div style="position: absolute; top: 80px; left: 12.5%; right: 12.5%; height: 4px; background: linear-gradient(90deg, #FF8B36, #2D8CFF, #FF8B36, #2D8CFF); border-radius: 999px; box-shadow: 0 0 20px rgba(255, 139, 54, 0.4), 0 0 40px rgba(45, 140, 255, 0.3); z-index: 0;"></div>
      
      <!-- Step 1 -->
      <div style="position: relative; z-index: 10; text-align: center;">
        <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" class="lux-step" style="display: flex; width: 160px; height: 160px; margin: 0 auto 24px; border-radius: 28px; background: linear-gradient(145deg, #FF8B36, #FF6B10); align-items: center; justify-content: center; box-shadow: 0 0 0 4px rgba(255, 139, 54, 0.3), 0 0 40px rgba(255, 139, 54, 0.4), 0 20px 40px -10px rgba(0, 0, 0, 0.5); overflow: hidden; position: relative;">
          <img src="{{STEP_1_IMAGE}}" alt="{{STEP_1_TITLE}}" style="width: 100%; height: 100%; object-fit: cover;" />
          <div style="position: absolute; inset: 0; background: linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.7) 100%);"></div>
          <span style="position: absolute; bottom: 12px; font-size: 32px; font-weight: 800; color: #FFFFFF; text-shadow: 0 0 20px rgba(255, 139, 54, 0.8);">1</span>
        </a>
        <h4 style="font-size: 18px; font-weight: 700; margin-bottom: 12px; color: #FFFFFF;">{{STEP_1_TITLE}}</h4>
        <p style="font-size: 14px; line-height: 1.6; color: rgba(255, 255, 255, 0.7);">{{STEP_1_DESC}}</p>
      </div>
      
      <!-- Step 2 -->
      <div style="position: relative; z-index: 10; text-align: center;">
        <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" class="lux-step lux-step-blue" style="display: flex; width: 160px; height: 160px; margin: 0 auto 24px; border-radius: 28px; background: linear-gradient(145deg, #2D8CFF, #1A6FD9); align-items: center; justify-content: center; box-shadow: 0 0 0 4px rgba(45, 140, 255, 0.3), 0 0 40px rgba(45, 140, 255, 0.4), 0 20px 40px -10px rgba(0, 0, 0, 0.5); overflow: hidden; position: relative;">
          <img src="{{STEP_2_IMAGE}}" alt="{{STEP_2_TITLE}}" style="width: 100%; height: 100%; object-fit: cover;" />
          <div style="position: absolute; inset: 0; background: linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.7) 100%);"></div>
          <span style="position: absolute; bottom: 12px; font-size: 32px; font-weight: 800; color: #FFFFFF; text-shadow: 0 0 20px rgba(45, 140, 255, 0.8);">2</span>
        </a>
        <h4 style="font-size: 18px; font-weight: 700; margin-bottom: 12px; color: #FFFFFF;">{{STEP_2_TITLE}}</h4>
        <p style="font-size: 14px; line-height: 1.6; color: rgba(255, 255, 255, 0.7);">{{STEP_2_DESC}}</p>
      </div>
      
      <!-- Step 3 -->
      <div style="position: relative; z-index: 10; text-align: center;">
        <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" class="lux-step" style="display: flex; width: 160px; height: 160px; margin: 0 auto 24px; border-radius: 28px; background: linear-gradient(145deg, #FF8B36, #FF6B10); align-items: center; justify-content: center; box-shadow: 0 0 0 4px rgba(255, 139, 54, 0.3), 0 0 40px rgba(255, 139, 54, 0.4), 0 20px 40px -10px rgba(0, 0, 0, 0.5); overflow: hidden; position: relative;">
          <img src="{{STEP_3_IMAGE}}" alt="{{STEP_3_TITLE}}" style="width: 100%; height: 100%; object-fit: cover;" />
          <div style="position: absolute; inset: 0; background: linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.7) 100%);"></div>
          <span style="position: absolute; bottom: 12px; font-size: 32px; font-weight: 800; color: #FFFFFF; text-shadow: 0 0 20px rgba(255, 139, 54, 0.8);">3</span>
        </a>
        <h4 style="font-size: 18px; font-weight: 700; margin-bottom: 12px; color: #FFFFFF;">{{STEP_3_TITLE}}</h4>
        <p style="font-size: 14px; line-height: 1.6; color: rgba(255, 255, 255, 0.7);">{{STEP_3_DESC}}</p>
      </div>
      
      <!-- Step 4 -->
      <div style="position: relative; z-index: 10; text-align: center;">
        <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" class="lux-step lux-step-blue" style="display: flex; width: 160px; height: 160px; margin: 0 auto 24px; border-radius: 28px; background: linear-gradient(145deg, #2D8CFF, #1A6FD9); align-items: center; justify-content: center; box-shadow: 0 0 0 4px rgba(45, 140, 255, 0.3), 0 0 40px rgba(45, 140, 255, 0.4), 0 20px 40px -10px rgba(0, 0, 0, 0.5); overflow: hidden; position: relative;">
          <img src="{{STEP_4_IMAGE}}" alt="{{STEP_4_TITLE}}" style="width: 100%; height: 100%; object-fit: cover;" />
          <div style="position: absolute; inset: 0; background: linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.7) 100%);"></div>
          <span style="position: absolute; bottom: 12px; font-size: 32px; font-weight: 800; color: #FFFFFF; text-shadow: 0 0 20px rgba(45, 140, 255, 0.8);">4</span>
        </a>
        <h4 style="font-size: 18px; font-weight: 700; margin-bottom: 12px; color: #FFFFFF;">{{STEP_4_TITLE}}</h4>
        <p style="font-size: 14px; line-height: 1.6; color: rgba(255, 255, 255, 0.7);">{{STEP_4_DESC}}</p>
      </div>
    </div>
  </div>
</div>`
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TEMPLATE 4: COMPARISON TABLE - Gradient bordered премиум таблица
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "comparison-table",
    name: "Сравнительная таблица",
    description: "Премиум таблица сравнения с gradient border",
    useCase: "Сравнение с конкурентами, преимущества AI",
    placeholders: ["{{TITLE}}", "{{COL_1_HEADER}}", "{{COL_2_HEADER}}", "{{ROW_1_LABEL}}", "{{ROW_1_COL1}}", "{{ROW_1_COL2}}", "{{ROW_2_LABEL}}", "{{ROW_2_COL1}}", "{{ROW_2_COL2}}", "{{ROW_3_LABEL}}", "{{ROW_3_COL1}}", "{{ROW_3_COL2}}", "{{ROW_4_LABEL}}", "{{ROW_4_COL1}}", "{{ROW_4_COL2}}", "{{ROW_5_LABEL}}", "{{ROW_5_COL1}}", "{{ROW_5_COL2}}"],
    html: `<div style="position: relative; padding: 64px 56px; border-radius: 32px; background: linear-gradient(145deg, #0a0a0f 0%, #1a1a2e 50%, #0f0f1a 100%); overflow: hidden;">
  
  <!-- Animated gradient orbs -->
  <div style="position: absolute; top: 0; left: 0; width: 400px; height: 400px; background: radial-gradient(circle, rgba(255, 139, 54, 0.2), transparent 60%); filter: blur(80px); animation: float 15s ease-in-out infinite;"></div>
  <div style="position: absolute; bottom: 0; right: 0; width: 350px; height: 350px; background: radial-gradient(circle, rgba(45, 140, 255, 0.15), transparent 60%); filter: blur(70px); animation: float 12s ease-in-out infinite reverse;"></div>
  
  <!-- Grid pattern -->
  <div style="position: absolute; inset: 0; background-image: linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px); background-size: 50px 50px;"></div>
  
  <div style="position: relative; z-index: 10;">
    
    <!-- Header -->
    <div style="text-align: center; margin-bottom: 48px;">
      <h2 style="font-size: 40px; font-weight: 800; color: #FFFFFF; letter-spacing: -0.02em;">{{TITLE}}</h2>
    </div>
    
    <!-- Gradient bordered table container -->
    <div style="position: relative; padding: 2px; border-radius: 24px; background: linear-gradient(135deg, rgba(255, 139, 54, 0.5), rgba(45, 140, 255, 0.3), rgba(255, 139, 54, 0.5)); overflow: hidden;">
      <div style="background: linear-gradient(145deg, rgba(15, 15, 25, 0.98), rgba(20, 20, 35, 0.95)); backdrop-filter: blur(20px); border-radius: 22px; overflow: hidden;">
        
        <!-- Table header -->
        <div style="display: grid; grid-template-columns: 2fr 1fr 1fr; background: linear-gradient(180deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.03)); border-bottom: 1px solid rgba(255, 255, 255, 0.08);">
          <div style="padding: 24px 32px; font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; color: rgba(255, 255, 255, 0.5);">Критерий</div>
          <div style="padding: 24px 32px; text-align: center; font-size: 15px; font-weight: 700; color: #FF8B36; background: linear-gradient(180deg, rgba(255, 139, 54, 0.15), transparent); border-left: 1px solid rgba(255, 255, 255, 0.05);">
            <div style="display: flex; align-items: center; justify-content: center; gap: 8px;">
              <div style="width: 8px; height: 8px; border-radius: 50%; background: #FF8B36; box-shadow: 0 0 12px #FF8B36;"></div>
              {{COL_1_HEADER}}
            </div>
          </div>
          <div style="padding: 24px 32px; text-align: center; font-size: 15px; font-weight: 600; color: rgba(255, 255, 255, 0.5); border-left: 1px solid rgba(255, 255, 255, 0.05);">{{COL_2_HEADER}}</div>
        </div>
        
        <!-- Table rows with hover -->
        <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" class="lux-row" style="display: grid; grid-template-columns: 2fr 1fr 1fr; border-bottom: 1px solid rgba(255, 255, 255, 0.05); text-decoration: none;">
          <div style="padding: 22px 32px; font-size: 16px; font-weight: 500; color: #FFFFFF;">{{ROW_1_LABEL}}</div>
          <div style="padding: 22px 32px; text-align: center; font-size: 16px; font-weight: 700; color: #FF8B36; border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_1_COL1}}</div>
          <div style="padding: 22px 32px; text-align: center; font-size: 16px; color: rgba(255, 255, 255, 0.4); border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_1_COL2}}</div>
        </a>
        
        <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" class="lux-row" style="display: grid; grid-template-columns: 2fr 1fr 1fr; background: rgba(255, 255, 255, 0.02); border-bottom: 1px solid rgba(255, 255, 255, 0.05); text-decoration: none;">
          <div style="padding: 22px 32px; font-size: 16px; font-weight: 500; color: #FFFFFF;">{{ROW_2_LABEL}}</div>
          <div style="padding: 22px 32px; text-align: center; font-size: 16px; font-weight: 700; color: #FF8B36; border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_2_COL1}}</div>
          <div style="padding: 22px 32px; text-align: center; font-size: 16px; color: rgba(255, 255, 255, 0.4); border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_2_COL2}}</div>
        </a>
        
        <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" class="lux-row" style="display: grid; grid-template-columns: 2fr 1fr 1fr; border-bottom: 1px solid rgba(255, 255, 255, 0.05); text-decoration: none;">
          <div style="padding: 22px 32px; font-size: 16px; font-weight: 500; color: #FFFFFF;">{{ROW_3_LABEL}}</div>
          <div style="padding: 22px 32px; text-align: center; font-size: 16px; font-weight: 700; color: #FF8B36; border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_3_COL1}}</div>
          <div style="padding: 22px 32px; text-align: center; font-size: 16px; color: rgba(255, 255, 255, 0.4); border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_3_COL2}}</div>
        </a>
        
        <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" class="lux-row" style="display: grid; grid-template-columns: 2fr 1fr 1fr; background: rgba(255, 255, 255, 0.02); border-bottom: 1px solid rgba(255, 255, 255, 0.05); text-decoration: none;">
          <div style="padding: 22px 32px; font-size: 16px; font-weight: 500; color: #FFFFFF;">{{ROW_4_LABEL}}</div>
          <div style="padding: 22px 32px; text-align: center; font-size: 16px; font-weight: 700; color: #FF8B36; border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_4_COL1}}</div>
          <div style="padding: 22px 32px; text-align: center; font-size: 16px; color: rgba(255, 255, 255, 0.4); border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_4_COL2}}</div>
        </a>
        
        <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" class="lux-row" style="display: grid; grid-template-columns: 2fr 1fr 1fr; text-decoration: none;">
          <div style="padding: 22px 32px; font-size: 16px; font-weight: 500; color: #FFFFFF;">{{ROW_5_LABEL}}</div>
          <div style="padding: 22px 32px; text-align: center; font-size: 16px; font-weight: 700; color: #2D8CFF; text-shadow: 0 0 20px rgba(45, 140, 255, 0.5); border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_5_COL1}}</div>
          <div style="padding: 22px 32px; text-align: center; font-size: 16px; color: rgba(255, 255, 255, 0.4); border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_5_COL2}}</div>
        </a>
      </div>
    </div>
  </div>
  
  <style>
    @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-30px); } }
  </style>
</div>`
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TEMPLATE 5: PRICING CARDS - Glass tier карточки
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "pricing-cards",
    name: "Карточки тарифов",
    description: "Премиум карточки тарифов с glassmorphism",
    useCase: "Цены, тарифы, стоимость услуг",
    placeholders: ["{{TITLE}}", "{{PLAN_1_NAME}}", "{{PLAN_1_PRICE}}", "{{PLAN_1_PERIOD}}", "{{PLAN_1_DESC}}", "{{PLAN_1_FEATURES}}", "{{PLAN_2_NAME}}", "{{PLAN_2_PRICE}}", "{{PLAN_2_PERIOD}}", "{{PLAN_2_DESC}}", "{{PLAN_2_FEATURES}}", "{{PLAN_3_NAME}}", "{{PLAN_3_PRICE}}", "{{PLAN_3_PERIOD}}", "{{PLAN_3_DESC}}", "{{PLAN_3_FEATURES}}"],
    html: `<div style="position: relative; padding: 64px 48px; border-radius: 32px; background: linear-gradient(145deg, #0a0a0f 0%, #1a1a2e 50%, #16213e 100%); overflow: hidden;">
  
  <!-- Animated mesh gradient background -->
  <div style="position: absolute; inset: 0; background: 
    radial-gradient(ellipse 80% 50% at 50% 0%, rgba(255, 139, 54, 0.2) 0%, transparent 50%),
    radial-gradient(ellipse 60% 60% at 0% 50%, rgba(45, 140, 255, 0.15) 0%, transparent 50%),
    radial-gradient(ellipse 60% 60% at 100% 50%, rgba(255, 139, 54, 0.1) 0%, transparent 50%);"></div>
  
  <!-- Noise texture overlay -->
  <div style="position: absolute; inset: 0; opacity: 0.4; background-image: url('data:image/svg+xml,%3Csvg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E'); mix-blend-mode: overlay;"></div>
  
  <!-- Grid pattern -->
  <div style="position: absolute; inset: 0; background-image: linear-gradient(rgba(255, 139, 54, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 139, 54, 0.03) 1px, transparent 1px); background-size: 60px 60px;"></div>
  
  <div style="position: relative; z-index: 10;">
    
    <!-- Header -->
    <div style="text-align: center; margin-bottom: 56px;">
      <h2 style="font-size: 40px; font-weight: 800; letter-spacing: -0.02em; background: linear-gradient(135deg, #FFFFFF 0%, rgba(255, 255, 255, 0.8) 50%, #FF8B36 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">{{TITLE}}</h2>
    </div>
    
    <!-- Pricing grid -->
    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; align-items: stretch;">
      
      <!-- Plan 1 -->
      <div class="lux-pricing" style="position: relative; background: linear-gradient(145deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.02)); backdrop-filter: blur(20px); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 28px; padding: 40px; display: flex; flex-direction: column; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1);">
        <div style="position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 60%; height: 1px; background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);"></div>
        <div style="margin-bottom: 28px;">
          <h3 style="font-size: 22px; font-weight: 700; margin-bottom: 10px; color: #FFFFFF;">{{PLAN_1_NAME}}</h3>
          <p style="font-size: 15px; color: rgba(255, 255, 255, 0.6);">{{PLAN_1_DESC}}</p>
        </div>
        <div style="margin-bottom: 32px;">
          <span style="font-size: 48px; font-weight: 800; color: #FFFFFF; letter-spacing: -0.02em;">{{PLAN_1_PRICE}}</span>
          <span style="font-size: 15px; color: rgba(255, 255, 255, 0.5);">{{PLAN_1_PERIOD}}</span>
        </div>
        <ul style="flex-grow: 1; margin-bottom: 32px; color: rgba(255, 255, 255, 0.8); padding: 0; list-style: none; display: flex; flex-direction: column; gap: 14px;">
          {{PLAN_1_FEATURES}}
        </ul>
        <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" class="lux-btn-secondary"
           style="display: block; text-align: center; padding: 18px 28px; border-radius: 16px; font-weight: 600; font-size: 16px; background: rgba(255, 255, 255, 0.1); border: 1px solid rgba(255, 255, 255, 0.2); color: #FFFFFF; text-decoration: none;">
          Выбрать план
        </a>
      </div>
      
      <!-- Plan 2 (Featured) -->
      <div class="lux-pricing lux-pricing-featured" style="position: relative; background: linear-gradient(145deg, rgba(255, 139, 54, 0.15), rgba(255, 139, 54, 0.05)); backdrop-filter: blur(20px); border: 1px solid rgba(255, 139, 54, 0.3); border-radius: 28px; padding: 40px; display: flex; flex-direction: column; box-shadow: 0 0 60px rgba(255, 139, 54, 0.2), 0 25px 60px -15px rgba(0, 0, 0, 0.4); transform: scale(1.04); z-index: 2;">
        
        <!-- Gradient glow effect -->
        <div style="position: absolute; inset: -1px; border-radius: 29px; background: linear-gradient(145deg, rgba(255, 139, 54, 0.5), rgba(45, 140, 255, 0.3), rgba(255, 139, 54, 0.5)); z-index: -1;"></div>
        <div style="position: absolute; inset: 0; border-radius: 28px; background: linear-gradient(145deg, #0f0f1a, #1a1a2e); z-index: -1;"></div>
        
        <!-- Top accent line -->
        <div style="position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 80%; height: 2px; background: linear-gradient(90deg, transparent, #FF8B36, transparent); box-shadow: 0 0 20px rgba(255, 139, 54, 0.5);"></div>
        
        <!-- Badge -->
        <div style="position: absolute; top: -14px; left: 50%; transform: translateX(-50%); padding: 10px 24px; border-radius: 999px; background: linear-gradient(135deg, #FF8B36, #FF6B10); font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #FFFFFF; box-shadow: 0 0 30px rgba(255, 139, 54, 0.5);">Рекомендуем</div>
        
        <div style="position: relative; z-index: 5;">
          <div style="margin-bottom: 28px;">
            <h3 style="font-size: 22px; font-weight: 700; margin-bottom: 10px; color: #FFFFFF;">{{PLAN_2_NAME}}</h3>
            <p style="font-size: 15px; color: rgba(255, 255, 255, 0.6);">{{PLAN_2_DESC}}</p>
          </div>
          <div style="margin-bottom: 32px;">
            <span style="font-size: 48px; font-weight: 800; color: #FF8B36; letter-spacing: -0.02em; text-shadow: 0 0 40px rgba(255, 139, 54, 0.5);">{{PLAN_2_PRICE}}</span>
            <span style="font-size: 15px; color: rgba(255, 255, 255, 0.5);">{{PLAN_2_PERIOD}}</span>
          </div>
          <ul style="flex-grow: 1; margin-bottom: 32px; color: rgba(255, 255, 255, 0.8); padding: 0; list-style: none; display: flex; flex-direction: column; gap: 14px;">
            {{PLAN_2_FEATURES}}
          </ul>
          <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" class="lux-btn-primary"
             style="display: block; text-align: center; padding: 18px 28px; border-radius: 16px; font-weight: 700; font-size: 16px; background: linear-gradient(135deg, #FF8B36, #FF6B10); color: #FFFFFF; text-decoration: none; box-shadow: 0 0 30px rgba(255, 139, 54, 0.4);">
            Начать бесплатно
          </a>
        </div>
      </div>
      
      <!-- Plan 3 -->
      <div class="lux-pricing" style="position: relative; background: linear-gradient(145deg, rgba(45, 140, 255, 0.1), rgba(45, 140, 255, 0.03)); backdrop-filter: blur(20px); border: 1px solid rgba(45, 140, 255, 0.2); border-radius: 28px; padding: 40px; display: flex; flex-direction: column; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1);">
        <div style="position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 60%; height: 1px; background: linear-gradient(90deg, transparent, #2D8CFF, transparent);"></div>
        <div style="margin-bottom: 28px;">
          <h3 style="font-size: 22px; font-weight: 700; margin-bottom: 10px; color: #FFFFFF;">{{PLAN_3_NAME}}</h3>
          <p style="font-size: 15px; color: rgba(255, 255, 255, 0.6);">{{PLAN_3_DESC}}</p>
        </div>
        <div style="margin-bottom: 32px;">
          <span style="font-size: 48px; font-weight: 800; color: #2D8CFF; letter-spacing: -0.02em; text-shadow: 0 0 40px rgba(45, 140, 255, 0.5);">{{PLAN_3_PRICE}}</span>
          <span style="font-size: 15px; color: rgba(255, 255, 255, 0.5);">{{PLAN_3_PERIOD}}</span>
        </div>
        <ul style="flex-grow: 1; margin-bottom: 32px; color: rgba(255, 255, 255, 0.8); padding: 0; list-style: none; display: flex; flex-direction: column; gap: 14px;">
          {{PLAN_3_FEATURES}}
        </ul>
        <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" class="lux-btn-secondary"
           style="display: block; text-align: center; padding: 18px 28px; border-radius: 16px; font-weight: 600; font-size: 16px; background: rgba(45, 140, 255, 0.2); border: 1px solid rgba(45, 140, 255, 0.3); color: #FFFFFF; text-decoration: none;">
          Связаться с нами
        </a>
      </div>
    </div>
  </div>
</div>`
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TEMPLATE 6: STATS SHOWCASE - Floating orb метрики с фото
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "stats-showcase",
    name: "Витрина статистики",
    description: "Floating метрики с glow эффектами и фото",
    useCase: "Результаты, экономия, эффективность",
    placeholders: ["{{TITLE}}", "{{SUBTITLE}}", "{{IMAGE}}", "{{STAT_1_VALUE}}", "{{STAT_1_LABEL}}", "{{STAT_2_VALUE}}", "{{STAT_2_LABEL}}", "{{STAT_3_VALUE}}", "{{STAT_3_LABEL}}", "{{STAT_4_VALUE}}", "{{STAT_4_LABEL}}"],
    html: `<div style="position: relative; padding: 72px 56px; border-radius: 32px; background: linear-gradient(145deg, #0a0a0f 0%, #1a1a2e 50%, #0f0f1a 100%); overflow: hidden;">
  
  <!-- Animated orbs -->
  <div style="position: absolute; top: 10%; left: 15%; width: 300px; height: 300px; background: radial-gradient(circle, rgba(255, 139, 54, 0.2), transparent 60%); filter: blur(80px); animation: floatSlow 20s ease-in-out infinite;"></div>
  <div style="position: absolute; bottom: 10%; right: 15%; width: 250px; height: 250px; background: radial-gradient(circle, rgba(45, 140, 255, 0.15), transparent 60%); filter: blur(70px); animation: floatSlow 15s ease-in-out infinite reverse;"></div>
  
  <!-- Noise -->
  <div style="position: absolute; inset: 0; background-image: url('data:image/svg+xml,%3Csvg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E'); opacity: 0.4; mix-blend-mode: overlay;"></div>
  
  <div style="position: relative; z-index: 10;">
    
    <!-- Header with image -->
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: center; margin-bottom: 64px;">
      <div>
        <div class="lux-badge" style="display: inline-flex; padding: 12px 28px; margin-bottom: 24px; border-radius: 999px; background: linear-gradient(135deg, rgba(255, 139, 54, 0.2), rgba(255, 139, 54, 0.05)); border: 1px solid rgba(255, 139, 54, 0.3); backdrop-filter: blur(10px);">
          <span style="font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; color: #FF8B36;">{{SUBTITLE}}</span>
        </div>
        <h2 style="font-size: 40px; font-weight: 800; color: #FFFFFF; letter-spacing: -0.02em; margin-bottom: 24px;">{{TITLE}}</h2>
        <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" class="lux-btn-primary"
           style="display: inline-flex; align-items: center; gap: 12px; padding: 18px 36px; border-radius: 16px; font-weight: 700; font-size: 16px; background: linear-gradient(135deg, #FF8B36, #FF6B10); color: #FFFFFF; text-decoration: none; box-shadow: 0 8px 25px -5px rgba(255, 139, 54, 0.5);">
          Узнать подробнее
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </a>
      </div>
      <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" style="display: block; position: relative; padding: 3px; border-radius: 24px; background: linear-gradient(145deg, rgba(255, 139, 54, 0.4), rgba(45, 140, 255, 0.3));">
        <img class="lux-image" src="{{IMAGE}}" alt="Statistics" style="display: block; width: 100%; border-radius: 21px; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);" />
      </a>
    </div>
    
    <!-- Stats grid -->
    <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 28px;">
      
      <div class="lux-metric" style="position: relative; background: linear-gradient(145deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.02)); backdrop-filter: blur(20px); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 28px; padding: 36px 28px; text-align: center; overflow: hidden; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1);">
        <div style="position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 100px; height: 2px; background: linear-gradient(90deg, transparent, #FF8B36, transparent);"></div>
        <div style="font-size: 48px; font-weight: 800; margin-bottom: 12px; color: #FF8B36; text-shadow: 0 0 60px rgba(255, 139, 54, 0.6);">{{STAT_1_VALUE}}</div>
        <div style="font-size: 16px; font-weight: 600; color: #FFFFFF;">{{STAT_1_LABEL}}</div>
      </div>
      
      <div class="lux-metric lux-metric-blue" style="position: relative; background: linear-gradient(145deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.02)); backdrop-filter: blur(20px); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 28px; padding: 36px 28px; text-align: center; overflow: hidden; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1); transform: translateY(-16px);">
        <div style="position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 100px; height: 2px; background: linear-gradient(90deg, transparent, #2D8CFF, transparent);"></div>
        <div style="font-size: 48px; font-weight: 800; margin-bottom: 12px; color: #2D8CFF; text-shadow: 0 0 60px rgba(45, 140, 255, 0.6);">{{STAT_2_VALUE}}</div>
        <div style="font-size: 16px; font-weight: 600; color: #FFFFFF;">{{STAT_2_LABEL}}</div>
      </div>
      
      <div class="lux-metric" style="position: relative; background: linear-gradient(145deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.02)); backdrop-filter: blur(20px); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 28px; padding: 36px 28px; text-align: center; overflow: hidden; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1); transform: translateY(-16px);">
        <div style="position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 100px; height: 2px; background: linear-gradient(90deg, transparent, #FF8B36, transparent);"></div>
        <div style="font-size: 48px; font-weight: 800; margin-bottom: 12px; color: #FF8B36; text-shadow: 0 0 60px rgba(255, 139, 54, 0.6);">{{STAT_3_VALUE}}</div>
        <div style="font-size: 16px; font-weight: 600; color: #FFFFFF;">{{STAT_3_LABEL}}</div>
      </div>
      
      <div class="lux-metric lux-metric-blue" style="position: relative; background: linear-gradient(145deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.02)); backdrop-filter: blur(20px); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 28px; padding: 36px 28px; text-align: center; overflow: hidden; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1);">
        <div style="position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 100px; height: 2px; background: linear-gradient(90deg, transparent, #2D8CFF, transparent);"></div>
        <div style="font-size: 48px; font-weight: 800; margin-bottom: 12px; color: #2D8CFF; text-shadow: 0 0 60px rgba(45, 140, 255, 0.6);">{{STAT_4_VALUE}}</div>
        <div style="font-size: 16px; font-weight: 600; color: #FFFFFF;">{{STAT_4_LABEL}}</div>
      </div>
    </div>
  </div>
  
  <style>
    @keyframes floatSlow { 0%, 100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-40px) scale(1.1); } }
  </style>
</div>`
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TEMPLATE 7: IMAGE GALLERY - Mockup showcase
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "image-gallery",
    name: "Галерея изображений",
    description: "Премиум галерея с hover zoom",
    useCase: "Демонстрация интерфейса, аналитика",
    placeholders: ["{{TITLE}}", "{{IMAGE_1}}", "{{IMAGE_1_TITLE}}", "{{IMAGE_1_DESC}}", "{{IMAGE_2}}", "{{IMAGE_2_TITLE}}", "{{IMAGE_2_DESC}}", "{{IMAGE_3}}", "{{IMAGE_3_TITLE}}", "{{IMAGE_3_DESC}}"],
    html: `<div style="position: relative; padding: 64px 56px; border-radius: 32px; background: linear-gradient(145deg, #0a0a0f 0%, #1a1a2e 50%, #16213e 100%); overflow: hidden;">
  
  <!-- Animated mesh gradient background -->
  <div style="position: absolute; inset: 0; background: 
    radial-gradient(ellipse 60% 40% at 20% 20%, rgba(255, 139, 54, 0.2) 0%, transparent 50%),
    radial-gradient(ellipse 50% 50% at 80% 80%, rgba(45, 140, 255, 0.15) 0%, transparent 50%);"></div>
  
  <!-- Noise texture overlay -->
  <div style="position: absolute; inset: 0; opacity: 0.4; background-image: url('data:image/svg+xml,%3Csvg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E'); mix-blend-mode: overlay;"></div>
  
  <!-- Grid pattern -->
  <div style="position: absolute; inset: 0; background-image: linear-gradient(rgba(255, 139, 54, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 139, 54, 0.03) 1px, transparent 1px); background-size: 60px 60px;"></div>
  
  <div style="position: relative; z-index: 10;">
    
    <div style="text-align: center; margin-bottom: 56px;">
      <h2 style="font-size: 40px; font-weight: 800; letter-spacing: -0.02em; background: linear-gradient(135deg, #FFFFFF 0%, rgba(255, 255, 255, 0.8) 50%, #FF8B36 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">{{TITLE}}</h2>
    </div>
    
    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px;">
      
      <div class="lux-card" style="position: relative; background: linear-gradient(145deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.02)); backdrop-filter: blur(20px); border: 1px solid rgba(255, 139, 54, 0.2); border-radius: 24px; overflow: hidden; box-shadow: 0 0 40px rgba(255, 139, 54, 0.1), 0 25px 50px -12px rgba(0, 0, 0, 0.4);">
        <div style="position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 60%; height: 1px; background: linear-gradient(90deg, transparent, #FF8B36, transparent);"></div>
        <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" style="display: block; position: relative; overflow: hidden;">
          <div style="position: absolute; inset: 0; background: linear-gradient(180deg, transparent 40%, rgba(0, 0, 0, 0.8) 100%); z-index: 2;"></div>
          <img class="lux-image" src="{{IMAGE_1}}" alt="{{IMAGE_1_TITLE}}" style="width: 100%; height: 220px; object-fit: cover;" />
        </a>
        <div style="padding: 28px;">
          <h4 style="font-size: 18px; font-weight: 700; margin-bottom: 10px; color: #FFFFFF;">{{IMAGE_1_TITLE}}</h4>
          <p style="font-size: 15px; line-height: 1.7; color: rgba(255, 255, 255, 0.7); margin-bottom: 16px;">{{IMAGE_1_DESC}}</p>
          <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" class="lux-link" style="display: inline-flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 600; color: #FF8B36; text-decoration: none;">
            Подробнее <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
        </div>
      </div>
      
      <div class="lux-card" style="position: relative; background: linear-gradient(145deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.02)); backdrop-filter: blur(20px); border: 1px solid rgba(45, 140, 255, 0.2); border-radius: 24px; overflow: hidden; box-shadow: 0 0 40px rgba(45, 140, 255, 0.1), 0 25px 50px -12px rgba(0, 0, 0, 0.4); transform: translateY(-20px);">
        <div style="position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 60%; height: 1px; background: linear-gradient(90deg, transparent, #2D8CFF, transparent);"></div>
        <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" style="display: block; position: relative; overflow: hidden;">
          <div style="position: absolute; inset: 0; background: linear-gradient(180deg, transparent 40%, rgba(0, 0, 0, 0.8) 100%); z-index: 2;"></div>
          <img class="lux-image" src="{{IMAGE_2}}" alt="{{IMAGE_2_TITLE}}" style="width: 100%; height: 220px; object-fit: cover;" />
        </a>
        <div style="padding: 28px;">
          <h4 style="font-size: 18px; font-weight: 700; margin-bottom: 10px; color: #FFFFFF;">{{IMAGE_2_TITLE}}</h4>
          <p style="font-size: 15px; line-height: 1.7; color: rgba(255, 255, 255, 0.7); margin-bottom: 16px;">{{IMAGE_2_DESC}}</p>
          <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" class="lux-link" style="display: inline-flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 600; color: #2D8CFF; text-decoration: none;">
            Подробнее <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
        </div>
      </div>
      
      <div class="lux-card" style="position: relative; background: linear-gradient(145deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.02)); backdrop-filter: blur(20px); border: 1px solid rgba(255, 139, 54, 0.2); border-radius: 24px; overflow: hidden; box-shadow: 0 0 40px rgba(255, 139, 54, 0.1), 0 25px 50px -12px rgba(0, 0, 0, 0.4);">
        <div style="position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 60%; height: 1px; background: linear-gradient(90deg, transparent, #FF8B36, transparent);"></div>
        <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" style="display: block; position: relative; overflow: hidden;">
          <div style="position: absolute; inset: 0; background: linear-gradient(180deg, transparent 40%, rgba(0, 0, 0, 0.8) 100%); z-index: 2;"></div>
          <img class="lux-image" src="{{IMAGE_3}}" alt="{{IMAGE_3_TITLE}}" style="width: 100%; height: 220px; object-fit: cover;" />
        </a>
        <div style="padding: 28px;">
          <h4 style="font-size: 18px; font-weight: 700; margin-bottom: 10px; color: #FFFFFF;">{{IMAGE_3_TITLE}}</h4>
          <p style="font-size: 15px; line-height: 1.7; color: rgba(255, 255, 255, 0.7); margin-bottom: 16px;">{{IMAGE_3_DESC}}</p>
          <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" class="lux-link" style="display: inline-flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 600; color: #FF8B36; text-decoration: none;">
            Подробнее <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
        </div>
      </div>
    </div>
  </div>
</div>`
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TEMPLATE 8: FAQ LIST - Accordion стиль
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "faq-list",
    name: "Список FAQ",
    description: "Премиум FAQ с animated borders",
    useCase: "Ответы на вопросы, FAQ",
    placeholders: ["{{TITLE}}", "{{Q1}}", "{{A1}}", "{{Q2}}", "{{A2}}", "{{Q3}}", "{{A3}}", "{{Q4}}", "{{A4}}", "{{Q5}}", "{{A5}}"],
    html: `<div style="position: relative; padding: 64px 56px; border-radius: 32px; background: linear-gradient(180deg, #fefefe 0%, #f8fafc 100%); overflow: hidden;">
  
  <div style="position: absolute; top: 0; right: 0; width: 400px; height: 400px; background: radial-gradient(circle, rgba(255, 139, 54, 0.08), transparent 60%);"></div>
  <div style="position: absolute; bottom: 0; left: 0; width: 300px; height: 300px; background: radial-gradient(circle, rgba(45, 140, 255, 0.06), transparent 60%);"></div>
  
  <div style="position: relative; z-index: 10; max-width: 900px; margin: 0 auto;">
    
    <div style="text-align: center; margin-bottom: 56px;">
      <h2 style="font-size: 40px; font-weight: 800; color: #0f172a; letter-spacing: -0.02em;">{{TITLE}}</h2>
    </div>
    
    <div style="display: flex; flex-direction: column; gap: 20px;">
      
      <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" class="lux-faq" style="position: relative; background: rgba(255, 255, 255, 0.95); border: 1px solid rgba(0, 0, 0, 0.06); border-radius: 20px; padding: 32px 36px; box-shadow: 0 2px 10px -2px rgba(0, 0, 0, 0.04); overflow: hidden; text-decoration: none;">
        <div style="display: flex; align-items: flex-start; gap: 20px;">
          <div class="lux-icon" style="width: 44px; height: 44px; flex-shrink: 0; border-radius: 14px; background: linear-gradient(135deg, #FF8B36, #FF6B10); display: flex; align-items: center; justify-content: center; box-shadow: 0 8px 20px -5px rgba(255, 139, 54, 0.4);">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          </div>
          <div style="flex: 1;">
            <h4 style="font-size: 18px; font-weight: 700; margin-bottom: 12px; color: #0f172a;">{{Q1}}</h4>
            <p style="font-size: 16px; line-height: 1.8; color: #64748b; margin: 0;">{{A1}}</p>
          </div>
        </div>
      </a>
      
      <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" class="lux-faq" style="position: relative; background: rgba(255, 255, 255, 0.95); border: 1px solid rgba(0, 0, 0, 0.06); border-radius: 20px; padding: 32px 36px; box-shadow: 0 2px 10px -2px rgba(0, 0, 0, 0.04); overflow: hidden; text-decoration: none;">
        <div style="display: flex; align-items: flex-start; gap: 20px;">
          <div class="lux-icon lux-icon-blue" style="width: 44px; height: 44px; flex-shrink: 0; border-radius: 14px; background: linear-gradient(135deg, #2D8CFF, #1A6FD9); display: flex; align-items: center; justify-content: center; box-shadow: 0 8px 20px -5px rgba(45, 140, 255, 0.4);">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          </div>
          <div style="flex: 1;">
            <h4 style="font-size: 18px; font-weight: 700; margin-bottom: 12px; color: #0f172a;">{{Q2}}</h4>
            <p style="font-size: 16px; line-height: 1.8; color: #64748b; margin: 0;">{{A2}}</p>
          </div>
        </div>
      </a>
      
      <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" class="lux-faq" style="position: relative; background: rgba(255, 255, 255, 0.95); border: 1px solid rgba(0, 0, 0, 0.06); border-radius: 20px; padding: 32px 36px; box-shadow: 0 2px 10px -2px rgba(0, 0, 0, 0.04); overflow: hidden; text-decoration: none;">
        <div style="display: flex; align-items: flex-start; gap: 20px;">
          <div class="lux-icon" style="width: 44px; height: 44px; flex-shrink: 0; border-radius: 14px; background: linear-gradient(135deg, #FF8B36, #FF6B10); display: flex; align-items: center; justify-content: center; box-shadow: 0 8px 20px -5px rgba(255, 139, 54, 0.4);">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          </div>
          <div style="flex: 1;">
            <h4 style="font-size: 18px; font-weight: 700; margin-bottom: 12px; color: #0f172a;">{{Q3}}</h4>
            <p style="font-size: 16px; line-height: 1.8; color: #64748b; margin: 0;">{{A3}}</p>
          </div>
        </div>
      </a>
      
      <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" class="lux-faq" style="position: relative; background: rgba(255, 255, 255, 0.95); border: 1px solid rgba(0, 0, 0, 0.06); border-radius: 20px; padding: 32px 36px; box-shadow: 0 2px 10px -2px rgba(0, 0, 0, 0.04); overflow: hidden; text-decoration: none;">
        <div style="display: flex; align-items: flex-start; gap: 20px;">
          <div class="lux-icon lux-icon-blue" style="width: 44px; height: 44px; flex-shrink: 0; border-radius: 14px; background: linear-gradient(135deg, #2D8CFF, #1A6FD9); display: flex; align-items: center; justify-content: center; box-shadow: 0 8px 20px -5px rgba(45, 140, 255, 0.4);">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          </div>
          <div style="flex: 1;">
            <h4 style="font-size: 18px; font-weight: 700; margin-bottom: 12px; color: #0f172a;">{{Q4}}</h4>
            <p style="font-size: 16px; line-height: 1.8; color: #64748b; margin: 0;">{{A4}}</p>
          </div>
        </div>
      </a>
      
      <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" class="lux-faq" style="position: relative; background: rgba(255, 255, 255, 0.95); border: 1px solid rgba(0, 0, 0, 0.06); border-radius: 20px; padding: 32px 36px; box-shadow: 0 2px 10px -2px rgba(0, 0, 0, 0.04); overflow: hidden; text-decoration: none;">
        <div style="display: flex; align-items: flex-start; gap: 20px;">
          <div class="lux-icon" style="width: 44px; height: 44px; flex-shrink: 0; border-radius: 14px; background: linear-gradient(135deg, #FF8B36, #FF6B10); display: flex; align-items: center; justify-content: center; box-shadow: 0 8px 20px -5px rgba(255, 139, 54, 0.4);">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          </div>
          <div style="flex: 1;">
            <h4 style="font-size: 18px; font-weight: 700; margin-bottom: 12px; color: #0f172a;">{{Q5}}</h4>
            <p style="font-size: 16px; line-height: 1.8; color: #64748b; margin: 0;">{{A5}}</p>
          </div>
        </div>
      </a>
    </div>
  </div>
</div>`
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TEMPLATE 9: CTA BANNER - Dual CTA с изображением
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "cta-banner",
    name: "CTA Баннер",
    description: "Премиум CTA с animated mesh и изображением",
    useCase: "Призыв оставить заявку, финальный блок",
    placeholders: ["{{TITLE}}", "{{DESCRIPTION}}", "{{IMAGE}}", "{{CTA_TEXT}}", "{{SECONDARY_TEXT}}"],
    html: `<div style="position: relative; padding: 80px 56px; border-radius: 32px; background: linear-gradient(145deg, #0a0a0f 0%, #1a1a2e 50%, #0f0f1a 100%); overflow: hidden;">
  
  <!-- Animated mesh -->
  <div style="position: absolute; inset: 0; background: 
    radial-gradient(ellipse 100% 80% at 30% 20%, rgba(255, 139, 54, 0.25) 0%, transparent 50%),
    radial-gradient(ellipse 80% 100% at 70% 80%, rgba(45, 140, 255, 0.2) 0%, transparent 50%),
    radial-gradient(ellipse 50% 50% at 50% 50%, rgba(255, 139, 54, 0.1) 0%, transparent 60%);"></div>
  
  <!-- Grid pattern -->
  <div style="position: absolute; inset: 0; background-image: linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px); background-size: 60px 60px;"></div>
  
  <!-- Noise -->
  <div style="position: absolute; inset: 0; background-image: url('data:image/svg+xml,%3Csvg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E'); opacity: 0.4; mix-blend-mode: overlay;"></div>
  
  <div style="position: relative; z-index: 10; display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: center;">
    
    <div style="text-align: left;">
      <h2 style="font-size: 44px; font-weight: 800; margin-bottom: 24px; line-height: 1.15; letter-spacing: -0.02em; background: linear-gradient(135deg, #FFFFFF 0%, rgba(255, 255, 255, 0.8) 50%, #FF8B36 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">{{TITLE}}</h2>
      
      <p style="font-size: 20px; margin-bottom: 36px; line-height: 1.7; color: rgba(255, 255, 255, 0.7);">{{DESCRIPTION}}</p>
      
      <div style="display: flex; flex-direction: column; gap: 16px;">
        <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" class="lux-btn-primary"
           style="display: inline-flex; align-items: center; gap: 14px; padding: 22px 48px; border-radius: 18px; font-weight: 700; font-size: 17px; background: linear-gradient(135deg, #FF8B36 0%, #FF6B10 50%, #FF8B36 100%); background-size: 200% 200%; color: #FFFFFF; text-decoration: none; box-shadow: 0 0 0 1px rgba(255, 139, 54, 0.5), 0 8px 25px -5px rgba(255, 139, 54, 0.5), 0 25px 50px -12px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2); width: fit-content;">
          {{CTA_TEXT}}
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </a>
        <span style="font-size: 15px; color: rgba(255, 255, 255, 0.45);">{{SECONDARY_TEXT}}</span>
      </div>
    </div>
    
    <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" style="display: block; position: relative; padding: 3px; border-radius: 24px; background: linear-gradient(145deg, rgba(255, 139, 54, 0.5), rgba(45, 140, 255, 0.3), rgba(255, 139, 54, 0.5));">
      <img class="lux-image" src="{{IMAGE}}" alt="CTA" style="display: block; width: 100%; border-radius: 21px; box-shadow: 0 25px 60px -15px rgba(0, 0, 0, 0.5);" />
    </a>
  </div>
</div>`
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TEMPLATE 10: FEATURE SPOTLIGHT - Split layout с изображением
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "feature-spotlight",
    name: "Spotlight функции",
    description: "Split layout с gradient column и hover pills",
    useCase: "Детальное описание функции, кейс",
    placeholders: ["{{BADGE}}", "{{TITLE}}", "{{DESCRIPTION}}", "{{IMAGE}}", "{{FEATURE_1}}", "{{FEATURE_2}}", "{{FEATURE_3}}", "{{FEATURE_4}}"],
    html: `<div style="position: relative; padding: 56px; border-radius: 32px; background: linear-gradient(180deg, #fefefe 0%, #f8fafc 100%); overflow: hidden;">
  
  <div style="position: absolute; top: 0; right: 0; width: 50%; height: 100%; background: linear-gradient(145deg, rgba(255, 139, 54, 0.04), rgba(45, 140, 255, 0.03)); border-radius: 0 32px 32px 0;"></div>
  
  <div style="position: relative; z-index: 10; display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: center;">
    
    <div>
      <div class="lux-badge" style="display: inline-flex; padding: 12px 24px; margin-bottom: 24px; border-radius: 999px; background: linear-gradient(135deg, rgba(255, 139, 54, 0.15), rgba(255, 139, 54, 0.05)); border: 1px solid rgba(255, 139, 54, 0.2); backdrop-filter: blur(8px);">
        <span style="font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 1.5px; color: #FF8B36;">{{BADGE}}</span>
      </div>
      
      <h2 style="font-size: 36px; font-weight: 800; margin-bottom: 24px; line-height: 1.2; color: #0f172a; letter-spacing: -0.02em;">{{TITLE}}</h2>
      
      <p style="font-size: 17px; margin-bottom: 36px; line-height: 1.8; color: #64748b;">{{DESCRIPTION}}</p>
      
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
        
        <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" class="lux-pill" style="display: flex; align-items: center; gap: 14px; padding: 18px 20px; border-radius: 16px; background: rgba(255, 139, 54, 0.06); border: 1px solid rgba(255, 139, 54, 0.1); text-decoration: none;">
          <div class="lux-icon" style="width: 32px; height: 32px; border-radius: 10px; background: linear-gradient(135deg, #FF8B36, #FF6B10); display: flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 4px 12px -2px rgba(255, 139, 54, 0.4);">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <span style="font-size: 15px; font-weight: 600; color: #0f172a;">{{FEATURE_1}}</span>
        </a>
        
        <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" class="lux-pill lux-pill-blue" style="display: flex; align-items: center; gap: 14px; padding: 18px 20px; border-radius: 16px; background: rgba(45, 140, 255, 0.06); border: 1px solid rgba(45, 140, 255, 0.1); text-decoration: none;">
          <div class="lux-icon lux-icon-blue" style="width: 32px; height: 32px; border-radius: 10px; background: linear-gradient(135deg, #2D8CFF, #1A6FD9); display: flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 4px 12px -2px rgba(45, 140, 255, 0.4);">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <span style="font-size: 15px; font-weight: 600; color: #0f172a;">{{FEATURE_2}}</span>
        </a>
        
        <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" class="lux-pill" style="display: flex; align-items: center; gap: 14px; padding: 18px 20px; border-radius: 16px; background: rgba(255, 139, 54, 0.06); border: 1px solid rgba(255, 139, 54, 0.1); text-decoration: none;">
          <div class="lux-icon" style="width: 32px; height: 32px; border-radius: 10px; background: linear-gradient(135deg, #FF8B36, #FF6B10); display: flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 4px 12px -2px rgba(255, 139, 54, 0.4);">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <span style="font-size: 15px; font-weight: 600; color: #0f172a;">{{FEATURE_3}}</span>
        </a>
        
        <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" class="lux-pill lux-pill-blue" style="display: flex; align-items: center; gap: 14px; padding: 18px 20px; border-radius: 16px; background: rgba(45, 140, 255, 0.06); border: 1px solid rgba(45, 140, 255, 0.1); text-decoration: none;">
          <div class="lux-icon lux-icon-blue" style="width: 32px; height: 32px; border-radius: 10px; background: linear-gradient(135deg, #2D8CFF, #1A6FD9); display: flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 4px 12px -2px rgba(45, 140, 255, 0.4);">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <span style="font-size: 15px; font-weight: 600; color: #0f172a;">{{FEATURE_4}}</span>
        </a>
      </div>
      
      <div style="margin-top: 36px;">
        <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" class="lux-link"
           style="display: inline-flex; align-items: center; gap: 10px; font-weight: 600; font-size: 16px; color: #FF8B36; text-decoration: none;">
          Узнать подробнее
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </a>
      </div>
    </div>
    
    <div style="position: relative;">
      <div style="position: absolute; inset: -30px; border-radius: 32px; background: radial-gradient(ellipse at center, rgba(255, 139, 54, 0.15), transparent 70%);"></div>
      <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" style="display: block; position: relative; padding: 3px; border-radius: 24px; background: linear-gradient(145deg, rgba(255, 139, 54, 0.4), rgba(45, 140, 255, 0.2), rgba(255, 139, 54, 0.4));">
        <img class="lux-image" src="{{IMAGE}}" alt="Feature" style="display: block; width: 100%; border-radius: 21px; box-shadow: 0 25px 60px -15px rgba(0, 0, 0, 0.2);" />
      </a>
    </div>
  </div>
</div>`
  }
];

export function getTemplateById(id: string): TemplateBlock | undefined {
  return TEMPLATE_BLOCKS.find(t => t.id === id);
}

export function getAllTemplateDescriptions(): string {
  return TEMPLATE_BLOCKS.map(t => 
    `[${t.id}] ${t.name}\n  Описание: ${t.description}\n  Когда использовать: ${t.useCase}\n  Плейсхолдеры: ${t.placeholders.join(', ')}`
  ).join('\n\n');
}
