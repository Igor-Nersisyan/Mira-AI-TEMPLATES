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
  // TEMPLATE 1: HERO METRICS
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "hero-metrics",
    name: "Hero с метриками",
    description: "Впечатляющий hero-блок с заголовком и метриками",
    useCase: "Вопросы о продукте, возможностях, общее знакомство",
    placeholders: ["{{TITLE}}", "{{SUBTITLE}}", "{{DESCRIPTION}}", "{{METRIC_1_VALUE}}", "{{METRIC_1_LABEL}}", "{{METRIC_2_VALUE}}", "{{METRIC_2_LABEL}}", "{{METRIC_3_VALUE}}", "{{METRIC_3_LABEL}}", "{{CTA_TEXT}}"],
    html: `<div style="position: relative; padding: 60px 48px; border-radius: 24px; background: linear-gradient(135deg, #1A1A1A 0%, #2D2D2D 50%, #1A1A1A 100%); overflow: hidden;">
  <div style="position: absolute; inset: 0; background: radial-gradient(ellipse at 20% 30%, rgba(255, 139, 54, 0.15) 0%, transparent 50%), radial-gradient(ellipse at 80% 70%, rgba(45, 140, 255, 0.12) 0%, transparent 50%);"></div>
  
  <div style="position: relative; z-index: 10; max-width: 800px; margin: 0 auto; text-align: center;">
    <div style="display: inline-flex; align-items: center; gap: 8px; padding: 12px 24px; margin-bottom: 24px; border-radius: 999px; background: rgba(255, 139, 54, 0.15); border: 1px solid rgba(255, 139, 54, 0.3);">
      <span style="font-size: 14px; font-weight: 600; color: #FF8B36;">{{SUBTITLE}}</span>
    </div>
    
    <h1 style="font-size: 42px; font-weight: 800; margin-bottom: 24px; line-height: 1.2; color: #FFFFFF;">{{TITLE}}</h1>
    
    <p style="font-size: 18px; margin-bottom: 40px; max-width: 600px; margin-left: auto; margin-right: auto; line-height: 1.7; color: rgba(255, 255, 255, 0.75);">{{DESCRIPTION}}</p>
    
    <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" 
       style="display: inline-flex; align-items: center; gap: 12px; padding: 18px 36px; border-radius: 16px; font-weight: 600; font-size: 16px; background: linear-gradient(135deg, #FF8B36 0%, #FF6B10 100%); color: #FFFFFF; text-decoration: none; box-shadow: 0 0 30px rgba(255, 139, 54, 0.4); transition: transform 0.3s, box-shadow 0.3s;">
      {{CTA_TEXT}}
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
    </a>
    
    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; margin-top: 56px;">
      <div style="background: rgba(26, 26, 26, 0.9); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 20px; padding: 32px 24px; text-align: center;">
        <div style="font-size: 36px; font-weight: 800; margin-bottom: 8px; color: #FF8B36; text-shadow: 0 0 30px rgba(255, 139, 54, 0.5);">{{METRIC_1_VALUE}}</div>
        <div style="font-size: 14px; font-weight: 500; color: rgba(255, 255, 255, 0.7);">{{METRIC_1_LABEL}}</div>
      </div>
      <div style="background: rgba(26, 26, 26, 0.9); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 20px; padding: 32px 24px; text-align: center;">
        <div style="font-size: 36px; font-weight: 800; margin-bottom: 8px; color: #2D8CFF; text-shadow: 0 0 30px rgba(45, 140, 255, 0.5);">{{METRIC_2_VALUE}}</div>
        <div style="font-size: 14px; font-weight: 500; color: rgba(255, 255, 255, 0.7);">{{METRIC_2_LABEL}}</div>
      </div>
      <div style="background: rgba(26, 26, 26, 0.9); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 20px; padding: 32px 24px; text-align: center;">
        <div style="font-size: 36px; font-weight: 800; margin-bottom: 8px; color: #FF8B36; text-shadow: 0 0 30px rgba(255, 139, 54, 0.5);">{{METRIC_3_VALUE}}</div>
        <div style="font-size: 14px; font-weight: 500; color: rgba(255, 255, 255, 0.7);">{{METRIC_3_LABEL}}</div>
      </div>
    </div>
  </div>
</div>`
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TEMPLATE 2: BENTO FEATURES
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "bento-features",
    name: "Bento-сетка возможностей",
    description: "Современная Bento-сетка с карточками возможностей",
    useCase: "Описание функций продукта, возможностей",
    placeholders: ["{{SECTION_TITLE}}", "{{MAIN_TITLE}}", "{{MAIN_DESC}}", "{{FEATURE_1_TITLE}}", "{{FEATURE_1_DESC}}", "{{FEATURE_2_TITLE}}", "{{FEATURE_2_DESC}}", "{{FEATURE_3_TITLE}}", "{{FEATURE_3_DESC}}", "{{FEATURE_4_TITLE}}", "{{FEATURE_4_DESC}}"],
    html: `<div style="position: relative; padding: 48px; border-radius: 24px; background: linear-gradient(180deg, #FAFAFA 0%, #F0F0F0 100%);">
  <div style="text-align: center; margin-bottom: 40px;">
    <div style="display: inline-flex; padding: 10px 20px; margin-bottom: 16px; border-radius: 999px; background: rgba(255, 139, 54, 0.1); border: 1px solid rgba(255, 139, 54, 0.2);">
      <span style="font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: #FF8B36;">{{SECTION_TITLE}}</span>
    </div>
  </div>
  
  <div style="display: grid; grid-template-columns: repeat(12, 1fr); gap: 20px;">
    
    <div style="grid-column: span 8; background: rgba(255, 255, 255, 0.8); border: 1px solid rgba(0, 0, 0, 0.08); border-radius: 20px; padding: 36px; transition: transform 0.3s, box-shadow 0.3s;">
      <h3 style="font-size: 24px; font-weight: 700; margin-bottom: 16px; color: #1A1A1A;">{{MAIN_TITLE}}</h3>
      <p style="font-size: 16px; line-height: 1.7; color: #555555;">{{MAIN_DESC}}</p>
    </div>
    
    <div style="grid-column: span 4; background: linear-gradient(135deg, #1A1A1A 0%, #2D2D2D 100%); border-radius: 20px; padding: 32px; box-shadow: 0 0 40px rgba(255, 139, 54, 0.2);">
      <div style="width: 48px; height: 48px; margin-bottom: 20px; border-radius: 12px; background: linear-gradient(135deg, #FF8B36, #FF6B10); display: flex; align-items: center; justify-content: center; box-shadow: 0 0 20px rgba(255, 139, 54, 0.4);">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4"/></svg>
      </div>
      <h4 style="font-size: 18px; font-weight: 700; margin-bottom: 12px; color: #FFFFFF;">{{FEATURE_1_TITLE}}</h4>
      <p style="font-size: 14px; line-height: 1.6; color: rgba(255, 255, 255, 0.75);">{{FEATURE_1_DESC}}</p>
    </div>
    
    <div style="grid-column: span 4; background: rgba(255, 255, 255, 0.8); border: 1px solid rgba(0, 0, 0, 0.08); border-radius: 20px; padding: 28px;">
      <div style="width: 44px; height: 44px; margin-bottom: 16px; border-radius: 12px; background: rgba(45, 140, 255, 0.15); display: flex; align-items: center; justify-content: center;">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2D8CFF" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
      </div>
      <h4 style="font-size: 16px; font-weight: 700; margin-bottom: 8px; color: #1A1A1A;">{{FEATURE_2_TITLE}}</h4>
      <p style="font-size: 14px; line-height: 1.6; color: #666666;">{{FEATURE_2_DESC}}</p>
    </div>
    
    <div style="grid-column: span 4; background: rgba(255, 255, 255, 0.8); border: 1px solid rgba(0, 0, 0, 0.08); border-radius: 20px; padding: 28px;">
      <div style="width: 44px; height: 44px; margin-bottom: 16px; border-radius: 12px; background: rgba(255, 139, 54, 0.15); display: flex; align-items: center; justify-content: center;">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FF8B36" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
      </div>
      <h4 style="font-size: 16px; font-weight: 700; margin-bottom: 8px; color: #1A1A1A;">{{FEATURE_3_TITLE}}</h4>
      <p style="font-size: 14px; line-height: 1.6; color: #666666;">{{FEATURE_3_DESC}}</p>
    </div>
    
    <div style="grid-column: span 4; background: rgba(255, 139, 54, 0.08); border: 1px solid rgba(255, 139, 54, 0.2); border-radius: 20px; padding: 28px;">
      <div style="width: 44px; height: 44px; margin-bottom: 16px; border-radius: 12px; background: linear-gradient(135deg, #FF8B36, #FF6B10); display: flex; align-items: center; justify-content: center; box-shadow: 0 0 20px rgba(255, 139, 54, 0.3);">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
      </div>
      <h4 style="font-size: 16px; font-weight: 700; margin-bottom: 8px; color: #1A1A1A;">{{FEATURE_4_TITLE}}</h4>
      <p style="font-size: 14px; line-height: 1.6; color: #666666;">{{FEATURE_4_DESC}}</p>
    </div>
  </div>
</div>`
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TEMPLATE 3: PROCESS STEPS
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "process-steps",
    name: "Шаги процесса",
    description: "Визуальная последовательность шагов",
    useCase: "Как работает продукт, этапы процесса",
    placeholders: ["{{TITLE}}", "{{STEP_1_TITLE}}", "{{STEP_1_DESC}}", "{{STEP_2_TITLE}}", "{{STEP_2_DESC}}", "{{STEP_3_TITLE}}", "{{STEP_3_DESC}}", "{{STEP_4_TITLE}}", "{{STEP_4_DESC}}"],
    html: `<div style="position: relative; padding: 48px; border-radius: 24px; background: rgba(255, 255, 255, 0.8); border: 1px solid rgba(0, 0, 0, 0.06);">
  <div style="position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 50%, rgba(255, 139, 54, 0.08) 0%, transparent 60%); border-radius: 24px;"></div>
  
  <div style="position: relative; z-index: 10;">
    <div style="text-align: center; margin-bottom: 48px;">
      <h2 style="font-size: 32px; font-weight: 800; color: #1A1A1A;">{{TITLE}}</h2>
    </div>
    
    <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 32px; position: relative;">
      <div style="position: absolute; top: 48px; left: 15%; right: 15%; height: 4px; border-radius: 999px; background: linear-gradient(90deg, #FF8B36, #2D8CFF, #FF8B36, #2D8CFF); opacity: 0.2;"></div>
      
      <div style="text-align: center; position: relative;">
        <div style="width: 96px; height: 96px; margin: 0 auto 24px; border-radius: 24px; background: linear-gradient(135deg, #FF8B36, #FF6B10); display: flex; align-items: center; justify-content: center; box-shadow: 0 0 40px rgba(255, 139, 54, 0.4); position: relative; z-index: 10;">
          <span style="font-size: 36px; font-weight: 800; color: #FFFFFF;">1</span>
        </div>
        <h4 style="font-size: 18px; font-weight: 700; margin-bottom: 12px; color: #1A1A1A;">{{STEP_1_TITLE}}</h4>
        <p style="font-size: 14px; line-height: 1.6; color: #666666;">{{STEP_1_DESC}}</p>
      </div>
      
      <div style="text-align: center; position: relative;">
        <div style="width: 96px; height: 96px; margin: 0 auto 24px; border-radius: 24px; background: linear-gradient(135deg, #2D8CFF, #1A6FD9); display: flex; align-items: center; justify-content: center; box-shadow: 0 0 40px rgba(45, 140, 255, 0.4); position: relative; z-index: 10;">
          <span style="font-size: 36px; font-weight: 800; color: #FFFFFF;">2</span>
        </div>
        <h4 style="font-size: 18px; font-weight: 700; margin-bottom: 12px; color: #1A1A1A;">{{STEP_2_TITLE}}</h4>
        <p style="font-size: 14px; line-height: 1.6; color: #666666;">{{STEP_2_DESC}}</p>
      </div>
      
      <div style="text-align: center; position: relative;">
        <div style="width: 96px; height: 96px; margin: 0 auto 24px; border-radius: 24px; background: linear-gradient(135deg, #FF8B36, #FF6B10); display: flex; align-items: center; justify-content: center; box-shadow: 0 0 40px rgba(255, 139, 54, 0.4); position: relative; z-index: 10;">
          <span style="font-size: 36px; font-weight: 800; color: #FFFFFF;">3</span>
        </div>
        <h4 style="font-size: 18px; font-weight: 700; margin-bottom: 12px; color: #1A1A1A;">{{STEP_3_TITLE}}</h4>
        <p style="font-size: 14px; line-height: 1.6; color: #666666;">{{STEP_3_DESC}}</p>
      </div>
      
      <div style="text-align: center; position: relative;">
        <div style="width: 96px; height: 96px; margin: 0 auto 24px; border-radius: 24px; background: linear-gradient(135deg, #2D8CFF, #1A6FD9); display: flex; align-items: center; justify-content: center; box-shadow: 0 0 40px rgba(45, 140, 255, 0.4); position: relative; z-index: 10;">
          <span style="font-size: 36px; font-weight: 800; color: #FFFFFF;">4</span>
        </div>
        <h4 style="font-size: 18px; font-weight: 700; margin-bottom: 12px; color: #1A1A1A;">{{STEP_4_TITLE}}</h4>
        <p style="font-size: 14px; line-height: 1.6; color: #666666;">{{STEP_4_DESC}}</p>
      </div>
    </div>
  </div>
</div>`
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TEMPLATE 4: COMPARISON TABLE
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "comparison-table",
    name: "Сравнительная таблица",
    description: "Таблица сравнения AI vs обычный рекрутер",
    useCase: "Сравнение с конкурентами, преимущества AI",
    placeholders: ["{{TITLE}}", "{{COL_1_HEADER}}", "{{COL_2_HEADER}}", "{{ROW_1_LABEL}}", "{{ROW_1_COL1}}", "{{ROW_1_COL2}}", "{{ROW_2_LABEL}}", "{{ROW_2_COL1}}", "{{ROW_2_COL2}}", "{{ROW_3_LABEL}}", "{{ROW_3_COL1}}", "{{ROW_3_COL2}}", "{{ROW_4_LABEL}}", "{{ROW_4_COL1}}", "{{ROW_4_COL2}}", "{{ROW_5_LABEL}}", "{{ROW_5_COL1}}", "{{ROW_5_COL2}}"],
    html: `<div style="position: relative; padding: 48px; border-radius: 24px; background: linear-gradient(135deg, #1A1A1A 0%, #2D2D2D 100%); overflow: hidden;">
  <div style="position: absolute; top: 0; left: 0; width: 300px; height: 300px; background: radial-gradient(circle, rgba(255, 139, 54, 0.2) 0%, transparent 60%);"></div>
  <div style="position: absolute; bottom: 0; right: 0; width: 250px; height: 250px; background: radial-gradient(circle, rgba(45, 140, 255, 0.15) 0%, transparent 60%);"></div>
  
  <div style="position: relative; z-index: 10;">
    <div style="text-align: center; margin-bottom: 40px;">
      <h2 style="font-size: 32px; font-weight: 800; color: #FFFFFF;">{{TITLE}}</h2>
    </div>
    
    <div style="background: rgba(26, 26, 26, 0.8); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 20px; overflow: hidden;">
      <div style="display: grid; grid-template-columns: 1.8fr 1fr 1fr; background: rgba(255, 255, 255, 0.05); border-bottom: 1px solid rgba(255, 255, 255, 0.08);">
        <div style="padding: 20px 24px; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: rgba(255, 255, 255, 0.5);">Критерий</div>
        <div style="padding: 20px 24px; text-align: center; font-size: 14px; font-weight: 700; color: #FF8B36; background: rgba(255, 139, 54, 0.1); border-left: 1px solid rgba(255, 255, 255, 0.08);">{{COL_1_HEADER}}</div>
        <div style="padding: 20px 24px; text-align: center; font-size: 14px; font-weight: 600; color: rgba(255, 255, 255, 0.6); border-left: 1px solid rgba(255, 255, 255, 0.08);">{{COL_2_HEADER}}</div>
      </div>
      
      <div style="display: grid; grid-template-columns: 1.8fr 1fr 1fr; border-bottom: 1px solid rgba(255, 255, 255, 0.05);">
        <div style="padding: 20px 24px; font-size: 15px; font-weight: 500; color: #FFFFFF;">{{ROW_1_LABEL}}</div>
        <div style="padding: 20px 24px; text-align: center; font-size: 15px; font-weight: 700; color: #FF8B36; border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_1_COL1}}</div>
        <div style="padding: 20px 24px; text-align: center; font-size: 15px; color: rgba(255, 255, 255, 0.5); border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_1_COL2}}</div>
      </div>
      
      <div style="display: grid; grid-template-columns: 1.8fr 1fr 1fr; background: rgba(255, 255, 255, 0.02); border-bottom: 1px solid rgba(255, 255, 255, 0.05);">
        <div style="padding: 20px 24px; font-size: 15px; font-weight: 500; color: #FFFFFF;">{{ROW_2_LABEL}}</div>
        <div style="padding: 20px 24px; text-align: center; font-size: 15px; font-weight: 700; color: #FF8B36; border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_2_COL1}}</div>
        <div style="padding: 20px 24px; text-align: center; font-size: 15px; color: rgba(255, 255, 255, 0.5); border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_2_COL2}}</div>
      </div>
      
      <div style="display: grid; grid-template-columns: 1.8fr 1fr 1fr; border-bottom: 1px solid rgba(255, 255, 255, 0.05);">
        <div style="padding: 20px 24px; font-size: 15px; font-weight: 500; color: #FFFFFF;">{{ROW_3_LABEL}}</div>
        <div style="padding: 20px 24px; text-align: center; font-size: 15px; font-weight: 700; color: #FF8B36; border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_3_COL1}}</div>
        <div style="padding: 20px 24px; text-align: center; font-size: 15px; color: rgba(255, 255, 255, 0.5); border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_3_COL2}}</div>
      </div>
      
      <div style="display: grid; grid-template-columns: 1.8fr 1fr 1fr; background: rgba(255, 255, 255, 0.02); border-bottom: 1px solid rgba(255, 255, 255, 0.05);">
        <div style="padding: 20px 24px; font-size: 15px; font-weight: 500; color: #FFFFFF;">{{ROW_4_LABEL}}</div>
        <div style="padding: 20px 24px; text-align: center; font-size: 15px; font-weight: 700; color: #FF8B36; border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_4_COL1}}</div>
        <div style="padding: 20px 24px; text-align: center; font-size: 15px; color: rgba(255, 255, 255, 0.5); border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_4_COL2}}</div>
      </div>
      
      <div style="display: grid; grid-template-columns: 1.8fr 1fr 1fr;">
        <div style="padding: 20px 24px; font-size: 15px; font-weight: 500; color: #FFFFFF;">{{ROW_5_LABEL}}</div>
        <div style="padding: 20px 24px; text-align: center; font-size: 15px; font-weight: 700; color: #2D8CFF; border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_5_COL1}}</div>
        <div style="padding: 20px 24px; text-align: center; font-size: 15px; color: rgba(255, 255, 255, 0.5); border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_5_COL2}}</div>
      </div>
    </div>
  </div>
</div>`
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TEMPLATE 5: PRICING CARDS
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "pricing-cards",
    name: "Карточки тарифов",
    description: "Элегантные карточки тарифов",
    useCase: "Цены, тарифы, стоимость услуг",
    placeholders: ["{{TITLE}}", "{{PLAN_1_NAME}}", "{{PLAN_1_PRICE}}", "{{PLAN_1_PERIOD}}", "{{PLAN_1_DESC}}", "{{PLAN_1_FEATURES}}", "{{PLAN_2_NAME}}", "{{PLAN_2_PRICE}}", "{{PLAN_2_PERIOD}}", "{{PLAN_2_DESC}}", "{{PLAN_2_FEATURES}}", "{{PLAN_3_NAME}}", "{{PLAN_3_PRICE}}", "{{PLAN_3_PERIOD}}", "{{PLAN_3_DESC}}", "{{PLAN_3_FEATURES}}"],
    html: `<div style="position: relative; padding: 48px; border-radius: 24px; background: linear-gradient(180deg, #FAFAFA 0%, #F0F0F0 100%);">
  <div style="text-align: center; margin-bottom: 40px;">
    <h2 style="font-size: 32px; font-weight: 800; color: #1A1A1A;">{{TITLE}}</h2>
  </div>
  
  <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; align-items: stretch;">
    
    <div style="background: rgba(255, 255, 255, 0.9); border: 1px solid rgba(0, 0, 0, 0.08); border-radius: 20px; padding: 36px; display: flex; flex-direction: column;">
      <div style="margin-bottom: 24px;">
        <h3 style="font-size: 20px; font-weight: 700; margin-bottom: 8px; color: #1A1A1A;">{{PLAN_1_NAME}}</h3>
        <p style="font-size: 14px; color: #666666;">{{PLAN_1_DESC}}</p>
      </div>
      <div style="margin-bottom: 24px;">
        <span style="font-size: 40px; font-weight: 800; color: #1A1A1A;">{{PLAN_1_PRICE}}</span>
        <span style="font-size: 14px; color: #888888;">{{PLAN_1_PERIOD}}</span>
      </div>
      <ul style="flex-grow: 1; margin-bottom: 24px; color: #555555; padding-left: 0; list-style: none;">
        {{PLAN_1_FEATURES}}
      </ul>
      <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" 
         style="display: block; text-align: center; padding: 16px 24px; border-radius: 12px; font-weight: 600; background: #F0F0F0; color: #1A1A1A; text-decoration: none; transition: background 0.3s;">
        Выбрать план
      </a>
    </div>
    
    <div style="background: linear-gradient(135deg, #1A1A1A, #2D2D2D); border-radius: 20px; padding: 36px; display: flex; flex-direction: column; box-shadow: 0 0 60px rgba(255, 139, 54, 0.3); transform: scale(1.05); position: relative; z-index: 2;">
      <div style="position: absolute; top: -12px; left: 50%; transform: translateX(-50%); padding: 8px 20px; border-radius: 999px; background: linear-gradient(135deg, #FF8B36, #FF6B10); font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #FFFFFF;">Рекомендуем</div>
      <div style="margin-bottom: 24px;">
        <h3 style="font-size: 20px; font-weight: 700; margin-bottom: 8px; color: #FFFFFF;">{{PLAN_2_NAME}}</h3>
        <p style="font-size: 14px; color: rgba(255, 255, 255, 0.65);">{{PLAN_2_DESC}}</p>
      </div>
      <div style="margin-bottom: 24px;">
        <span style="font-size: 40px; font-weight: 800; color: #FF8B36; text-shadow: 0 0 30px rgba(255, 139, 54, 0.5);">{{PLAN_2_PRICE}}</span>
        <span style="font-size: 14px; color: rgba(255, 255, 255, 0.6);">{{PLAN_2_PERIOD}}</span>
      </div>
      <ul style="flex-grow: 1; margin-bottom: 24px; color: rgba(255, 255, 255, 0.85); padding-left: 0; list-style: none;">
        {{PLAN_2_FEATURES}}
      </ul>
      <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" 
         style="display: block; text-align: center; padding: 16px 24px; border-radius: 12px; font-weight: 600; background: linear-gradient(135deg, #FF8B36, #FF6B10); color: #FFFFFF; text-decoration: none; box-shadow: 0 0 30px rgba(255, 139, 54, 0.4);">
        Начать бесплатно
      </a>
    </div>
    
    <div style="background: rgba(255, 255, 255, 0.9); border: 1px solid rgba(0, 0, 0, 0.08); border-radius: 20px; padding: 36px; display: flex; flex-direction: column;">
      <div style="margin-bottom: 24px;">
        <h3 style="font-size: 20px; font-weight: 700; margin-bottom: 8px; color: #1A1A1A;">{{PLAN_3_NAME}}</h3>
        <p style="font-size: 14px; color: #666666;">{{PLAN_3_DESC}}</p>
      </div>
      <div style="margin-bottom: 24px;">
        <span style="font-size: 40px; font-weight: 800; color: #1A1A1A;">{{PLAN_3_PRICE}}</span>
        <span style="font-size: 14px; color: #888888;">{{PLAN_3_PERIOD}}</span>
      </div>
      <ul style="flex-grow: 1; margin-bottom: 24px; color: #555555; padding-left: 0; list-style: none;">
        {{PLAN_3_FEATURES}}
      </ul>
      <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" 
         style="display: block; text-align: center; padding: 16px 24px; border-radius: 12px; font-weight: 600; background: #F0F0F0; color: #1A1A1A; text-decoration: none; transition: background 0.3s;">
        Связаться с нами
      </a>
    </div>
  </div>
</div>`
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TEMPLATE 6: STATS SHOWCASE
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "stats-showcase",
    name: "Витрина статистики",
    description: "Впечатляющие метрики с большими числами",
    useCase: "Результаты, экономия, эффективность",
    placeholders: ["{{TITLE}}", "{{SUBTITLE}}", "{{STAT_1_VALUE}}", "{{STAT_1_LABEL}}", "{{STAT_1_DESC}}", "{{STAT_2_VALUE}}", "{{STAT_2_LABEL}}", "{{STAT_2_DESC}}", "{{STAT_3_VALUE}}", "{{STAT_3_LABEL}}", "{{STAT_3_DESC}}", "{{STAT_4_VALUE}}", "{{STAT_4_LABEL}}", "{{STAT_4_DESC}}"],
    html: `<div style="position: relative; padding: 56px 48px; border-radius: 24px; background: linear-gradient(135deg, #1A1A1A 0%, #2D2D2D 100%); overflow: hidden;">
  <div style="position: absolute; top: 20%; left: 20%; width: 300px; height: 300px; background: radial-gradient(circle, rgba(255, 139, 54, 0.15) 0%, transparent 60%);"></div>
  <div style="position: absolute; bottom: 20%; right: 20%; width: 250px; height: 250px; background: radial-gradient(circle, rgba(45, 140, 255, 0.1) 0%, transparent 60%);"></div>
  
  <div style="position: relative; z-index: 10;">
    <div style="text-align: center; margin-bottom: 48px;">
      <div style="display: inline-flex; padding: 10px 24px; margin-bottom: 20px; border-radius: 999px; background: rgba(255, 139, 54, 0.15); border: 1px solid rgba(255, 139, 54, 0.3);">
        <span style="font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: #FF8B36;">{{SUBTITLE}}</span>
      </div>
      <h2 style="font-size: 32px; font-weight: 800; color: #FFFFFF;">{{TITLE}}</h2>
    </div>
    
    <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px;">
      
      <div style="background: rgba(26, 26, 26, 0.9); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 20px; padding: 36px 28px; text-align: center; position: relative; overflow: hidden;">
        <div style="position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 100px; height: 2px; background: linear-gradient(90deg, transparent, #FF8B36, transparent);"></div>
        <div style="font-size: 48px; font-weight: 800; margin-bottom: 12px; color: #FF8B36; text-shadow: 0 0 40px rgba(255, 139, 54, 0.5);">{{STAT_1_VALUE}}</div>
        <div style="font-size: 16px; font-weight: 600; margin-bottom: 8px; color: #FFFFFF;">{{STAT_1_LABEL}}</div>
        <div style="font-size: 13px; line-height: 1.5; color: rgba(255, 255, 255, 0.55);">{{STAT_1_DESC}}</div>
      </div>
      
      <div style="background: rgba(26, 26, 26, 0.9); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 20px; padding: 36px 28px; text-align: center; position: relative; overflow: hidden;">
        <div style="position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 100px; height: 2px; background: linear-gradient(90deg, transparent, #2D8CFF, transparent);"></div>
        <div style="font-size: 48px; font-weight: 800; margin-bottom: 12px; color: #2D8CFF; text-shadow: 0 0 40px rgba(45, 140, 255, 0.5);">{{STAT_2_VALUE}}</div>
        <div style="font-size: 16px; font-weight: 600; margin-bottom: 8px; color: #FFFFFF;">{{STAT_2_LABEL}}</div>
        <div style="font-size: 13px; line-height: 1.5; color: rgba(255, 255, 255, 0.55);">{{STAT_2_DESC}}</div>
      </div>
      
      <div style="background: rgba(26, 26, 26, 0.9); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 20px; padding: 36px 28px; text-align: center; position: relative; overflow: hidden;">
        <div style="position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 100px; height: 2px; background: linear-gradient(90deg, transparent, #FF8B36, transparent);"></div>
        <div style="font-size: 48px; font-weight: 800; margin-bottom: 12px; color: #FF8B36; text-shadow: 0 0 40px rgba(255, 139, 54, 0.5);">{{STAT_3_VALUE}}</div>
        <div style="font-size: 16px; font-weight: 600; margin-bottom: 8px; color: #FFFFFF;">{{STAT_3_LABEL}}</div>
        <div style="font-size: 13px; line-height: 1.5; color: rgba(255, 255, 255, 0.55);">{{STAT_3_DESC}}</div>
      </div>
      
      <div style="background: rgba(26, 26, 26, 0.9); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 20px; padding: 36px 28px; text-align: center; position: relative; overflow: hidden;">
        <div style="position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 100px; height: 2px; background: linear-gradient(90deg, transparent, #2D8CFF, transparent);"></div>
        <div style="font-size: 48px; font-weight: 800; margin-bottom: 12px; color: #2D8CFF; text-shadow: 0 0 40px rgba(45, 140, 255, 0.5);">{{STAT_4_VALUE}}</div>
        <div style="font-size: 16px; font-weight: 600; margin-bottom: 8px; color: #FFFFFF;">{{STAT_4_LABEL}}</div>
        <div style="font-size: 13px; line-height: 1.5; color: rgba(255, 255, 255, 0.55);">{{STAT_4_DESC}}</div>
      </div>
    </div>
  </div>
</div>`
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TEMPLATE 7: IMAGE GALLERY
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "image-gallery",
    name: "Галерея изображений",
    description: "Красивая галерея скриншотов",
    useCase: "Демонстрация интерфейса, аналитика",
    placeholders: ["{{TITLE}}", "{{IMAGE_1}}", "{{IMAGE_1_TITLE}}", "{{IMAGE_1_DESC}}", "{{IMAGE_2}}", "{{IMAGE_2_TITLE}}", "{{IMAGE_2_DESC}}", "{{IMAGE_3}}", "{{IMAGE_3_TITLE}}", "{{IMAGE_3_DESC}}"],
    html: `<div style="position: relative; padding: 48px; border-radius: 24px; background: rgba(255, 255, 255, 0.9); border: 1px solid rgba(0, 0, 0, 0.06);">
  <div style="position: absolute; top: 0; left: 0; right: 0; height: 200px; background: linear-gradient(180deg, rgba(255, 139, 54, 0.05) 0%, transparent 100%); border-radius: 24px 24px 0 0;"></div>
  
  <div style="position: relative; z-index: 10;">
    <div style="text-align: center; margin-bottom: 40px;">
      <h2 style="font-size: 32px; font-weight: 800; color: #1A1A1A;">{{TITLE}}</h2>
    </div>
    
    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px;">
      
      <div style="background: rgba(255, 255, 255, 0.9); border: 1px solid rgba(0, 0, 0, 0.08); border-radius: 20px; overflow: hidden; box-shadow: 0 10px 40px -10px rgba(0, 0, 0, 0.1);">
        <div style="position: relative; overflow: hidden;">
          <img src="{{IMAGE_1}}" alt="{{IMAGE_1_TITLE}}" style="width: 100%; height: 180px; object-fit: cover;" />
          <div style="position: absolute; inset: 0; background: linear-gradient(180deg, transparent 50%, rgba(0, 0, 0, 0.5) 100%);"></div>
        </div>
        <div style="padding: 24px;">
          <h4 style="font-size: 16px; font-weight: 700; margin-bottom: 8px; color: #1A1A1A;">{{IMAGE_1_TITLE}}</h4>
          <p style="font-size: 14px; line-height: 1.6; color: #666666;">{{IMAGE_1_DESC}}</p>
        </div>
      </div>
      
      <div style="background: rgba(255, 255, 255, 0.9); border: 1px solid rgba(0, 0, 0, 0.08); border-radius: 20px; overflow: hidden; box-shadow: 0 10px 40px -10px rgba(0, 0, 0, 0.1);">
        <div style="position: relative; overflow: hidden;">
          <img src="{{IMAGE_2}}" alt="{{IMAGE_2_TITLE}}" style="width: 100%; height: 180px; object-fit: cover;" />
          <div style="position: absolute; inset: 0; background: linear-gradient(180deg, transparent 50%, rgba(0, 0, 0, 0.5) 100%);"></div>
        </div>
        <div style="padding: 24px;">
          <h4 style="font-size: 16px; font-weight: 700; margin-bottom: 8px; color: #1A1A1A;">{{IMAGE_2_TITLE}}</h4>
          <p style="font-size: 14px; line-height: 1.6; color: #666666;">{{IMAGE_2_DESC}}</p>
        </div>
      </div>
      
      <div style="background: rgba(255, 255, 255, 0.9); border: 1px solid rgba(0, 0, 0, 0.08); border-radius: 20px; overflow: hidden; box-shadow: 0 10px 40px -10px rgba(0, 0, 0, 0.1);">
        <div style="position: relative; overflow: hidden;">
          <img src="{{IMAGE_3}}" alt="{{IMAGE_3_TITLE}}" style="width: 100%; height: 180px; object-fit: cover;" />
          <div style="position: absolute; inset: 0; background: linear-gradient(180deg, transparent 50%, rgba(0, 0, 0, 0.5) 100%);"></div>
        </div>
        <div style="padding: 24px;">
          <h4 style="font-size: 16px; font-weight: 700; margin-bottom: 8px; color: #1A1A1A;">{{IMAGE_3_TITLE}}</h4>
          <p style="font-size: 14px; line-height: 1.6; color: #666666;">{{IMAGE_3_DESC}}</p>
        </div>
      </div>
    </div>
  </div>
</div>`
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TEMPLATE 8: FAQ LIST
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "faq-list",
    name: "Список FAQ",
    description: "Элегантный список часто задаваемых вопросов",
    useCase: "Ответы на вопросы, FAQ",
    placeholders: ["{{TITLE}}", "{{Q1}}", "{{A1}}", "{{Q2}}", "{{A2}}", "{{Q3}}", "{{A3}}", "{{Q4}}", "{{A4}}", "{{Q5}}", "{{A5}}"],
    html: `<div style="position: relative; padding: 48px; border-radius: 24px; background: linear-gradient(135deg, #FAFAFA 0%, #F5F5F5 100%);">
  <div style="position: absolute; top: 0; right: 0; width: 200px; height: 200px; background: radial-gradient(circle, rgba(255, 139, 54, 0.1) 0%, transparent 60%);"></div>
  
  <div style="position: relative; z-index: 10; max-width: 800px; margin: 0 auto;">
    <div style="text-align: center; margin-bottom: 40px;">
      <h2 style="font-size: 32px; font-weight: 800; color: #1A1A1A;">{{TITLE}}</h2>
    </div>
    
    <div style="display: flex; flex-direction: column; gap: 16px;">
      
      <div style="background: rgba(255, 255, 255, 0.9); border: 1px solid rgba(0, 0, 0, 0.06); border-radius: 20px; padding: 28px;">
        <div style="display: flex; align-items: flex-start; gap: 16px;">
          <div style="width: 36px; height: 36px; flex-shrink: 0; border-radius: 10px; background: linear-gradient(135deg, #FF8B36, #FF6B10); display: flex; align-items: center; justify-content: center; box-shadow: 0 0 20px rgba(255, 139, 54, 0.3);">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          </div>
          <div style="flex: 1;">
            <h4 style="font-size: 16px; font-weight: 700; margin-bottom: 10px; color: #1A1A1A;">{{Q1}}</h4>
            <p style="font-size: 14px; line-height: 1.7; color: #666666; margin: 0;">{{A1}}</p>
          </div>
        </div>
      </div>
      
      <div style="background: rgba(255, 255, 255, 0.9); border: 1px solid rgba(0, 0, 0, 0.06); border-radius: 20px; padding: 28px;">
        <div style="display: flex; align-items: flex-start; gap: 16px;">
          <div style="width: 36px; height: 36px; flex-shrink: 0; border-radius: 10px; background: linear-gradient(135deg, #2D8CFF, #1A6FD9); display: flex; align-items: center; justify-content: center; box-shadow: 0 0 20px rgba(45, 140, 255, 0.3);">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          </div>
          <div style="flex: 1;">
            <h4 style="font-size: 16px; font-weight: 700; margin-bottom: 10px; color: #1A1A1A;">{{Q2}}</h4>
            <p style="font-size: 14px; line-height: 1.7; color: #666666; margin: 0;">{{A2}}</p>
          </div>
        </div>
      </div>
      
      <div style="background: rgba(255, 255, 255, 0.9); border: 1px solid rgba(0, 0, 0, 0.06); border-radius: 20px; padding: 28px;">
        <div style="display: flex; align-items: flex-start; gap: 16px;">
          <div style="width: 36px; height: 36px; flex-shrink: 0; border-radius: 10px; background: linear-gradient(135deg, #FF8B36, #FF6B10); display: flex; align-items: center; justify-content: center; box-shadow: 0 0 20px rgba(255, 139, 54, 0.3);">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          </div>
          <div style="flex: 1;">
            <h4 style="font-size: 16px; font-weight: 700; margin-bottom: 10px; color: #1A1A1A;">{{Q3}}</h4>
            <p style="font-size: 14px; line-height: 1.7; color: #666666; margin: 0;">{{A3}}</p>
          </div>
        </div>
      </div>
      
      <div style="background: rgba(255, 255, 255, 0.9); border: 1px solid rgba(0, 0, 0, 0.06); border-radius: 20px; padding: 28px;">
        <div style="display: flex; align-items: flex-start; gap: 16px;">
          <div style="width: 36px; height: 36px; flex-shrink: 0; border-radius: 10px; background: linear-gradient(135deg, #2D8CFF, #1A6FD9); display: flex; align-items: center; justify-content: center; box-shadow: 0 0 20px rgba(45, 140, 255, 0.3);">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          </div>
          <div style="flex: 1;">
            <h4 style="font-size: 16px; font-weight: 700; margin-bottom: 10px; color: #1A1A1A;">{{Q4}}</h4>
            <p style="font-size: 14px; line-height: 1.7; color: #666666; margin: 0;">{{A4}}</p>
          </div>
        </div>
      </div>
      
      <div style="background: rgba(255, 255, 255, 0.9); border: 1px solid rgba(0, 0, 0, 0.06); border-radius: 20px; padding: 28px;">
        <div style="display: flex; align-items: flex-start; gap: 16px;">
          <div style="width: 36px; height: 36px; flex-shrink: 0; border-radius: 10px; background: linear-gradient(135deg, #FF8B36, #FF6B10); display: flex; align-items: center; justify-content: center; box-shadow: 0 0 20px rgba(255, 139, 54, 0.3);">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          </div>
          <div style="flex: 1;">
            <h4 style="font-size: 16px; font-weight: 700; margin-bottom: 10px; color: #1A1A1A;">{{Q5}}</h4>
            <p style="font-size: 14px; line-height: 1.7; color: #666666; margin: 0;">{{A5}}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TEMPLATE 9: CTA BANNER
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "cta-banner",
    name: "CTA Баннер",
    description: "Призыв к действию с градиентным фоном",
    useCase: "Призыв оставить заявку, финальный блок",
    placeholders: ["{{TITLE}}", "{{DESCRIPTION}}", "{{CTA_TEXT}}", "{{SECONDARY_TEXT}}"],
    html: `<div style="position: relative; padding: 64px 48px; border-radius: 24px; background: linear-gradient(135deg, #1A1A1A 0%, #2D2D2D 100%); overflow: hidden;">
  <div style="position: absolute; inset: 0; background: radial-gradient(ellipse at 20% 30%, rgba(255, 139, 54, 0.2) 0%, transparent 50%), radial-gradient(ellipse at 80% 70%, rgba(45, 140, 255, 0.15) 0%, transparent 50%);"></div>
  
  <div style="position: relative; z-index: 10; text-align: center; max-width: 600px; margin: 0 auto;">
    <h2 style="font-size: 36px; font-weight: 800; margin-bottom: 20px; line-height: 1.2; color: #FFFFFF;">{{TITLE}}</h2>
    <p style="font-size: 18px; margin-bottom: 36px; line-height: 1.7; color: rgba(255, 255, 255, 0.75);">{{DESCRIPTION}}</p>
    
    <div style="display: flex; flex-direction: column; align-items: center; gap: 16px;">
      <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" 
         style="display: inline-flex; align-items: center; gap: 12px; padding: 20px 40px; border-radius: 16px; font-weight: 700; font-size: 16px; background: linear-gradient(135deg, #FF8B36 0%, #FF6B10 100%); color: #FFFFFF; text-decoration: none; box-shadow: 0 0 40px rgba(255, 139, 54, 0.4); transition: transform 0.3s;">
        {{CTA_TEXT}}
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </a>
      <span style="font-size: 14px; color: rgba(255, 255, 255, 0.5);">{{SECONDARY_TEXT}}</span>
    </div>
  </div>
