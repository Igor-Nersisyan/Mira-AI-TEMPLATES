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
  // TEMPLATE 1: HERO METRICS - Главный hero-блок с метриками
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "hero-metrics",
    name: "Hero с метриками",
    description: "Впечатляющий hero-блок с заголовком, описанием и плавающими метриками",
    useCase: "Вопросы о продукте, возможностях, общее знакомство",
    placeholders: ["{{TITLE}}", "{{SUBTITLE}}", "{{DESCRIPTION}}", "{{METRIC_1_VALUE}}", "{{METRIC_1_LABEL}}", "{{METRIC_2_VALUE}}", "{{METRIC_2_LABEL}}", "{{METRIC_3_VALUE}}", "{{METRIC_3_LABEL}}", "{{CTA_TEXT}}"],
    html: `<div class="relative p-12 rounded-3xl gradient-dark overflow-hidden">
  <div class="absolute inset-0 gradient-mesh opacity-60"></div>
  <div class="absolute inset-0 grid-pattern opacity-20"></div>
  <div class="absolute top-10 right-10 w-48 h-48 blob blob-animate gradient-primary opacity-15"></div>
  <div class="absolute bottom-10 left-10 w-32 h-32 blob blob-animate gradient-secondary opacity-10" style="animation-delay: -2s;"></div>
  
  <div class="relative z-10 max-w-4xl mx-auto text-center">
    <div class="inline-flex items-center gap-2 px-5 py-2 mb-6 rounded-full glass-primary animate-slide-up">
      <span class="text-sm font-semibold" style="color: #FF8B36;">{{SUBTITLE}}</span>
    </div>
    
    <h1 class="text-4xl md:text-5xl font-extrabold mb-6 leading-tight animate-slide-up" style="color: #FFFFFF; animation-delay: 0.1s;">
      {{TITLE}}
    </h1>
    
    <p class="text-lg mb-10 max-w-2xl mx-auto leading-relaxed animate-slide-up" style="color: rgba(255, 255, 255, 0.75); animation-delay: 0.2s;">
      {{DESCRIPTION}}
    </p>
    
    <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" 
       class="inline-flex items-center gap-3 px-8 py-4 rounded-xl font-semibold gradient-primary glow-primary hover-lift animate-slide-up" 
       style="color: #FFFFFF; animation-delay: 0.3s;">
      {{CTA_TEXT}}
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
    </a>
    
    <div class="grid grid-cols-3 gap-6 mt-14">
      <div class="glass-dark rounded-2xl p-6 text-center hover-lift animate-slide-up" style="animation-delay: 0.4s;">
        <div class="text-3xl md:text-4xl font-extrabold mb-2 text-glow" style="color: #FF8B36;">{{METRIC_1_VALUE}}</div>
        <div class="text-sm font-medium" style="color: rgba(255, 255, 255, 0.7);">{{METRIC_1_LABEL}}</div>
      </div>
      <div class="glass-dark rounded-2xl p-6 text-center hover-lift animate-slide-up" style="animation-delay: 0.5s;">
        <div class="text-3xl md:text-4xl font-extrabold mb-2" style="color: #2D8CFF; text-shadow: 0 0 30px rgba(45, 140, 255, 0.5);">{{METRIC_2_VALUE}}</div>
        <div class="text-sm font-medium" style="color: rgba(255, 255, 255, 0.7);">{{METRIC_2_LABEL}}</div>
      </div>
      <div class="glass-dark rounded-2xl p-6 text-center hover-lift animate-slide-up" style="animation-delay: 0.6s;">
        <div class="text-3xl md:text-4xl font-extrabold mb-2 text-glow" style="color: #FF8B36;">{{METRIC_3_VALUE}}</div>
        <div class="text-sm font-medium" style="color: rgba(255, 255, 255, 0.7);">{{METRIC_3_LABEL}}</div>
      </div>
    </div>
  </div>
</div>`
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TEMPLATE 2: BENTO FEATURES - Сетка возможностей Bento-стиль
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "bento-features",
    name: "Bento-сетка возможностей",
    description: "Современная Bento-сетка с разноразмерными карточками возможностей",
    useCase: "Описание функций продукта, возможностей, преимуществ",
    placeholders: ["{{SECTION_TITLE}}", "{{MAIN_TITLE}}", "{{MAIN_DESC}}", "{{MAIN_IMAGE}}", "{{FEATURE_1_TITLE}}", "{{FEATURE_1_DESC}}", "{{FEATURE_2_TITLE}}", "{{FEATURE_2_DESC}}", "{{FEATURE_3_TITLE}}", "{{FEATURE_3_DESC}}", "{{FEATURE_4_TITLE}}", "{{FEATURE_4_DESC}}"],
    html: `<div class="relative p-10 rounded-3xl overflow-hidden" style="background: linear-gradient(180deg, #FAFAFA 0%, #F3F3F3 100%);">
  <div class="absolute inset-0 dot-pattern opacity-40"></div>
  
  <div class="relative z-10">
    <div class="text-center mb-10">
      <div class="inline-flex px-4 py-1.5 mb-4 rounded-full glass-primary animate-slide-up">
        <span class="text-xs font-bold uppercase tracking-wider" style="color: #FF8B36;">{{SECTION_TITLE}}</span>
      </div>
    </div>
    
    <div class="grid grid-cols-12 gap-5" style="grid-auto-rows: minmax(140px, auto);">
      
      <div class="col-span-8 row-span-2 glass rounded-2xl p-8 hover-lift hover-glow animate-slide-up relative overflow-hidden group">
        <div class="absolute top-0 right-0 w-40 h-40 gradient-radial-glow opacity-50"></div>
        <div class="relative z-10">
          <h3 class="text-2xl font-bold mb-3" style="color: #1A1A1A;">{{MAIN_TITLE}}</h3>
          <p class="text-base mb-6 leading-relaxed" style="color: #555555;">{{MAIN_DESC}}</p>
          <img src="{{MAIN_IMAGE}}" alt="" class="w-full rounded-xl shadow-luxury border" style="border-color: rgba(0,0,0,0.08); max-height: 240px; object-fit: cover;" />
        </div>
      </div>
      
      <div class="col-span-4 row-span-2 gradient-dark rounded-2xl p-7 hover-lift glow-primary animate-slide-up relative overflow-hidden" style="animation-delay: 0.1s;">
        <div class="absolute bottom-0 right-0 w-32 h-32 blob gradient-primary opacity-20"></div>
        <div class="relative z-10 h-full flex flex-col">
          <div class="w-12 h-12 mb-5 rounded-xl gradient-primary flex items-center justify-center glow-primary animate-float">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
          </div>
          <h3 class="text-xl font-bold mb-3" style="color: #FFFFFF;">{{FEATURE_1_TITLE}}</h3>
          <p class="text-sm leading-relaxed flex-grow" style="color: rgba(255, 255, 255, 0.75);">{{FEATURE_1_DESC}}</p>
          <div class="mt-5 pt-4" style="border-top: 1px solid rgba(255, 255, 255, 0.1);">
            <span class="inline-flex items-center gap-2 text-sm font-semibold" style="color: #FF8B36;">
              Подробнее
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </span>
          </div>
        </div>
      </div>
      
      <div class="col-span-4 glass rounded-2xl p-6 hover-lift hover-glow animate-slide-up" style="animation-delay: 0.2s;">
        <div class="w-11 h-11 mb-4 rounded-xl flex items-center justify-center" style="background: rgba(45, 140, 255, 0.15);">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2D8CFF" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
        </div>
        <h4 class="text-base font-bold mb-2" style="color: #1A1A1A;">{{FEATURE_2_TITLE}}</h4>
        <p class="text-sm leading-relaxed" style="color: #666666;">{{FEATURE_2_DESC}}</p>
      </div>
      
      <div class="col-span-4 glass rounded-2xl p-6 hover-lift hover-glow animate-slide-up" style="animation-delay: 0.3s;">
        <div class="w-11 h-11 mb-4 rounded-xl flex items-center justify-center" style="background: rgba(255, 139, 54, 0.15);">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FF8B36" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
        </div>
        <h4 class="text-base font-bold mb-2" style="color: #1A1A1A;">{{FEATURE_3_TITLE}}</h4>
        <p class="text-sm leading-relaxed" style="color: #666666;">{{FEATURE_3_DESC}}</p>
      </div>
      
      <div class="col-span-4 glass-primary rounded-2xl p-6 hover-lift hover-glow animate-slide-up" style="animation-delay: 0.4s;">
        <div class="w-11 h-11 mb-4 rounded-xl gradient-primary flex items-center justify-center glow-primary">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
        </div>
        <h4 class="text-base font-bold mb-2" style="color: #1A1A1A;">{{FEATURE_4_TITLE}}</h4>
        <p class="text-sm leading-relaxed" style="color: #666666;">{{FEATURE_4_DESC}}</p>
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
    html: `<div class="relative p-10 rounded-3xl glass overflow-hidden">
  <div class="absolute inset-0 gradient-mesh opacity-30"></div>
  <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 gradient-radial-glow opacity-40"></div>
  
  <div class="relative z-10">
    <div class="text-center mb-12">
      <h2 class="text-3xl font-extrabold animate-slide-up" style="color: #1A1A1A;">{{TITLE}}</h2>
    </div>
    
    <div class="grid grid-cols-4 gap-8 relative">
      <div class="absolute top-12 left-[12%] right-[12%] h-1 rounded-full" style="background: linear-gradient(90deg, #FF8B36, #2D8CFF, #FF8B36, #2D8CFF); opacity: 0.25;"></div>
      
      <div class="text-center relative animate-slide-up" style="animation-delay: 0.1s;">
        <div class="w-24 h-24 mx-auto mb-6 rounded-3xl gradient-primary flex items-center justify-center glow-primary hover-lift animate-float relative z-10">
          <span class="text-3xl font-extrabold" style="color: #FFFFFF;">1</span>
        </div>
        <h4 class="text-lg font-bold mb-3" style="color: #1A1A1A;">{{STEP_1_TITLE}}</h4>
        <p class="text-sm leading-relaxed" style="color: #666666;">{{STEP_1_DESC}}</p>
      </div>
      
      <div class="text-center relative animate-slide-up" style="animation-delay: 0.2s;">
        <div class="w-24 h-24 mx-auto mb-6 rounded-3xl gradient-secondary flex items-center justify-center hover-lift animate-float relative z-10" style="box-shadow: 0 0 30px rgba(45, 140, 255, 0.4); animation-delay: -1s;">
          <span class="text-3xl font-extrabold" style="color: #FFFFFF;">2</span>
        </div>
        <h4 class="text-lg font-bold mb-3" style="color: #1A1A1A;">{{STEP_2_TITLE}}</h4>
        <p class="text-sm leading-relaxed" style="color: #666666;">{{STEP_2_DESC}}</p>
      </div>
      
      <div class="text-center relative animate-slide-up" style="animation-delay: 0.3s;">
        <div class="w-24 h-24 mx-auto mb-6 rounded-3xl gradient-primary flex items-center justify-center glow-primary hover-lift animate-float relative z-10" style="animation-delay: -2s;">
          <span class="text-3xl font-extrabold" style="color: #FFFFFF;">3</span>
        </div>
        <h4 class="text-lg font-bold mb-3" style="color: #1A1A1A;">{{STEP_3_TITLE}}</h4>
        <p class="text-sm leading-relaxed" style="color: #666666;">{{STEP_3_DESC}}</p>
      </div>
      
      <div class="text-center relative animate-slide-up" style="animation-delay: 0.4s;">
        <div class="w-24 h-24 mx-auto mb-6 rounded-3xl gradient-secondary flex items-center justify-center hover-lift animate-float relative z-10" style="box-shadow: 0 0 30px rgba(45, 140, 255, 0.4); animation-delay: -3s;">
          <span class="text-3xl font-extrabold" style="color: #FFFFFF;">4</span>
        </div>
        <h4 class="text-lg font-bold mb-3" style="color: #1A1A1A;">{{STEP_4_TITLE}}</h4>
        <p class="text-sm leading-relaxed" style="color: #666666;">{{STEP_4_DESC}}</p>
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
    html: `<div class="relative p-10 rounded-3xl gradient-dark overflow-hidden">
  <div class="absolute inset-0 grid-pattern opacity-15"></div>
  <div class="absolute top-0 left-0 w-80 h-80 gradient-radial-glow opacity-40"></div>
  <div class="absolute bottom-0 right-0 w-64 h-64 rounded-full" style="background: radial-gradient(circle, rgba(45, 140, 255, 0.15) 0%, transparent 60%);"></div>
  
  <div class="relative z-10">
    <div class="text-center mb-10">
      <h2 class="text-3xl font-extrabold animate-slide-up" style="color: #FFFFFF;">{{TITLE}}</h2>
    </div>
    
    <div class="glass-dark rounded-2xl overflow-hidden animate-slide-up" style="animation-delay: 0.1s;">
      <div class="grid grid-cols-[1.8fr_1fr_1fr]" style="background: rgba(255, 255, 255, 0.05); border-bottom: 1px solid rgba(255, 255, 255, 0.08);">
        <div class="p-5 text-xs font-bold uppercase tracking-wider" style="color: rgba(255, 255, 255, 0.5);">Критерий</div>
        <div class="p-5 text-center text-sm font-bold glass-primary" style="color: #FF8B36; border-left: 1px solid rgba(255, 255, 255, 0.08);">{{COL_1_HEADER}}</div>
        <div class="p-5 text-center text-sm font-semibold" style="color: rgba(255, 255, 255, 0.6); border-left: 1px solid rgba(255, 255, 255, 0.08);">{{COL_2_HEADER}}</div>
      </div>
      
      <div class="grid grid-cols-[1.8fr_1fr_1fr] hover-elevate" style="border-bottom: 1px solid rgba(255, 255, 255, 0.05);">
        <div class="p-5 text-base font-medium" style="color: #FFFFFF;">{{ROW_1_LABEL}}</div>
        <div class="p-5 text-center text-base font-bold" style="color: #FF8B36; border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_1_COL1}}</div>
        <div class="p-5 text-center text-base" style="color: rgba(255, 255, 255, 0.5); border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_1_COL2}}</div>
      </div>
      
      <div class="grid grid-cols-[1.8fr_1fr_1fr] hover-elevate" style="background: rgba(255, 255, 255, 0.02); border-bottom: 1px solid rgba(255, 255, 255, 0.05);">
        <div class="p-5 text-base font-medium" style="color: #FFFFFF;">{{ROW_2_LABEL}}</div>
        <div class="p-5 text-center text-base font-bold" style="color: #FF8B36; border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_2_COL1}}</div>
        <div class="p-5 text-center text-base" style="color: rgba(255, 255, 255, 0.5); border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_2_COL2}}</div>
      </div>
      
      <div class="grid grid-cols-[1.8fr_1fr_1fr] hover-elevate" style="border-bottom: 1px solid rgba(255, 255, 255, 0.05);">
        <div class="p-5 text-base font-medium" style="color: #FFFFFF;">{{ROW_3_LABEL}}</div>
        <div class="p-5 text-center text-base font-bold" style="color: #FF8B36; border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_3_COL1}}</div>
        <div class="p-5 text-center text-base" style="color: rgba(255, 255, 255, 0.5); border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_3_COL2}}</div>
      </div>
      
      <div class="grid grid-cols-[1.8fr_1fr_1fr] hover-elevate" style="background: rgba(255, 255, 255, 0.02); border-bottom: 1px solid rgba(255, 255, 255, 0.05);">
        <div class="p-5 text-base font-medium" style="color: #FFFFFF;">{{ROW_4_LABEL}}</div>
        <div class="p-5 text-center text-base font-bold" style="color: #FF8B36; border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_4_COL1}}</div>
        <div class="p-5 text-center text-base" style="color: rgba(255, 255, 255, 0.5); border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_4_COL2}}</div>
      </div>
      
      <div class="grid grid-cols-[1.8fr_1fr_1fr] hover-elevate">
        <div class="p-5 text-base font-medium" style="color: #FFFFFF;">{{ROW_5_LABEL}}</div>
        <div class="p-5 text-center text-base font-bold" style="color: #2D8CFF; border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_5_COL1}}</div>
        <div class="p-5 text-center text-base" style="color: rgba(255, 255, 255, 0.5); border-left: 1px solid rgba(255, 255, 255, 0.05);">{{ROW_5_COL2}}</div>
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
    html: `<div class="relative p-10 rounded-3xl overflow-hidden" style="background: linear-gradient(180deg, #FAFAFA 0%, #F0F0F0 100%);">
  <div class="absolute inset-0 grid-pattern opacity-20"></div>
  
  <div class="relative z-10">
    <div class="text-center mb-10">
      <h2 class="text-3xl font-extrabold animate-slide-up" style="color: #1A1A1A;">{{TITLE}}</h2>
    </div>
    
    <div class="grid grid-cols-3 gap-6 items-stretch">
      
      <div class="glass rounded-2xl p-8 flex flex-col hover-lift hover-glow animate-slide-up" style="animation-delay: 0.1s;">
        <div class="mb-6">
          <h3 class="text-xl font-bold mb-2" style="color: #1A1A1A;">{{PLAN_1_NAME}}</h3>
          <p class="text-sm" style="color: #666666;">{{PLAN_1_DESC}}</p>
        </div>
        <div class="mb-6">
          <span class="text-4xl font-extrabold" style="color: #1A1A1A;">{{PLAN_1_PRICE}}</span>
          <span class="text-sm" style="color: #888888;">{{PLAN_1_PERIOD}}</span>
        </div>
        <ul class="flex-grow mb-6 space-y-3" style="color: #555555;">
          {{PLAN_1_FEATURES}}
        </ul>
        <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" 
           class="block text-center py-3.5 px-6 rounded-xl font-semibold hover-lift" 
           style="background: #F0F0F0; color: #1A1A1A;">
          Выбрать план
        </a>
      </div>
      
      <div class="gradient-dark rounded-2xl p-8 flex flex-col shadow-floating glow-primary animate-slide-up relative" style="animation-delay: 0.2s; transform: scale(1.05); z-index: 2;">
        <div class="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full gradient-primary text-xs font-bold uppercase tracking-wide" style="color: #FFFFFF;">Рекомендуем</div>
        <div class="mb-6">
          <h3 class="text-xl font-bold mb-2" style="color: #FFFFFF;">{{PLAN_2_NAME}}</h3>
          <p class="text-sm" style="color: rgba(255, 255, 255, 0.65);">{{PLAN_2_DESC}}</p>
        </div>
        <div class="mb-6">
          <span class="text-4xl font-extrabold text-glow" style="color: #FF8B36;">{{PLAN_2_PRICE}}</span>
          <span class="text-sm" style="color: rgba(255, 255, 255, 0.6);">{{PLAN_2_PERIOD}}</span>
        </div>
        <ul class="flex-grow mb-6 space-y-3" style="color: rgba(255, 255, 255, 0.85);">
          {{PLAN_2_FEATURES}}
        </ul>
        <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" 
           class="block text-center py-3.5 px-6 rounded-xl font-semibold gradient-primary glow-primary hover-lift" 
           style="color: #FFFFFF;">
          Начать бесплатно
        </a>
      </div>
      
      <div class="glass rounded-2xl p-8 flex flex-col hover-lift hover-glow animate-slide-up" style="animation-delay: 0.3s;">
        <div class="mb-6">
          <h3 class="text-xl font-bold mb-2" style="color: #1A1A1A;">{{PLAN_3_NAME}}</h3>
          <p class="text-sm" style="color: #666666;">{{PLAN_3_DESC}}</p>
        </div>
        <div class="mb-6">
          <span class="text-4xl font-extrabold" style="color: #1A1A1A;">{{PLAN_3_PRICE}}</span>
          <span class="text-sm" style="color: #888888;">{{PLAN_3_PERIOD}}</span>
        </div>
        <ul class="flex-grow mb-6 space-y-3" style="color: #555555;">
          {{PLAN_3_FEATURES}}
        </ul>
        <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" 
           class="block text-center py-3.5 px-6 rounded-xl font-semibold hover-lift" 
           style="background: #F0F0F0; color: #1A1A1A;">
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
    html: `<div class="relative p-14 rounded-3xl gradient-dark overflow-hidden">
  <div class="absolute inset-0 noise-overlay opacity-50"></div>
  <div class="absolute top-1/4 left-1/4 w-80 h-80 blob blob-animate gradient-primary opacity-15"></div>
  <div class="absolute bottom-1/4 right-1/4 w-64 h-64 blob blob-animate gradient-secondary opacity-10" style="animation-delay: -3s;"></div>
  
  <div class="relative z-10">
    <div class="text-center mb-14">
      <div class="inline-flex px-5 py-2 mb-5 rounded-full glass-primary animate-slide-up">
        <span class="text-xs font-bold uppercase tracking-wider" style="color: #FF8B36;">{{SUBTITLE}}</span>
      </div>
      <h2 class="text-3xl font-extrabold animate-slide-up" style="color: #FFFFFF; animation-delay: 0.1s;">{{TITLE}}</h2>
    </div>
    
    <div class="grid grid-cols-4 gap-6">
      
      <div class="glass-dark rounded-2xl p-8 text-center hover-lift animate-pulse-glow animate-slide-up relative overflow-hidden" style="animation-delay: 0.2s;">
        <div class="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-px" style="background: linear-gradient(90deg, transparent, #FF8B36, transparent);"></div>
        <div class="text-5xl font-extrabold mb-3 text-glow" style="color: #FF8B36;">{{STAT_1_VALUE}}</div>
        <div class="text-base font-semibold mb-2" style="color: #FFFFFF;">{{STAT_1_LABEL}}</div>
        <div class="text-xs leading-relaxed" style="color: rgba(255, 255, 255, 0.55);">{{STAT_1_DESC}}</div>
      </div>
      
      <div class="glass-dark rounded-2xl p-8 text-center hover-lift animate-slide-up relative overflow-hidden" style="animation-delay: 0.3s;">
        <div class="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-px" style="background: linear-gradient(90deg, transparent, #2D8CFF, transparent);"></div>
        <div class="text-5xl font-extrabold mb-3" style="color: #2D8CFF; text-shadow: 0 0 40px rgba(45, 140, 255, 0.5);">{{STAT_2_VALUE}}</div>
        <div class="text-base font-semibold mb-2" style="color: #FFFFFF;">{{STAT_2_LABEL}}</div>
        <div class="text-xs leading-relaxed" style="color: rgba(255, 255, 255, 0.55);">{{STAT_2_DESC}}</div>
      </div>
      
      <div class="glass-dark rounded-2xl p-8 text-center hover-lift animate-pulse-glow animate-slide-up relative overflow-hidden" style="animation-delay: 0.4s;">
        <div class="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-px" style="background: linear-gradient(90deg, transparent, #FF8B36, transparent);"></div>
        <div class="text-5xl font-extrabold mb-3 text-glow" style="color: #FF8B36;">{{STAT_3_VALUE}}</div>
        <div class="text-base font-semibold mb-2" style="color: #FFFFFF;">{{STAT_3_LABEL}}</div>
        <div class="text-xs leading-relaxed" style="color: rgba(255, 255, 255, 0.55);">{{STAT_3_DESC}}</div>
      </div>
      
      <div class="glass-dark rounded-2xl p-8 text-center hover-lift animate-slide-up relative overflow-hidden" style="animation-delay: 0.5s;">
        <div class="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-px" style="background: linear-gradient(90deg, transparent, #2D8CFF, transparent);"></div>
        <div class="text-5xl font-extrabold mb-3" style="color: #2D8CFF; text-shadow: 0 0 40px rgba(45, 140, 255, 0.5);">{{STAT_4_VALUE}}</div>
        <div class="text-base font-semibold mb-2" style="color: #FFFFFF;">{{STAT_4_LABEL}}</div>
        <div class="text-xs leading-relaxed" style="color: rgba(255, 255, 255, 0.55);">{{STAT_4_DESC}}</div>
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
    html: `<div class="relative p-10 rounded-3xl glass overflow-hidden">
  <div class="absolute inset-0 gradient-mesh opacity-20"></div>
  <div class="absolute top-0 left-0 right-0 h-72" style="background: linear-gradient(180deg, rgba(255, 139, 54, 0.05) 0%, transparent 100%);"></div>
  
  <div class="relative z-10">
    <div class="text-center mb-10">
      <h2 class="text-3xl font-extrabold animate-slide-up" style="color: #1A1A1A;">{{TITLE}}</h2>
    </div>
    
    <div class="grid grid-cols-3 gap-6">
      
      <div class="glass rounded-2xl overflow-hidden shadow-luxury hover-lift hover-glow animate-slide-up group" style="animation-delay: 0.1s;">
        <div class="relative overflow-hidden">
          <img src="{{IMAGE_1}}" alt="{{IMAGE_1_TITLE}}" class="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105" />
          <div class="absolute inset-0" style="background: linear-gradient(180deg, transparent 50%, rgba(0, 0, 0, 0.5) 100%);"></div>
        </div>
        <div class="p-6">
          <h4 class="text-base font-bold mb-2" style="color: #1A1A1A;">{{IMAGE_1_TITLE}}</h4>
          <p class="text-sm leading-relaxed" style="color: #666666;">{{IMAGE_1_DESC}}</p>
        </div>
      </div>
      
      <div class="glass rounded-2xl overflow-hidden shadow-luxury hover-lift hover-glow animate-slide-up group" style="animation-delay: 0.2s;">
        <div class="relative overflow-hidden">
          <img src="{{IMAGE_2}}" alt="{{IMAGE_2_TITLE}}" class="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105" />
          <div class="absolute inset-0" style="background: linear-gradient(180deg, transparent 50%, rgba(0, 0, 0, 0.5) 100%);"></div>
        </div>
        <div class="p-6">
          <h4 class="text-base font-bold mb-2" style="color: #1A1A1A;">{{IMAGE_2_TITLE}}</h4>
          <p class="text-sm leading-relaxed" style="color: #666666;">{{IMAGE_2_DESC}}</p>
        </div>
      </div>
      
      <div class="glass rounded-2xl overflow-hidden shadow-luxury hover-lift hover-glow animate-slide-up group" style="animation-delay: 0.3s;">
        <div class="relative overflow-hidden">
          <img src="{{IMAGE_3}}" alt="{{IMAGE_3_TITLE}}" class="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105" />
          <div class="absolute inset-0" style="background: linear-gradient(180deg, transparent 50%, rgba(0, 0, 0, 0.5) 100%);"></div>
        </div>
        <div class="p-6">
          <h4 class="text-base font-bold mb-2" style="color: #1A1A1A;">{{IMAGE_3_TITLE}}</h4>
          <p class="text-sm leading-relaxed" style="color: #666666;">{{IMAGE_3_DESC}}</p>
        </div>
      </div>
    </div>
  </div>
