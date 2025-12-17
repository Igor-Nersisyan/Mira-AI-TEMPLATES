import { Button } from "@/components/ui/button";
import { 
  Clock, 
  FileSearch, 
  TrendingDown, 
  Phone, 
  Users, 
  Zap,
  CheckCircle2,
  ArrowRight,
  Shield,
  Award
} from "lucide-react";

const metrics = [
  { icon: Clock, value: "24/7", label: "Работает без перерывов" },
  { icon: FileSearch, value: "10 000", label: "Резюме в день" },
  { icon: TrendingDown, value: "в 5 раз", label: "Дешевле рекрутера" },
  { icon: Phone, value: "100+", label: "Звонков в час" },
];

const features = [
  "Автоматический поиск кандидатов",
  "Исходящие звонки соискателям",
  "Проведение собеседований по телефону",
  "Оценка soft skills и hard skills",
  "Интеграция с вашей ATS",
  "Детальные отчёты и аналитика",
];

const trustBadges = [
  { icon: Shield, text: "Безопасно" },
  { icon: Award, text: "500+ компаний" },
  { icon: Users, text: "1M+ кандидатов" },
];

export function HeroBlock() {
  return (
    <div className="max-w-6xl mx-auto space-y-16">
      <div className="text-center space-y-8">
        <div className="inline-flex px-4 py-1.5 rounded-full text-sm font-medium bg-[#FF8B36]/10 border border-[#FF8B36]/20 text-[#FF8B36]">
          Первый в России
        </div>
        
        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-[#f5f7fa]">
            AI-рекрутер, который
            <br />
            <span className="text-[#FF8B36]">автоматизирует найм</span>
          </h1>
          
          <p className="text-lg md:text-xl max-w-2xl mx-auto leading-relaxed text-[#98a0b3]">
            Mira ищет, звонит и проводит собеседования 24/7. 
            Автоматизируйте рутину найма и сфокусируйтесь на развитии бизнеса.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <Button 
            size="lg" 
            className="text-base px-8 bg-gradient-to-r from-[#FF8B36] to-[#FF6B10] hover:from-[#FF9B4D] hover:to-[#FF7B20] shadow-[0_4px_14px_rgba(255,139,54,0.35)]"
            asChild 
            data-testid="button-hero-cta"
          >
            <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer">
              Попробовать бесплатно
              <ArrowRight className="w-4 h-4 ml-2" />
            </a>
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="text-base px-8 bg-white/5 border-white/10 text-[#f5f7fa] hover:bg-white/10 hover:border-white/15"
            asChild 
            data-testid="button-hero-demo"
          >
            <a href="https://ai-recruiter.ru/" target="_blank" rel="noopener noreferrer">
              Запросить демо
            </a>
          </Button>
        </div>
        
        <div className="flex items-center justify-center gap-6 flex-wrap pt-4">
          {trustBadges.map((badge) => (
            <div key={badge.text} className="flex items-center gap-2 text-sm text-[#636b7d]">
              <badge.icon className="w-4 h-4 text-[#2D8CFF]" />
              <span>{badge.text}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {metrics.map((metric, index) => (
          <div
            key={metric.label}
            className="p-6 rounded-xl text-center bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.04] hover:border-white/10 transition-all"
            data-testid={`card-metric-${metric.label.replace(/\s+/g, "-").toLowerCase()}`}
          >
            <div 
              className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 ${
                index % 2 === 0 ? 'bg-[#FF8B36]/10' : 'bg-[#2D8CFF]/10'
              }`}
            >
              <metric.icon className={`w-6 h-6 ${index % 2 === 0 ? 'text-[#FF8B36]' : 'text-[#2D8CFF]'}`} />
            </div>
            <div className="text-3xl lg:text-4xl mb-1 font-bold tracking-tight text-[#f5f7fa]">
              {metric.value}
            </div>
            <div className="text-sm text-[#636b7d]">{metric.label}</div>
          </div>
        ))}
      </div>

      <div className="p-8 lg:p-10 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
        <div className="flex flex-col lg:flex-row lg:items-start gap-8 lg:gap-12">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-[#FF8B36] to-[#FF6B10] shadow-[0_4px_14px_rgba(255,139,54,0.25)]">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl lg:text-3xl font-bold tracking-tight text-[#f5f7fa]">
                  Что умеет Mira?
                </h2>
                <p className="text-sm text-[#636b7d]">Полный цикл подбора персонала</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature) => (
                <div key={feature} className="flex items-start gap-3 p-3 rounded-lg bg-white/[0.02]">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5 text-green-500" />
                  <span className="text-sm text-[#98a0b3]">{feature}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="lg:w-[280px] flex-shrink-0">
            <div className="p-6 rounded-2xl text-center bg-[#2D8CFF]/[0.08] border border-[#2D8CFF]/15">
              <div className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4 bg-gradient-to-br from-[#2D8CFF] to-[#1a6fd4] shadow-[0_4px_14px_rgba(45,140,255,0.25)]">
                <Users className="w-7 h-7 text-white" />
              </div>
              <div className="text-3xl font-bold mb-1 text-[#f5f7fa]">500+</div>
              <div className="text-sm mb-4 text-[#98a0b3]">компаний уже используют Mira</div>
              <div className="flex items-center justify-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-[#FF8B36]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
                <span className="text-sm ml-2 text-[#636b7d]">4.9/5</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center">
        <p className="text-sm text-[#636b7d]">
          Начните диалог слева, чтобы узнать больше о возможностях AIR Mira
        </p>
      </div>
    </div>
  );
}
