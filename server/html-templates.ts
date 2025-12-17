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
  // TEMPLATE 1: HERO - Главный hero-блок с метриками
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "hero-metrics",
    name: "Hero с метриками",
    description: "Впечатляющий hero-блок с заголовком, описанием и плавающими метриками",
    useCase: "Вопросы о продукте, возможностях, общее знакомство",
    placeholders: ["{{TITLE}}", "{{SUBTITLE}}", "{{DESCRIPTION}}", "{{METRIC_1_VALUE}}", "{{METRIC_1_LABEL}}", "{{METRIC_2_VALUE}}", "{{METRIC_2_LABEL}}", "{{METRIC_3_VALUE}}", "{{METRIC_3_LABEL}}", "{{CTA_TEXT}}"],
    html: `<div style="position: relative; padding: 48px 32px; border-radius: 24px; background: linear-gradient(135deg, #1A1A1A 0%, #2D2D2D 100%); overflow: hidden;">
  <!-- Mesh gradient overlay -->
  <div style="position: absolute; inset: 0; background: radial-gradient(ellipse at 20% 20%, rgba(255, 139, 54, 0.15) 0%, transparent 50%), radial-gradient(ellipse at 80% 80%, rgba(45, 140, 255, 0.1) 0%, transparent 50%); pointer-events: none;"></div>
  
  <!-- Grid pattern -->
  <div style="position: absolute; inset: 0; background-image: linear-gradient(rgba(255, 139, 54, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 139, 54, 0.05) 1px, transparent 1px); background-size: 40px 40px; pointer-events: none;"></div>
  
  <div style="position: relative; z-index: 10; max-width: 900px; margin: 0 auto; text-align: center;">
    <!-- Badge -->
    <div style="display: inline-block; padding: 8px 20px; margin-bottom: 24px; background: rgba(255, 139, 54, 0.15); border: 1px solid rgba(255, 139, 54, 0.3); border-radius: 100px; color: #FF8B36; font-size: 14px; font-weight: 600; letter-spacing: 0.5px;">
      {{SUBTITLE}}
    </div>
    
    <!-- Title -->
    <h1 style="font-size: clamp(32px, 5vw, 56px); font-weight: 800; color: #FFFFFF; margin: 0 0 20px 0; line-height: 1.1; letter-spacing: -0.02em;">
      {{TITLE}}
    </h1>
    
    <!-- Description -->
    <p style="font-size: 18px; color: rgba(255, 255, 255, 0.7); margin: 0 0 40px 0; max-width: 600px; margin-left: auto; margin-right: auto; line-height: 1.6;">
      {{DESCRIPTION}}
    </p>
    
    <!-- CTA Button -->
    <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" style="display: inline-flex; align-items: center; gap: 10px; padding: 16px 32px; background: linear-gradient(135deg, #FF8B36 0%, #FF6B10 100%); color: #FFFFFF; font-size: 16px; font-weight: 600; text-decoration: none; border-radius: 12px; box-shadow: 0 0 30px rgba(255, 139, 54, 0.4), 0 10px 40px -10px rgba(0, 0, 0, 0.5); transition: all 0.3s ease;">
      {{CTA_TEXT}}
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
    </a>
    
    <!-- Metrics Grid -->
    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-top: 56px;">
      <div style="padding: 28px 20px; background: rgba(255, 255, 255, 0.05); backdrop-filter: blur(20px); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 16px; transition: all 0.3s ease;">
        <div style="font-size: 36px; font-weight: 800; color: #FF8B36; margin-bottom: 8px; text-shadow: 0 0 30px rgba(255, 139, 54, 0.5);">{{METRIC_1_VALUE}}</div>
        <div style="font-size: 14px; color: rgba(255, 255, 255, 0.6); font-weight: 500;">{{METRIC_1_LABEL}}</div>
      </div>
      <div style="padding: 28px 20px; background: rgba(255, 255, 255, 0.05); backdrop-filter: blur(20px); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 16px; transition: all 0.3s ease;">
        <div style="font-size: 36px; font-weight: 800; color: #2D8CFF; margin-bottom: 8px; text-shadow: 0 0 30px rgba(45, 140, 255, 0.5);">{{METRIC_2_VALUE}}</div>
        <div style="font-size: 14px; color: rgba(255, 255, 255, 0.6); font-weight: 500;">{{METRIC_2_LABEL}}</div>
      </div>
      <div style="padding: 28px 20px; background: rgba(255, 255, 255, 0.05); backdrop-filter: blur(20px); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 16px; transition: all 0.3s ease;">
        <div style="font-size: 36px; font-weight: 800; color: #FF8B36; margin-bottom: 8px; text-shadow: 0 0 30px rgba(255, 139, 54, 0.5);">{{METRIC_3_VALUE}}</div>
        <div style="font-size: 14px; color: rgba(255, 255, 255, 0.6); font-weight: 500;">{{METRIC_3_LABEL}}</div>
      </div>
    </div>
  </div>
</div>`
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TEMPLATE 2: FEATURE GRID - Сетка возможностей Bento-стиль
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "bento-features",
    name: "Bento-сетка возможностей",
    description: "Современная Bento-сетка с разноразмерными карточками возможностей",
    useCase: "Описание функций продукта, возможностей, преимуществ",
    placeholders: ["{{SECTION_TITLE}}", "{{MAIN_TITLE}}", "{{MAIN_DESC}}", "{{MAIN_IMAGE}}", "{{FEATURE_1_TITLE}}", "{{FEATURE_1_DESC}}", "{{FEATURE_2_TITLE}}", "{{FEATURE_2_DESC}}", "{{FEATURE_3_TITLE}}", "{{FEATURE_3_DESC}}", "{{FEATURE_4_TITLE}}", "{{FEATURE_4_DESC}}"],
    html: `<div style="padding: 48px 32px; border-radius: 24px; background: linear-gradient(180deg, #FAFAFA 0%, #F5F5F5 100%); position: relative; overflow: hidden;">
  <!-- Dot pattern -->
  <div style="position: absolute; inset: 0; background-image: radial-gradient(rgba(255, 139, 54, 0.08) 1px, transparent 1px); background-size: 24px 24px; pointer-events: none;"></div>
  
  <div style="position: relative; z-index: 10;">
    <!-- Section header -->
    <div style="text-align: center; margin-bottom: 48px;">
      <div style="display: inline-block; padding: 6px 16px; margin-bottom: 16px; background: linear-gradient(135deg, rgba(255, 139, 54, 0.1), rgba(45, 140, 255, 0.1)); border-radius: 100px; color: #FF8B36; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px;">
        {{SECTION_TITLE}}
      </div>
    </div>
    
    <!-- Bento Grid -->
    <div style="display: grid; grid-template-columns: repeat(12, 1fr); grid-template-rows: auto auto; gap: 20px;">
      
      <!-- Large Feature Card - spans 8 columns -->
      <div style="grid-column: span 8; padding: 32px; background: #FFFFFF; border: 1px solid rgba(0, 0, 0, 0.06); border-radius: 20px; box-shadow: 0 4px 24px -4px rgba(0, 0, 0, 0.08); transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1); position: relative; overflow: hidden;">
        <div style="position: absolute; top: -50px; right: -50px; width: 200px; height: 200px; background: radial-gradient(circle, rgba(255, 139, 54, 0.08) 0%, transparent 70%); pointer-events: none;"></div>
        <div style="position: relative; z-index: 1;">
          <h3 style="font-size: 24px; font-weight: 700; color: #1A1A1A; margin: 0 0 12px 0;">{{MAIN_TITLE}}</h3>
          <p style="font-size: 15px; color: #666666; margin: 0 0 24px 0; line-height: 1.6;">{{MAIN_DESC}}</p>
          <img src="{{MAIN_IMAGE}}" alt="" style="width: 100%; max-height: 280px; object-fit: cover; border-radius: 12px; border: 1px solid rgba(0, 0, 0, 0.08);" />
        </div>
      </div>
      
      <!-- Tall Feature Card - spans 4 columns, 2 rows -->
      <div style="grid-column: span 4; grid-row: span 2; padding: 28px; background: linear-gradient(135deg, #1A1A1A 0%, #2D2D2D 100%); border-radius: 20px; box-shadow: 0 8px 32px -8px rgba(0, 0, 0, 0.3); display: flex; flex-direction: column; justify-content: space-between; position: relative; overflow: hidden;">
        <div style="position: absolute; bottom: -100px; right: -100px; width: 250px; height: 250px; background: radial-gradient(circle, rgba(255, 139, 54, 0.2) 0%, transparent 70%); pointer-events: none;"></div>
        <div style="position: relative; z-index: 1;">
          <div style="width: 48px; height: 48px; margin-bottom: 20px; background: linear-gradient(135deg, #FF8B36, #FF6B10); border-radius: 12px; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 24px rgba(255, 139, 54, 0.4);">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
          </div>
          <h3 style="font-size: 22px; font-weight: 700; color: #FFFFFF; margin: 0 0 12px 0;">{{FEATURE_1_TITLE}}</h3>
          <p style="font-size: 14px; color: rgba(255, 255, 255, 0.7); margin: 0; line-height: 1.6;">{{FEATURE_1_DESC}}</p>
        </div>
        <div style="margin-top: 32px; padding-top: 20px; border-top: 1px solid rgba(255, 255, 255, 0.1);">
          <div style="display: flex; align-items: center; gap: 8px; color: #FF8B36; font-size: 14px; font-weight: 600;">
            <span>Подробнее</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </div>
        </div>
      </div>
      
      <!-- Small Feature Cards - 3 cards in a row -->
      <div style="grid-column: span 4; padding: 24px; background: #FFFFFF; border: 1px solid rgba(0, 0, 0, 0.06); border-radius: 16px; box-shadow: 0 2px 12px -2px rgba(0, 0, 0, 0.06); transition: all 0.3s ease;">
        <div style="width: 40px; height: 40px; margin-bottom: 16px; background: rgba(45, 140, 255, 0.1); border-radius: 10px; display: flex; align-items: center; justify-content: center;">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2D8CFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
        </div>
        <h4 style="font-size: 16px; font-weight: 600; color: #1A1A1A; margin: 0 0 8px 0;">{{FEATURE_2_TITLE}}</h4>
        <p style="font-size: 13px; color: #666666; margin: 0; line-height: 1.5;">{{FEATURE_2_DESC}}</p>
      </div>
      
      <div style="grid-column: span 4; padding: 24px; background: #FFFFFF; border: 1px solid rgba(0, 0, 0, 0.06); border-radius: 16px; box-shadow: 0 2px 12px -2px rgba(0, 0, 0, 0.06); transition: all 0.3s ease;">
        <div style="width: 40px; height: 40px; margin-bottom: 16px; background: rgba(255, 139, 54, 0.1); border-radius: 10px; display: flex; align-items: center; justify-content: center;">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FF8B36" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
        </div>
        <h4 style="font-size: 16px; font-weight: 600; color: #1A1A1A; margin: 0 0 8px 0;">{{FEATURE_3_TITLE}}</h4>
        <p style="font-size: 13px; color: #666666; margin: 0; line-height: 1.5;">{{FEATURE_3_DESC}}</p>
      </div>
      
      <div style="grid-column: span 4; padding: 24px; background: linear-gradient(135deg, rgba(255, 139, 54, 0.05), rgba(45, 140, 255, 0.05)); border: 1px solid rgba(255, 139, 54, 0.15); border-radius: 16px; transition: all 0.3s ease;">
        <div style="width: 40px; height: 40px; margin-bottom: 16px; background: linear-gradient(135deg, #FF8B36, #2D8CFF); border-radius: 10px; display: flex; align-items: center; justify-content: center;">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
        </div>
        <h4 style="font-size: 16px; font-weight: 600; color: #1A1A1A; margin: 0 0 8px 0;">{{FEATURE_4_TITLE}}</h4>
        <p style="font-size: 13px; color: #666666; margin: 0; line-height: 1.5;">{{FEATURE_4_DESC}}</p>
      </div>
    </div>
  </div>
</div>`
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TEMPLATE 3: PROCESS STEPS - Визуальный процесс
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "process-steps",
    name: "Шаги процесса",
    description: "Визуальная последовательность шагов с иконками и анимациями",
    useCase: "Как работает продукт, этапы процесса, инструкции",
    placeholders: ["{{TITLE}}", "{{STEP_1_TITLE}}", "{{STEP_1_DESC}}", "{{STEP_2_TITLE}}", "{{STEP_2_DESC}}", "{{STEP_3_TITLE}}", "{{STEP_3_DESC}}", "{{STEP_4_TITLE}}", "{{STEP_4_DESC}}"],
    html: `<div style="padding: 48px 32px; border-radius: 24px; background: #FFFFFF; border: 1px solid rgba(0, 0, 0, 0.06); position: relative; overflow: hidden;">
  <!-- Background decoration -->
  <div style="position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 600px; height: 600px; background: radial-gradient(circle, rgba(255, 139, 54, 0.04) 0%, transparent 60%); pointer-events: none;"></div>
  
  <div style="position: relative; z-index: 10;">
    <!-- Header -->
    <div style="text-align: center; margin-bottom: 56px;">
      <h2 style="font-size: 32px; font-weight: 800; color: #1A1A1A; margin: 0; letter-spacing: -0.02em;">{{TITLE}}</h2>
    </div>
    
    <!-- Steps -->
    <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; position: relative;">
      <!-- Connection line -->
      <div style="position: absolute; top: 40px; left: 12.5%; right: 12.5%; height: 2px; background: linear-gradient(90deg, #FF8B36, #2D8CFF, #FF8B36, #2D8CFF); opacity: 0.3;"></div>
      
      <!-- Step 1 -->
      <div style="text-align: center; position: relative;">
        <div style="width: 80px; height: 80px; margin: 0 auto 24px; background: linear-gradient(135deg, #FF8B36, #FF6B10); border-radius: 20px; display: flex; align-items: center; justify-content: center; box-shadow: 0 8px 32px -8px rgba(255, 139, 54, 0.5); position: relative; z-index: 1;">
          <span style="font-size: 28px; font-weight: 800; color: #FFFFFF;">1</span>
        </div>
        <h4 style="font-size: 18px; font-weight: 700; color: #1A1A1A; margin: 0 0 10px 0;">{{STEP_1_TITLE}}</h4>
        <p style="font-size: 14px; color: #666666; margin: 0; line-height: 1.5;">{{STEP_1_DESC}}</p>
      </div>
      
      <!-- Step 2 -->
      <div style="text-align: center; position: relative;">
        <div style="width: 80px; height: 80px; margin: 0 auto 24px; background: linear-gradient(135deg, #2D8CFF, #1A6FD9); border-radius: 20px; display: flex; align-items: center; justify-content: center; box-shadow: 0 8px 32px -8px rgba(45, 140, 255, 0.5); position: relative; z-index: 1;">
          <span style="font-size: 28px; font-weight: 800; color: #FFFFFF;">2</span>
        </div>
        <h4 style="font-size: 18px; font-weight: 700; color: #1A1A1A; margin: 0 0 10px 0;">{{STEP_2_TITLE}}</h4>
        <p style="font-size: 14px; color: #666666; margin: 0; line-height: 1.5;">{{STEP_2_DESC}}</p>
      </div>
      
      <!-- Step 3 -->
      <div style="text-align: center; position: relative;">
        <div style="width: 80px; height: 80px; margin: 0 auto 24px; background: linear-gradient(135deg, #FF8B36, #FF6B10); border-radius: 20px; display: flex; align-items: center; justify-content: center; box-shadow: 0 8px 32px -8px rgba(255, 139, 54, 0.5); position: relative; z-index: 1;">
          <span style="font-size: 28px; font-weight: 800; color: #FFFFFF;">3</span>
        </div>
        <h4 style="font-size: 18px; font-weight: 700; color: #1A1A1A; margin: 0 0 10px 0;">{{STEP_3_TITLE}}</h4>
        <p style="font-size: 14px; color: #666666; margin: 0; line-height: 1.5;">{{STEP_3_DESC}}</p>
      </div>
      
      <!-- Step 4 -->
      <div style="text-align: center; position: relative;">
        <div style="width: 80px; height: 80px; margin: 0 auto 24px; background: linear-gradient(135deg, #2D8CFF, #1A6FD9); border-radius: 20px; display: flex; align-items: center; justify-content: center; box-shadow: 0 8px 32px -8px rgba(45, 140, 255, 0.5); position: relative; z-index: 1;">
          <span style="font-size: 28px; font-weight: 800; color: #FFFFFF;">4</span>
        </div>
        <h4 style="font-size: 18px; font-weight: 700; color: #1A1A1A; margin: 0 0 10px 0;">{{STEP_4_TITLE}}</h4>
        <p style="font-size: 14px; color: #666666; margin: 0; line-height: 1.5;">{{STEP_4_DESC}}</p>
      </div>
    </div>
  </div>
</div>`
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TEMPLATE 4: COMPARISON TABLE - Сравнительная таблица
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "comparison-table",
    name: "Сравнительная таблица",
    description: "Драматичная таблица сравнения с AI vs обычный рекрутер",
    useCase: "Сравнение с конкурентами, преимущества AI, до/после",
    placeholders: ["{{TITLE}}", "{{COL_1_HEADER}}", "{{COL_2_HEADER}}", "{{ROW_1_LABEL}}", "{{ROW_1_COL1}}", "{{ROW_1_COL2}}", "{{ROW_2_LABEL}}", "{{ROW_2_COL1}}", "{{ROW_2_COL2}}", "{{ROW_3_LABEL}}", "{{ROW_3_COL1}}", "{{ROW_3_COL2}}", "{{ROW_4_LABEL}}", "{{ROW_4_COL1}}", "{{ROW_4_COL2}}", "{{ROW_5_LABEL}}", "{{ROW_5_COL1}}", "{{ROW_5_COL2}}"],
    html: `<div style="padding: 48px 32px; border-radius: 24px; background: linear-gradient(135deg, #1A1A1A 0%, #0D0D0D 100%); position: relative; overflow: hidden;">
  <!-- Glow effects -->
  <div style="position: absolute; top: -100px; left: -100px; width: 400px; height: 400px; background: radial-gradient(circle, rgba(255, 139, 54, 0.15) 0%, transparent 60%); pointer-events: none;"></div>
  <div style="position: absolute; bottom: -100px; right: -100px; width: 400px; height: 400px; background: radial-gradient(circle, rgba(45, 140, 255, 0.1) 0%, transparent 60%); pointer-events: none;"></div>
  
  <div style="position: relative; z-index: 10;">
    <!-- Header -->
    <div style="text-align: center; margin-bottom: 48px;">
      <h2 style="font-size: 32px; font-weight: 800; color: #FFFFFF; margin: 0; letter-spacing: -0.02em;">{{TITLE}}</h2>
    </div>
    
    <!-- Table -->
    <div style="background: rgba(255, 255, 255, 0.03); backdrop-filter: blur(20px); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 20px; overflow: hidden;">
      <!-- Header Row -->
      <div style="display: grid; grid-template-columns: 1.5fr 1fr 1fr; background: rgba(255, 255, 255, 0.05); border-bottom: 1px solid rgba(255, 255, 255, 0.08);">
        <div style="padding: 20px 24px; font-size: 12px; font-weight: 600; color: rgba(255, 255, 255, 0.5); text-transform: uppercase; letter-spacing: 1px;">Критерий</div>
        <div style="padding: 20px 24px; text-align: center; font-size: 14px; font-weight: 700; color: #FFFFFF; background: linear-gradient(135deg, rgba(255, 139, 54, 0.1), rgba(255, 139, 54, 0.05)); border-left: 1px solid rgba(255, 255, 255, 0.08);">
          <span style="background: linear-gradient(135deg, #FF8B36, #FF6B10); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">{{COL_1_HEADER}}</span>
        </div>
        <div style="padding: 20px 24px; text-align: center; font-size: 14px; font-weight: 600; color: rgba(255, 255, 255, 0.6); border-left: 1px solid rgba(255, 255, 255, 0.08);">{{COL_2_HEADER}}</div>
      </div>
      
      <!-- Data Rows -->
      <div style="display: grid; grid-template-columns: 1.5fr 1fr 1fr; border-bottom: 1px solid rgba(255, 255, 255, 0.05);">
        <div style="padding: 20px 24px; font-size: 15px; color: #FFFFFF; font-weight: 500;">{{ROW_1_LABEL}}</div>
        <div style="padding: 20px 24px; text-align: center; font-size: 15px; color: #FF8B36; font-weight: 700; border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_1_COL1}}</div>
        <div style="padding: 20px 24px; text-align: center; font-size: 15px; color: rgba(255, 255, 255, 0.5); border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_1_COL2}}</div>
      </div>
      
      <div style="display: grid; grid-template-columns: 1.5fr 1fr 1fr; border-bottom: 1px solid rgba(255, 255, 255, 0.05); background: rgba(255, 255, 255, 0.02);">
        <div style="padding: 20px 24px; font-size: 15px; color: #FFFFFF; font-weight: 500;">{{ROW_2_LABEL}}</div>
        <div style="padding: 20px 24px; text-align: center; font-size: 15px; color: #FF8B36; font-weight: 700; border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_2_COL1}}</div>
        <div style="padding: 20px 24px; text-align: center; font-size: 15px; color: rgba(255, 255, 255, 0.5); border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_2_COL2}}</div>
      </div>
      
      <div style="display: grid; grid-template-columns: 1.5fr 1fr 1fr; border-bottom: 1px solid rgba(255, 255, 255, 0.05);">
        <div style="padding: 20px 24px; font-size: 15px; color: #FFFFFF; font-weight: 500;">{{ROW_3_LABEL}}</div>
        <div style="padding: 20px 24px; text-align: center; font-size: 15px; color: #FF8B36; font-weight: 700; border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_3_COL1}}</div>
        <div style="padding: 20px 24px; text-align: center; font-size: 15px; color: rgba(255, 255, 255, 0.5); border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_3_COL2}}</div>
      </div>
      
      <div style="display: grid; grid-template-columns: 1.5fr 1fr 1fr; border-bottom: 1px solid rgba(255, 255, 255, 0.05); background: rgba(255, 255, 255, 0.02);">
        <div style="padding: 20px 24px; font-size: 15px; color: #FFFFFF; font-weight: 500;">{{ROW_4_LABEL}}</div>
        <div style="padding: 20px 24px; text-align: center; font-size: 15px; color: #FF8B36; font-weight: 700; border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_4_COL1}}</div>
        <div style="padding: 20px 24px; text-align: center; font-size: 15px; color: rgba(255, 255, 255, 0.5); border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_4_COL2}}</div>
      </div>
      
      <div style="display: grid; grid-template-columns: 1.5fr 1fr 1fr;">
        <div style="padding: 20px 24px; font-size: 15px; color: #FFFFFF; font-weight: 500;">{{ROW_5_LABEL}}</div>
        <div style="padding: 20px 24px; text-align: center; font-size: 15px; color: #2D8CFF; font-weight: 700; border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_5_COL1}}</div>
        <div style="padding: 20px 24px; text-align: center; font-size: 15px; color: rgba(255, 255, 255, 0.5); border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_5_COL2}}</div>
      </div>
    </div>
  </div>
</div>`
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TEMPLATE 5: PRICING CARDS - Тарифы/Цены
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "pricing-cards",
    name: "Карточки тарифов",
    description: "Элегантные карточки тарифов с выделенным рекомендуемым планом",
    useCase: "Цены, тарифы, стоимость услуг",
    placeholders: ["{{TITLE}}", "{{PLAN_1_NAME}}", "{{PLAN_1_PRICE}}", "{{PLAN_1_PERIOD}}", "{{PLAN_1_DESC}}", "{{PLAN_1_FEATURES}}", "{{PLAN_2_NAME}}", "{{PLAN_2_PRICE}}", "{{PLAN_2_PERIOD}}", "{{PLAN_2_DESC}}", "{{PLAN_2_FEATURES}}", "{{PLAN_3_NAME}}", "{{PLAN_3_PRICE}}", "{{PLAN_3_PERIOD}}", "{{PLAN_3_DESC}}", "{{PLAN_3_FEATURES}}"],
    html: `<div style="padding: 48px 32px; border-radius: 24px; background: linear-gradient(180deg, #FAFAFA 0%, #F0F0F0 100%); position: relative; overflow: hidden;">
  <!-- Grid pattern -->
  <div style="position: absolute; inset: 0; background-image: linear-gradient(rgba(26, 26, 26, 0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(26, 26, 26, 0.02) 1px, transparent 1px); background-size: 60px 60px; pointer-events: none;"></div>
  
  <div style="position: relative; z-index: 10;">
    <!-- Header -->
    <div style="text-align: center; margin-bottom: 48px;">
      <h2 style="font-size: 32px; font-weight: 800; color: #1A1A1A; margin: 0; letter-spacing: -0.02em;">{{TITLE}}</h2>
    </div>
    
    <!-- Pricing Cards Grid -->
    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; align-items: stretch;">
      
      <!-- Plan 1 -->
      <div style="padding: 32px; background: #FFFFFF; border: 1px solid rgba(0, 0, 0, 0.08); border-radius: 20px; box-shadow: 0 4px 24px -4px rgba(0, 0, 0, 0.08); display: flex; flex-direction: column;">
        <div style="margin-bottom: 24px;">
          <h3 style="font-size: 20px; font-weight: 700; color: #1A1A1A; margin: 0 0 8px 0;">{{PLAN_1_NAME}}</h3>
          <p style="font-size: 14px; color: #666666; margin: 0;">{{PLAN_1_DESC}}</p>
        </div>
        <div style="margin-bottom: 24px;">
          <span style="font-size: 40px; font-weight: 800; color: #1A1A1A;">{{PLAN_1_PRICE}}</span>
          <span style="font-size: 14px; color: #666666;">{{PLAN_1_PERIOD}}</span>
        </div>
        <ul style="list-style: none; padding: 0; margin: 0 0 24px 0; flex-grow: 1;">
          {{PLAN_1_FEATURES}}
        </ul>
        <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" style="display: block; padding: 14px 24px; text-align: center; background: #F5F5F5; color: #1A1A1A; font-size: 15px; font-weight: 600; text-decoration: none; border-radius: 12px; transition: all 0.3s ease;">
          Выбрать план
        </a>
      </div>
      
      <!-- Plan 2 - Featured -->
      <div style="padding: 32px; background: linear-gradient(135deg, #1A1A1A 0%, #2D2D2D 100%); border-radius: 20px; box-shadow: 0 8px 40px -8px rgba(0, 0, 0, 0.3), 0 0 60px -20px rgba(255, 139, 54, 0.3); display: flex; flex-direction: column; position: relative; transform: scale(1.05); z-index: 2;">
        <div style="position: absolute; top: -12px; left: 50%; transform: translateX(-50%); padding: 6px 16px; background: linear-gradient(135deg, #FF8B36, #FF6B10); border-radius: 100px; font-size: 12px; font-weight: 700; color: #FFFFFF; text-transform: uppercase; letter-spacing: 0.5px;">Рекомендуем</div>
        <div style="margin-bottom: 24px;">
          <h3 style="font-size: 20px; font-weight: 700; color: #FFFFFF; margin: 0 0 8px 0;">{{PLAN_2_NAME}}</h3>
          <p style="font-size: 14px; color: rgba(255, 255, 255, 0.6); margin: 0;">{{PLAN_2_DESC}}</p>
        </div>
        <div style="margin-bottom: 24px;">
          <span style="font-size: 40px; font-weight: 800; color: #FF8B36;">{{PLAN_2_PRICE}}</span>
          <span style="font-size: 14px; color: rgba(255, 255, 255, 0.6);">{{PLAN_2_PERIOD}}</span>
        </div>
        <ul style="list-style: none; padding: 0; margin: 0 0 24px 0; flex-grow: 1; color: rgba(255, 255, 255, 0.8);">
          {{PLAN_2_FEATURES}}
        </ul>
        <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" style="display: block; padding: 14px 24px; text-align: center; background: linear-gradient(135deg, #FF8B36, #FF6B10); color: #FFFFFF; font-size: 15px; font-weight: 600; text-decoration: none; border-radius: 12px; box-shadow: 0 0 24px rgba(255, 139, 54, 0.4); transition: all 0.3s ease;">
          Начать бесплатно
        </a>
      </div>
      
      <!-- Plan 3 -->
      <div style="padding: 32px; background: #FFFFFF; border: 1px solid rgba(0, 0, 0, 0.08); border-radius: 20px; box-shadow: 0 4px 24px -4px rgba(0, 0, 0, 0.08); display: flex; flex-direction: column;">
        <div style="margin-bottom: 24px;">
          <h3 style="font-size: 20px; font-weight: 700; color: #1A1A1A; margin: 0 0 8px 0;">{{PLAN_3_NAME}}</h3>
          <p style="font-size: 14px; color: #666666; margin: 0;">{{PLAN_3_DESC}}</p>
        </div>
        <div style="margin-bottom: 24px;">
          <span style="font-size: 40px; font-weight: 800; color: #1A1A1A;">{{PLAN_3_PRICE}}</span>
          <span style="font-size: 14px; color: #666666;">{{PLAN_3_PERIOD}}</span>
        </div>
        <ul style="list-style: none; padding: 0; margin: 0 0 24px 0; flex-grow: 1;">
          {{PLAN_3_FEATURES}}
        </ul>
        <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" style="display: block; padding: 14px 24px; text-align: center; background: #F5F5F5; color: #1A1A1A; font-size: 15px; font-weight: 600; text-decoration: none; border-radius: 12px; transition: all 0.3s ease;">
          Связаться с нами
        </a>
      </div>
    </div>
  </div>
</div>`
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TEMPLATE 6: STATS SHOWCASE - Галерея статистики
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "stats-showcase",
    name: "Витрина статистики",
    description: "Впечатляющие метрики с большими числами и свечением",
    useCase: "Результаты, экономия, эффективность, достижения",
    placeholders: ["{{TITLE}}", "{{SUBTITLE}}", "{{STAT_1_VALUE}}", "{{STAT_1_LABEL}}", "{{STAT_1_DESC}}", "{{STAT_2_VALUE}}", "{{STAT_2_LABEL}}", "{{STAT_2_DESC}}", "{{STAT_3_VALUE}}", "{{STAT_3_LABEL}}", "{{STAT_3_DESC}}", "{{STAT_4_VALUE}}", "{{STAT_4_LABEL}}", "{{STAT_4_DESC}}"],
    html: `<div style="padding: 56px 40px; border-radius: 24px; background: linear-gradient(135deg, #0D0D0D 0%, #1A1A1A 50%, #0D0D0D 100%); position: relative; overflow: hidden;">
  <!-- Animated gradient orbs -->
  <div style="position: absolute; top: 20%; left: 10%; width: 300px; height: 300px; background: radial-gradient(circle, rgba(255, 139, 54, 0.2) 0%, transparent 60%); filter: blur(60px); pointer-events: none;"></div>
  <div style="position: absolute; bottom: 20%; right: 10%; width: 300px; height: 300px; background: radial-gradient(circle, rgba(45, 140, 255, 0.15) 0%, transparent 60%); filter: blur(60px); pointer-events: none;"></div>
  
  <div style="position: relative; z-index: 10;">
    <!-- Header -->
    <div style="text-align: center; margin-bottom: 56px;">
      <div style="display: inline-block; padding: 8px 20px; margin-bottom: 20px; background: rgba(255, 139, 54, 0.1); border: 1px solid rgba(255, 139, 54, 0.2); border-radius: 100px; color: #FF8B36; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px;">
        {{SUBTITLE}}
      </div>
      <h2 style="font-size: 36px; font-weight: 800; color: #FFFFFF; margin: 0; letter-spacing: -0.02em;">{{TITLE}}</h2>
    </div>
    
    <!-- Stats Grid -->
    <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px;">
      
      <!-- Stat 1 -->
      <div style="padding: 32px 24px; background: rgba(255, 255, 255, 0.03); backdrop-filter: blur(20px); border: 1px solid rgba(255, 255, 255, 0.06); border-radius: 20px; text-align: center; transition: all 0.4s ease; position: relative; overflow: hidden;">
        <div style="position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 100px; height: 1px; background: linear-gradient(90deg, transparent, #FF8B36, transparent);"></div>
        <div style="font-size: 48px; font-weight: 800; color: #FF8B36; margin-bottom: 8px; text-shadow: 0 0 40px rgba(255, 139, 54, 0.5);">{{STAT_1_VALUE}}</div>
        <div style="font-size: 16px; font-weight: 600; color: #FFFFFF; margin-bottom: 8px;">{{STAT_1_LABEL}}</div>
        <div style="font-size: 13px; color: rgba(255, 255, 255, 0.5); line-height: 1.5;">{{STAT_1_DESC}}</div>
      </div>
      
      <!-- Stat 2 -->
      <div style="padding: 32px 24px; background: rgba(255, 255, 255, 0.03); backdrop-filter: blur(20px); border: 1px solid rgba(255, 255, 255, 0.06); border-radius: 20px; text-align: center; transition: all 0.4s ease; position: relative; overflow: hidden;">
        <div style="position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 100px; height: 1px; background: linear-gradient(90deg, transparent, #2D8CFF, transparent);"></div>
        <div style="font-size: 48px; font-weight: 800; color: #2D8CFF; margin-bottom: 8px; text-shadow: 0 0 40px rgba(45, 140, 255, 0.5);">{{STAT_2_VALUE}}</div>
        <div style="font-size: 16px; font-weight: 600; color: #FFFFFF; margin-bottom: 8px;">{{STAT_2_LABEL}}</div>
        <div style="font-size: 13px; color: rgba(255, 255, 255, 0.5); line-height: 1.5;">{{STAT_2_DESC}}</div>
      </div>
      
      <!-- Stat 3 -->
      <div style="padding: 32px 24px; background: rgba(255, 255, 255, 0.03); backdrop-filter: blur(20px); border: 1px solid rgba(255, 255, 255, 0.06); border-radius: 20px; text-align: center; transition: all 0.4s ease; position: relative; overflow: hidden;">
        <div style="position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 100px; height: 1px; background: linear-gradient(90deg, transparent, #FF8B36, transparent);"></div>
        <div style="font-size: 48px; font-weight: 800; color: #FF8B36; margin-bottom: 8px; text-shadow: 0 0 40px rgba(255, 139, 54, 0.5);">{{STAT_3_VALUE}}</div>
        <div style="font-size: 16px; font-weight: 600; color: #FFFFFF; margin-bottom: 8px;">{{STAT_3_LABEL}}</div>
        <div style="font-size: 13px; color: rgba(255, 255, 255, 0.5); line-height: 1.5;">{{STAT_3_DESC}}</div>
      </div>
      
      <!-- Stat 4 -->
      <div style="padding: 32px 24px; background: rgba(255, 255, 255, 0.03); backdrop-filter: blur(20px); border: 1px solid rgba(255, 255, 255, 0.06); border-radius: 20px; text-align: center; transition: all 0.4s ease; position: relative; overflow: hidden;">
        <div style="position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 100px; height: 1px; background: linear-gradient(90deg, transparent, #2D8CFF, transparent);"></div>
        <div style="font-size: 48px; font-weight: 800; color: #2D8CFF; margin-bottom: 8px; text-shadow: 0 0 40px rgba(45, 140, 255, 0.5);">{{STAT_4_VALUE}}</div>
        <div style="font-size: 16px; font-weight: 600; color: #FFFFFF; margin-bottom: 8px;">{{STAT_4_LABEL}}</div>
        <div style="font-size: 13px; color: rgba(255, 255, 255, 0.5); line-height: 1.5;">{{STAT_4_DESC}}</div>
      </div>
    </div>
  </div>
</div>`
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TEMPLATE 7: IMAGE GALLERY - Галерея скриншотов
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "image-gallery",
    name: "Галерея изображений",
    description: "Красивая галерея скриншотов продукта с описаниями",
    useCase: "Демонстрация интерфейса, аналитика, отчёты, функции",
    placeholders: ["{{TITLE}}", "{{IMAGE_1}}", "{{IMAGE_1_TITLE}}", "{{IMAGE_1_DESC}}", "{{IMAGE_2}}", "{{IMAGE_2_TITLE}}", "{{IMAGE_2_DESC}}", "{{IMAGE_3}}", "{{IMAGE_3_TITLE}}", "{{IMAGE_3_DESC}}"],
    html: `<div style="padding: 48px 32px; border-radius: 24px; background: #FFFFFF; border: 1px solid rgba(0, 0, 0, 0.06); position: relative; overflow: hidden;">
  <!-- Subtle gradient -->
  <div style="position: absolute; top: 0; left: 0; right: 0; height: 300px; background: linear-gradient(180deg, rgba(255, 139, 54, 0.03) 0%, transparent 100%); pointer-events: none;"></div>
  
  <div style="position: relative; z-index: 10;">
    <!-- Header -->
    <div style="text-align: center; margin-bottom: 48px;">
      <h2 style="font-size: 32px; font-weight: 800; color: #1A1A1A; margin: 0; letter-spacing: -0.02em;">{{TITLE}}</h2>
    </div>
    
    <!-- Gallery Grid -->
    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px;">
      
      <!-- Image Card 1 -->
      <div style="background: #FFFFFF; border: 1px solid rgba(0, 0, 0, 0.08); border-radius: 16px; overflow: hidden; box-shadow: 0 4px 24px -4px rgba(0, 0, 0, 0.1); transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);">
        <div style="position: relative; overflow: hidden;">
          <img src="{{IMAGE_1}}" alt="{{IMAGE_1_TITLE}}" style="width: 100%; height: 200px; object-fit: cover; transition: transform 0.4s ease;" />
          <div style="position: absolute; inset: 0; background: linear-gradient(180deg, transparent 50%, rgba(0, 0, 0, 0.6) 100%); pointer-events: none;"></div>
        </div>
        <div style="padding: 20px;">
          <h4 style="font-size: 16px; font-weight: 700; color: #1A1A1A; margin: 0 0 8px 0;">{{IMAGE_1_TITLE}}</h4>
          <p style="font-size: 14px; color: #666666; margin: 0; line-height: 1.5;">{{IMAGE_1_DESC}}</p>
        </div>
      </div>
      
      <!-- Image Card 2 -->
      <div style="background: #FFFFFF; border: 1px solid rgba(0, 0, 0, 0.08); border-radius: 16px; overflow: hidden; box-shadow: 0 4px 24px -4px rgba(0, 0, 0, 0.1); transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);">
        <div style="position: relative; overflow: hidden;">
          <img src="{{IMAGE_2}}" alt="{{IMAGE_2_TITLE}}" style="width: 100%; height: 200px; object-fit: cover; transition: transform 0.4s ease;" />
          <div style="position: absolute; inset: 0; background: linear-gradient(180deg, transparent 50%, rgba(0, 0, 0, 0.6) 100%); pointer-events: none;"></div>
        </div>
        <div style="padding: 20px;">
          <h4 style="font-size: 16px; font-weight: 700; color: #1A1A1A; margin: 0 0 8px 0;">{{IMAGE_2_TITLE}}</h4>
          <p style="font-size: 14px; color: #666666; margin: 0; line-height: 1.5;">{{IMAGE_2_DESC}}</p>
        </div>
      </div>
      
      <!-- Image Card 3 -->
      <div style="background: #FFFFFF; border: 1px solid rgba(0, 0, 0, 0.08); border-radius: 16px; overflow: hidden; box-shadow: 0 4px 24px -4px rgba(0, 0, 0, 0.1); transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);">
        <div style="position: relative; overflow: hidden;">
          <img src="{{IMAGE_3}}" alt="{{IMAGE_3_TITLE}}" style="width: 100%; height: 200px; object-fit: cover; transition: transform 0.4s ease;" />
          <div style="position: absolute; inset: 0; background: linear-gradient(180deg, transparent 50%, rgba(0, 0, 0, 0.6) 100%); pointer-events: none;"></div>
        </div>
        <div style="padding: 20px;">
          <h4 style="font-size: 16px; font-weight: 700; color: #1A1A1A; margin: 0 0 8px 0;">{{IMAGE_3_TITLE}}</h4>
          <p style="font-size: 14px; color: #666666; margin: 0; line-height: 1.5;">{{IMAGE_3_DESC}}</p>
        </div>
      </div>
    </div>
  </div>
</div>`
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TEMPLATE 8: FAQ ACCORDION - Частые вопросы
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "faq-list",
    name: "Список FAQ",
    description: "Элегантный список часто задаваемых вопросов",
    useCase: "Ответы на вопросы, FAQ, объяснения",
    placeholders: ["{{TITLE}}", "{{Q1}}", "{{A1}}", "{{Q2}}", "{{A2}}", "{{Q3}}", "{{A3}}", "{{Q4}}", "{{A4}}", "{{Q5}}", "{{A5}}"],
    html: `<div style="padding: 48px 32px; border-radius: 24px; background: linear-gradient(135deg, #FAFAFA 0%, #F5F5F5 100%); position: relative; overflow: hidden;">
  <!-- Decorative element -->
  <div style="position: absolute; top: -50px; right: -50px; width: 200px; height: 200px; background: radial-gradient(circle, rgba(45, 140, 255, 0.08) 0%, transparent 60%); pointer-events: none;"></div>
  
  <div style="position: relative; z-index: 10; max-width: 800px; margin: 0 auto;">
    <!-- Header -->
    <div style="text-align: center; margin-bottom: 48px;">
      <h2 style="font-size: 32px; font-weight: 800; color: #1A1A1A; margin: 0; letter-spacing: -0.02em;">{{TITLE}}</h2>
    </div>
    
    <!-- FAQ Items -->
    <div style="display: flex; flex-direction: column; gap: 16px;">
      
      <!-- FAQ Item 1 -->
      <div style="padding: 24px 28px; background: #FFFFFF; border: 1px solid rgba(0, 0, 0, 0.06); border-radius: 16px; box-shadow: 0 2px 12px -2px rgba(0, 0, 0, 0.06);">
        <div style="display: flex; align-items: flex-start; gap: 16px;">
          <div style="width: 28px; height: 28px; flex-shrink: 0; background: linear-gradient(135deg, #FF8B36, #FF6B10); border-radius: 8px; display: flex; align-items: center; justify-content: center;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          </div>
          <div style="flex: 1;">
            <h4 style="font-size: 16px; font-weight: 600; color: #1A1A1A; margin: 0 0 10px 0; line-height: 1.4;">{{Q1}}</h4>
            <p style="font-size: 14px; color: #666666; margin: 0; line-height: 1.6;">{{A1}}</p>
          </div>
        </div>
      </div>
      
      <!-- FAQ Item 2 -->
      <div style="padding: 24px 28px; background: #FFFFFF; border: 1px solid rgba(0, 0, 0, 0.06); border-radius: 16px; box-shadow: 0 2px 12px -2px rgba(0, 0, 0, 0.06);">
        <div style="display: flex; align-items: flex-start; gap: 16px;">
          <div style="width: 28px; height: 28px; flex-shrink: 0; background: linear-gradient(135deg, #2D8CFF, #1A6FD9); border-radius: 8px; display: flex; align-items: center; justify-content: center;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          </div>
          <div style="flex: 1;">
            <h4 style="font-size: 16px; font-weight: 600; color: #1A1A1A; margin: 0 0 10px 0; line-height: 1.4;">{{Q2}}</h4>
            <p style="font-size: 14px; color: #666666; margin: 0; line-height: 1.6;">{{A2}}</p>
          </div>
        </div>
      </div>
      
      <!-- FAQ Item 3 -->
      <div style="padding: 24px 28px; background: #FFFFFF; border: 1px solid rgba(0, 0, 0, 0.06); border-radius: 16px; box-shadow: 0 2px 12px -2px rgba(0, 0, 0, 0.06);">
        <div style="display: flex; align-items: flex-start; gap: 16px;">
          <div style="width: 28px; height: 28px; flex-shrink: 0; background: linear-gradient(135deg, #FF8B36, #FF6B10); border-radius: 8px; display: flex; align-items: center; justify-content: center;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          </div>
          <div style="flex: 1;">
            <h4 style="font-size: 16px; font-weight: 600; color: #1A1A1A; margin: 0 0 10px 0; line-height: 1.4;">{{Q3}}</h4>
            <p style="font-size: 14px; color: #666666; margin: 0; line-height: 1.6;">{{A3}}</p>
          </div>
        </div>
      </div>
      
      <!-- FAQ Item 4 -->
      <div style="padding: 24px 28px; background: #FFFFFF; border: 1px solid rgba(0, 0, 0, 0.06); border-radius: 16px; box-shadow: 0 2px 12px -2px rgba(0, 0, 0, 0.06);">
        <div style="display: flex; align-items: flex-start; gap: 16px;">
          <div style="width: 28px; height: 28px; flex-shrink: 0; background: linear-gradient(135deg, #2D8CFF, #1A6FD9); border-radius: 8px; display: flex; align-items: center; justify-content: center;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          </div>
          <div style="flex: 1;">
            <h4 style="font-size: 16px; font-weight: 600; color: #1A1A1A; margin: 0 0 10px 0; line-height: 1.4;">{{Q4}}</h4>
            <p style="font-size: 14px; color: #666666; margin: 0; line-height: 1.6;">{{A4}}</p>
          </div>
        </div>
      </div>
      
      <!-- FAQ Item 5 -->
      <div style="padding: 24px 28px; background: #FFFFFF; border: 1px solid rgba(0, 0, 0, 0.06); border-radius: 16px; box-shadow: 0 2px 12px -2px rgba(0, 0, 0, 0.06);">
        <div style="display: flex; align-items: flex-start; gap: 16px;">
          <div style="width: 28px; height: 28px; flex-shrink: 0; background: linear-gradient(135deg, #FF8B36, #FF6B10); border-radius: 8px; display: flex; align-items: center; justify-content: center;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          </div>
          <div style="flex: 1;">
            <h4 style="font-size: 16px; font-weight: 600; color: #1A1A1A; margin: 0 0 10px 0; line-height: 1.4;">{{Q5}}</h4>
            <p style="font-size: 14px; color: #666666; margin: 0; line-height: 1.6;">{{A5}}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TEMPLATE 9: CTA BANNER - Призыв к действию
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "cta-banner",
    name: "CTA Баннер",
    description: "Призыв к действию с градиентным фоном и кнопкой",
    useCase: "Призыв оставить заявку, финальный блок, акция",
    placeholders: ["{{TITLE}}", "{{DESCRIPTION}}", "{{CTA_TEXT}}", "{{SECONDARY_TEXT}}"],
    html: `<div style="padding: 56px 40px; border-radius: 24px; background: linear-gradient(135deg, #1A1A1A 0%, #0D0D0D 100%); position: relative; overflow: hidden;">
  <!-- Animated gradient mesh -->
  <div style="position: absolute; inset: 0; background: radial-gradient(ellipse at 30% 20%, rgba(255, 139, 54, 0.25) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(45, 140, 255, 0.2) 0%, transparent 50%); pointer-events: none;"></div>
  
  <!-- Grid pattern overlay -->
  <div style="position: absolute; inset: 0; background-image: linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px); background-size: 50px 50px; pointer-events: none;"></div>
  
  <!-- Floating orbs -->
  <div style="position: absolute; top: 20px; right: 100px; width: 80px; height: 80px; background: linear-gradient(135deg, rgba(255, 139, 54, 0.3), rgba(255, 139, 54, 0.1)); border-radius: 50%; filter: blur(20px); pointer-events: none;"></div>
  <div style="position: absolute; bottom: 30px; left: 80px; width: 60px; height: 60px; background: linear-gradient(135deg, rgba(45, 140, 255, 0.3), rgba(45, 140, 255, 0.1)); border-radius: 50%; filter: blur(15px); pointer-events: none;"></div>
  
  <div style="position: relative; z-index: 10; text-align: center; max-width: 700px; margin: 0 auto;">
    <h2 style="font-size: 36px; font-weight: 800; color: #FFFFFF; margin: 0 0 20px 0; line-height: 1.2; letter-spacing: -0.02em;">{{TITLE}}</h2>
    <p style="font-size: 18px; color: rgba(255, 255, 255, 0.7); margin: 0 0 36px 0; line-height: 1.6;">{{DESCRIPTION}}</p>
    
    <div style="display: flex; flex-direction: column; align-items: center; gap: 16px;">
      <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" style="display: inline-flex; align-items: center; gap: 12px; padding: 18px 40px; background: linear-gradient(135deg, #FF8B36 0%, #FF6B10 100%); color: #FFFFFF; font-size: 17px; font-weight: 700; text-decoration: none; border-radius: 14px; box-shadow: 0 0 40px rgba(255, 139, 54, 0.5), 0 10px 40px -10px rgba(0, 0, 0, 0.5); transition: all 0.3s ease;">
        {{CTA_TEXT}}
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </a>
      <span style="font-size: 14px; color: rgba(255, 255, 255, 0.5);">{{SECONDARY_TEXT}}</span>
    </div>
  </div>
</div>`
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TEMPLATE 10: FEATURE SPOTLIGHT - Выделенная функция
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "feature-spotlight",
    name: "Spotlight функции",
    description: "Большой блок с изображением и подробным описанием одной функции",
    useCase: "Детальное описание функции, кейс, история успеха",
    placeholders: ["{{BADGE}}", "{{TITLE}}", "{{DESCRIPTION}}", "{{IMAGE}}", "{{FEATURE_1}}", "{{FEATURE_2}}", "{{FEATURE_3}}", "{{FEATURE_4}}"],
    html: `<div style="padding: 48px 40px; border-radius: 24px; background: #FFFFFF; border: 1px solid rgba(0, 0, 0, 0.06); position: relative; overflow: hidden;">
  <!-- Subtle background gradient -->
  <div style="position: absolute; top: 0; right: 0; width: 50%; height: 100%; background: linear-gradient(135deg, rgba(255, 139, 54, 0.03) 0%, rgba(45, 140, 255, 0.03) 100%); pointer-events: none;"></div>
  
  <div style="position: relative; z-index: 10; display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: center;">
    
    <!-- Content Side -->
    <div>
      <div style="display: inline-block; padding: 6px 14px; margin-bottom: 20px; background: linear-gradient(135deg, rgba(255, 139, 54, 0.1), rgba(255, 139, 54, 0.05)); border: 1px solid rgba(255, 139, 54, 0.2); border-radius: 100px; color: #FF8B36; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;">
        {{BADGE}}
      </div>
      
      <h2 style="font-size: 32px; font-weight: 800; color: #1A1A1A; margin: 0 0 20px 0; line-height: 1.2; letter-spacing: -0.02em;">{{TITLE}}</h2>
      
      <p style="font-size: 16px; color: #666666; margin: 0 0 32px 0; line-height: 1.7;">{{DESCRIPTION}}</p>
      
      <!-- Feature list -->
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
        <div style="display: flex; align-items: center; gap: 12px;">
          <div style="width: 24px; height: 24px; background: linear-gradient(135deg, #FF8B36, #FF6B10); border-radius: 6px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <span style="font-size: 14px; color: #1A1A1A; font-weight: 500;">{{FEATURE_1}}</span>
        </div>
        
        <div style="display: flex; align-items: center; gap: 12px;">
          <div style="width: 24px; height: 24px; background: linear-gradient(135deg, #2D8CFF, #1A6FD9); border-radius: 6px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <span style="font-size: 14px; color: #1A1A1A; font-weight: 500;">{{FEATURE_2}}</span>
        </div>
        
        <div style="display: flex; align-items: center; gap: 12px;">
          <div style="width: 24px; height: 24px; background: linear-gradient(135deg, #FF8B36, #FF6B10); border-radius: 6px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <span style="font-size: 14px; color: #1A1A1A; font-weight: 500;">{{FEATURE_3}}</span>
        </div>
        
        <div style="display: flex; align-items: center; gap: 12px;">
          <div style="width: 24px; height: 24px; background: linear-gradient(135deg, #2D8CFF, #1A6FD9); border-radius: 6px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <span style="font-size: 14px; color: #1A1A1A; font-weight: 500;">{{FEATURE_4}}</span>
        </div>
      </div>
      
      <div style="margin-top: 32px;">
        <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" style="display: inline-flex; align-items: center; gap: 8px; color: #FF8B36; font-size: 15px; font-weight: 600; text-decoration: none; transition: all 0.3s ease;">
          Узнать подробнее
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </a>
      </div>
    </div>
    
    <!-- Image Side -->
    <div style="position: relative;">
      <div style="position: absolute; inset: -20px; background: linear-gradient(135deg, rgba(255, 139, 54, 0.1), rgba(45, 140, 255, 0.1)); border-radius: 24px; filter: blur(40px); pointer-events: none;"></div>
      <img src="{{IMAGE}}" alt="Feature" style="position: relative; width: 100%; border-radius: 16px; box-shadow: 0 20px 60px -20px rgba(0, 0, 0, 0.25); border: 1px solid rgba(0, 0, 0, 0.08);" />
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
