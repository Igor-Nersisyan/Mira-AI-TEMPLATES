import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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
import { Button } from "@/components/ui/button";

const metrics = [
  {
    icon: Clock,
    value: "24/7",
    label: "Работает без перерывов",
    color: "#FF8B36",
  },
  {
    icon: FileSearch,
    value: "10 000",
    label: "Резюме в день",
    color: "#2D8CFF",
  },
  {
    icon: TrendingDown,
    value: "в 5 раз",
    label: "Дешевле рекрутера",
    color: "#FF8B36",
  },
  {
    icon: Phone,
    value: "100+",
    label: "Звонков в час",
    color: "#2D8CFF",
  },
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
        <div className="flex items-center justify-center gap-3 flex-wrap">
          <Badge 
            variant="outline" 
            className="px-4 py-1.5 border-primary/30 bg-primary/5 text-foreground"
          >
            Первый в России
          </Badge>
        </div>
        
        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.1]">
            AI-рекрутер, который
            <br />
            <span style={{ color: '#FF8B36' }}>автоматизирует найм</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Mira ищет, звонит и проводит собеседования 24/7. 
            Автоматизируйте рутину найма и сфокусируйтесь на развитии бизнеса.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <Button 
            size="lg" 
            className="text-base px-8 shadow-lg"
            style={{
              background: 'linear-gradient(135deg, #FF8B36 0%, #FF6B10 100%)',
            }}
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
            className="text-base px-8"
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
            <div key={badge.text} className="flex items-center gap-2 text-sm text-muted-foreground">
              <badge.icon className="w-4 h-4" style={{ color: '#2D8CFF' }} />
              <span>{badge.text}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {metrics.map((metric) => (
          <Card
            key={metric.label}
            className="p-6 text-center hover-elevate border-border/50"
            data-testid={`card-metric-${metric.label.replace(/\s+/g, "-").toLowerCase()}`}
          >
            <div 
              className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4"
              style={{ backgroundColor: `${metric.color}15` }}
            >
              <metric.icon className="w-6 h-6" style={{ color: metric.color }} />
            </div>
            <div className="text-3xl lg:text-4xl text-foreground mb-1 font-bold tracking-tight">
              {metric.value}
            </div>
            <div className="text-sm text-muted-foreground">
              {metric.label}
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-8 lg:p-10 border-border/50">
        <div className="flex flex-col lg:flex-row lg:items-start gap-8 lg:gap-12">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-6">
              <div 
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #FF8B36 0%, #FF6B10 100%)' }}
              >
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl lg:text-3xl font-bold text-foreground tracking-tight">
                  Что умеет Mira?
                </h2>
                <p className="text-sm text-muted-foreground">Полный цикл подбора персонала</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-3 p-3 rounded-lg bg-muted/30"
                >
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: '#22c55e' }} />
                  <span className="text-sm text-foreground">{feature}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="lg:w-[280px] flex-shrink-0">
            <div 
              className="p-6 rounded-2xl text-center"
              style={{
                background: 'linear-gradient(135deg, rgba(45, 140, 255, 0.1) 0%, rgba(45, 140, 255, 0.05) 100%)',
                border: '1px solid rgba(45, 140, 255, 0.2)',
              }}
            >
              <div 
                className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4"
                style={{ background: 'linear-gradient(135deg, #2D8CFF 0%, #1a6fd4 100%)' }}
              >
                <Users className="w-7 h-7 text-white" />
              </div>
              <div className="text-3xl font-bold text-foreground mb-1">500+</div>
              <div className="text-sm text-muted-foreground mb-4">
                компаний уже используют Mira
              </div>
              <div className="flex items-center justify-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4" style={{ color: '#FF8B36' }} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
                <span className="text-sm text-muted-foreground ml-2">4.9/5</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      <div className="text-center">
        <p className="text-sm text-muted-foreground">
          Начните диалог слева, чтобы узнать больше о возможностях AIR Mira
        </p>
      </div>
    </div>
  );
}