</div>`
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TEMPLATE 8: FAQ LIST - Частые вопросы
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "faq-list",
    name: "Список FAQ",
    description: "Элегантный список часто задаваемых вопросов",
    useCase: "Ответы на вопросы, FAQ, объяснения",
    placeholders: ["{{TITLE}}", "{{Q1}}", "{{A1}}", "{{Q2}}", "{{A2}}", "{{Q3}}", "{{A3}}", "{{Q4}}", "{{A4}}", "{{Q5}}", "{{A5}}"],
    html: `<div class="relative p-10 rounded-3xl overflow-hidden" style="background: linear-gradient(135deg, #FAFAFA 0%, #F5F5F5 100%);">
  <div class="absolute top-0 right-0 w-48 h-48 gradient-radial-glow opacity-30"></div>
  <div class="absolute bottom-0 left-0 w-32 h-32" style="background: radial-gradient(circle, rgba(45, 140, 255, 0.1) 0%, transparent 60%);"></div>
  
  <div class="relative z-10 max-w-3xl mx-auto">
    <div class="text-center mb-10">
      <h2 class="text-3xl font-extrabold animate-slide-up" style="color: #1A1A1A;">{{TITLE}}</h2>
    </div>
    
    <div class="space-y-4">
      
      <div class="glass rounded-2xl p-6 hover-lift hover-glow animate-slide-up" style="animation-delay: 0.1s;">
        <div class="flex items-start gap-4">
          <div class="w-8 h-8 flex-shrink-0 rounded-lg gradient-primary flex items-center justify-center glow-primary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          </div>
          <div class="flex-1">
            <h4 class="text-base font-bold mb-2" style="color: #1A1A1A;">{{Q1}}</h4>
            <p class="text-sm leading-relaxed" style="color: #666666;">{{A1}}</p>
          </div>
        </div>
      </div>
      
      <div class="glass rounded-2xl p-6 hover-lift hover-glow animate-slide-up" style="animation-delay: 0.15s;">
        <div class="flex items-start gap-4">
          <div class="w-8 h-8 flex-shrink-0 rounded-lg gradient-secondary flex items-center justify-center" style="box-shadow: 0 0 20px rgba(45, 140, 255, 0.3);">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          </div>
          <div class="flex-1">
            <h4 class="text-base font-bold mb-2" style="color: #1A1A1A;">{{Q2}}</h4>
            <p class="text-sm leading-relaxed" style="color: #666666;">{{A2}}</p>
          </div>
        </div>
      </div>
      
      <div class="glass rounded-2xl p-6 hover-lift hover-glow animate-slide-up" style="animation-delay: 0.2s;">
        <div class="flex items-start gap-4">
          <div class="w-8 h-8 flex-shrink-0 rounded-lg gradient-primary flex items-center justify-center glow-primary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          </div>
          <div class="flex-1">
            <h4 class="text-base font-bold mb-2" style="color: #1A1A1A;">{{Q3}}</h4>
            <p class="text-sm leading-relaxed" style="color: #666666;">{{A3}}</p>
          </div>
        </div>
      </div>
      
      <div class="glass rounded-2xl p-6 hover-lift hover-glow animate-slide-up" style="animation-delay: 0.25s;">
        <div class="flex items-start gap-4">
          <div class="w-8 h-8 flex-shrink-0 rounded-lg gradient-secondary flex items-center justify-center" style="box-shadow: 0 0 20px rgba(45, 140, 255, 0.3);">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          </div>
          <div class="flex-1">
            <h4 class="text-base font-bold mb-2" style="color: #1A1A1A;">{{Q4}}</h4>
            <p class="text-sm leading-relaxed" style="color: #666666;">{{A4}}</p>
          </div>
        </div>
      </div>
      
      <div class="glass rounded-2xl p-6 hover-lift hover-glow animate-slide-up" style="animation-delay: 0.3s;">
        <div class="flex items-start gap-4">
          <div class="w-8 h-8 flex-shrink-0 rounded-lg gradient-primary flex items-center justify-center glow-primary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          </div>
          <div class="flex-1">
            <h4 class="text-base font-bold mb-2" style="color: #1A1A1A;">{{Q5}}</h4>
            <p class="text-sm leading-relaxed" style="color: #666666;">{{A5}}</p>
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
    html: `<div class="relative p-14 rounded-3xl gradient-dark overflow-hidden">
  <div class="absolute inset-0 gradient-mesh opacity-70"></div>
  <div class="absolute inset-0 grid-pattern opacity-10"></div>
  <div class="absolute top-10 right-24 w-20 h-20 blob blob-animate gradient-primary opacity-30"></div>
  <div class="absolute bottom-10 left-16 w-16 h-16 blob blob-animate gradient-secondary opacity-20" style="animation-delay: -2s;"></div>
  
  <div class="relative z-10 text-center max-w-2xl mx-auto">
    <h2 class="text-4xl font-extrabold mb-5 leading-tight animate-slide-up" style="color: #FFFFFF;">{{TITLE}}</h2>
    <p class="text-lg mb-10 leading-relaxed animate-slide-up" style="color: rgba(255, 255, 255, 0.75); animation-delay: 0.1s;">{{DESCRIPTION}}</p>
    
    <div class="flex flex-col items-center gap-4">
      <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" 
         class="inline-flex items-center gap-3 px-10 py-5 rounded-xl font-bold gradient-primary glow-primary hover-lift animate-slide-up" 
         style="color: #FFFFFF; animation-delay: 0.2s;">
        {{CTA_TEXT}}
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </a>
      <span class="text-sm animate-slide-up" style="color: rgba(255, 255, 255, 0.5); animation-delay: 0.3s;">{{SECONDARY_TEXT}}</span>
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
    html: `<div class="relative p-10 rounded-3xl glass overflow-hidden">
  <div class="absolute inset-0 gradient-mesh opacity-20"></div>
  <div class="absolute top-0 right-0 w-1/2 h-full" style="background: linear-gradient(135deg, rgba(255, 139, 54, 0.04) 0%, rgba(45, 140, 255, 0.04) 100%);"></div>
  
  <div class="relative z-10 grid grid-cols-2 gap-14 items-center">
    
    <div class="animate-slide-up">
      <div class="inline-flex px-4 py-1.5 mb-5 rounded-full glass-primary">
        <span class="text-xs font-bold uppercase tracking-wider" style="color: #FF8B36;">{{BADGE}}</span>
      </div>
      
      <h2 class="text-3xl font-extrabold mb-5 leading-tight" style="color: #1A1A1A;">{{TITLE}}</h2>
      
      <p class="text-base mb-8 leading-relaxed" style="color: #666666;">{{DESCRIPTION}}</p>
      
      <div class="grid grid-cols-2 gap-4">
        <div class="flex items-center gap-3 p-3 rounded-xl hover-elevate" style="background: rgba(255, 139, 54, 0.05);">
          <div class="w-6 h-6 rounded-md gradient-primary flex items-center justify-center flex-shrink-0">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <span class="text-sm font-medium" style="color: #1A1A1A;">{{FEATURE_1}}</span>
        </div>
        
        <div class="flex items-center gap-3 p-3 rounded-xl hover-elevate" style="background: rgba(45, 140, 255, 0.05);">
          <div class="w-6 h-6 rounded-md gradient-secondary flex items-center justify-center flex-shrink-0">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <span class="text-sm font-medium" style="color: #1A1A1A;">{{FEATURE_2}}</span>
        </div>
        
        <div class="flex items-center gap-3 p-3 rounded-xl hover-elevate" style="background: rgba(255, 139, 54, 0.05);">
          <div class="w-6 h-6 rounded-md gradient-primary flex items-center justify-center flex-shrink-0">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <span class="text-sm font-medium" style="color: #1A1A1A;">{{FEATURE_3}}</span>
        </div>
        
        <div class="flex items-center gap-3 p-3 rounded-xl hover-elevate" style="background: rgba(45, 140, 255, 0.05);">
          <div class="w-6 h-6 rounded-md gradient-secondary flex items-center justify-center flex-shrink-0">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <span class="text-sm font-medium" style="color: #1A1A1A;">{{FEATURE_4}}</span>
        </div>
      </div>
      
      <div class="mt-8">
        <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer" 
           class="inline-flex items-center gap-2 font-semibold transition-all" style="color: #FF8B36;">
          Узнать подробнее
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </a>
      </div>
    </div>
    
    <div class="relative animate-slide-up" style="animation-delay: 0.2s;">
      <div class="absolute -inset-5 rounded-3xl gradient-radial-glow opacity-50"></div>
      <img src="{{IMAGE}}" alt="Feature" class="relative w-full rounded-2xl shadow-floating" style="border: 1px solid rgba(0, 0, 0, 0.08);" />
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