</div>`
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TEMPLATE 10: FEATURE SPOTLIGHT
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "feature-spotlight",
    name: "Spotlight функции",
    description: "Большой блок с описанием одной функции",
    useCase: "Детальное описание функции, кейс",
    placeholders: ["{{BADGE}}", "{{TITLE}}", "{{DESCRIPTION}}", "{{IMAGE}}", "{{FEATURE_1}}", "{{FEATURE_2}}", "{{FEATURE_3}}", "{{FEATURE_4}}"],
    html: `<div style="position: relative; padding: 48px; border-radius: 24px; background: rgba(255, 255, 255, 0.9); border: 1px solid rgba(0, 0, 0, 0.06);">
  <div style="position: absolute; top: 0; right: 0; width: 50%; height: 100%; background: linear-gradient(135deg, rgba(255, 139, 54, 0.04) 0%, rgba(45, 140, 255, 0.04) 100%); border-radius: 0 24px 24px 0;"></div>
  
  <div style="position: relative; z-index: 10; display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: center;">
    
    <div>
      <div style="display: inline-flex; padding: 10px 20px; margin-bottom: 20px; border-radius: 999px; background: rgba(255, 139, 54, 0.1); border: 1px solid rgba(255, 139, 54, 0.2);">
        <span style="font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: #FF8B36;">{{BADGE}}</span>
      </div>
      
      <h2 style="font-size: 32px; font-weight: 800; margin-bottom: 20px; line-height: 1.2; color: #1A1A1A;">{{TITLE}}</h2>
      
      <p style="font-size: 16px; margin-bottom: 32px; line-height: 1.7; color: #666666;">{{DESCRIPTION}}</p>
      
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
        <div style="display: flex; align-items: center; gap: 12px; padding: 14px 16px; border-radius: 12px; background: rgba(255, 139, 54, 0.05);">
          <div style="width: 28px; height: 28px; border-radius: 8px; background: linear-gradient(135deg, #FF8B36, #FF6B10); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <span style="font-size: 14px; font-weight: 600; color: #1A1A1A;">{{FEATURE_1}}</span>
        </div>
        
        <div style="display: flex; align-items: center; gap: 12px; padding: 14px 16px; border-radius: 12px; background: rgba(45, 140, 255, 0.05);">
          <div style="width: 28px; height: 28px; border-radius: 8px; background: linear-gradient(135deg, #2D8CFF, #1A6FD9); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <span style="font-size: 14px; font-weight: 600; color: #1A1A1A;">{{FEATURE_2}}</span>
        </div>
        
        <div style="display: flex; align-items: center; gap: 12px; padding: 14px 16px; border-radius: 12px; background: rgba(255, 139, 54, 0.05);">
          <div style="width: 28px; height: 28px; border-radius: 8px; background: linear-gradient(135deg, #FF8B36, #FF6B10); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <span style="font-size: 14px; font-weight: 600; color: #1A1A1A;">{{FEATURE_3}}</span>
        </div>
        
        <div style="display: flex; align-items: center; gap: 12px; padding: 14px 16px; border-radius: 12px; background: rgba(45, 140, 255, 0.05);">
          <div style="width: 28px; height: 28px; border-radius: 8px; background: linear-gradient(135deg, #2D8CFF, #1A6FD9); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <span style="font-size: 14px; font-weight: 600; color: #1A1A1A;">{{FEATURE_4}}</span>
        </div>
      </div>
      
      <div style="margin-top: 32px;">
        <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" 
           style="display: inline-flex; align-items: center; gap: 8px; font-weight: 600; font-size: 15px; color: #FF8B36; text-decoration: none;">
          Узнать подробнее
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </a>
      </div>
    </div>
    
    <div style="position: relative;">
      <div style="position: absolute; inset: -20px; border-radius: 24px; background: radial-gradient(ellipse at center, rgba(255, 139, 54, 0.15) 0%, transparent 60%);"></div>
      <img src="{{IMAGE}}" alt="Feature" style="position: relative; width: 100%; border-radius: 20px; box-shadow: 0 20px 60px -15px rgba(0, 0, 0, 0.2); border: 1px solid rgba(0, 0, 0, 0.08);" />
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
