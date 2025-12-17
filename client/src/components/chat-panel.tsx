import { useRef, useEffect } from "react";
import { MessageList } from "@/components/message-list";
import { ChatInput } from "@/components/chat-input";
import { Button } from "@/components/ui/button";
import { RotateCcw, Bot } from "lucide-react";
import type { Message } from "@shared/schema";

interface ChatPanelProps {
  messages: Message[];
  onSendMessage: (message: string) => void;
  onReset: () => void;
  isLoading: boolean;
  isChatTyping: boolean;
  streamingMessage?: string;
}

export function ChatPanel({
  messages,
  onSendMessage,
  onReset,
  isLoading,
  isChatTyping,
  streamingMessage = "",
}: ChatPanelProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isChatTyping, streamingMessage]);

  return (
    <div 
      ref={scrollRef}
      className="relative h-full overflow-y-auto"
    >
      
      <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 py-4 border-b border-border/30 backdrop-blur-2xl bg-card/70">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div 
              className="w-11 h-11 rounded-xl flex items-center justify-center shadow-lg"
              style={{
                background: 'linear-gradient(135deg, #FF8B36 0%, #FF6B10 100%)',
              }}
            >
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div 
              className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-card"
              style={{ background: '#22c55e' }}
            />
          </div>
          <div>
            <h2 className="font-semibold text-foreground text-sm tracking-tight">Mira</h2>
            <p className="text-xs text-muted-foreground">AI-рекрутер AIR</p>
          </div>
        </div>
        
        <div className="flex items-center gap-1">
          {messages.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onReset}
              className="text-muted-foreground"
              data-testid="button-reset-chat"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Сбросить
            </Button>
          )}
        </div>
      </div>

      <div
        className="px-5 py-5 space-y-4 min-h-[calc(100%-140px)]"
        data-testid="chat-messages-container"
      >
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full min-h-[300px] text-center px-4">
            <div 
              className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5 shadow-xl"
              style={{
                background: 'linear-gradient(135deg, #FF8B36 0%, #FF6B10 100%)',
              }}
            >
              <Bot className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-semibold text-foreground mb-2 text-lg">
              Привет! Я Mira
            </h3>
            <p className="text-sm text-muted-foreground max-w-[300px] leading-relaxed">
              Первый AI-рекрутер в России. Расскажите, какие задачи по найму вы хотите решить, и я помогу разобраться.
            </p>
            
            <div className="mt-8 grid gap-2 w-full max-w-[280px]">
              <button
                onClick={() => onSendMessage("Расскажи о возможностях Mira")}
                className="text-left px-4 py-3 rounded-xl border border-border/50 bg-card/50 text-sm text-muted-foreground hover-elevate transition-all"
                data-testid="button-quick-capabilities"
              >
                Какие возможности у Mira?
              </button>
              <button
                onClick={() => onSendMessage("Сколько стоит Mira?")}
                className="text-left px-4 py-3 rounded-xl border border-border/50 bg-card/50 text-sm text-muted-foreground hover-elevate transition-all"
                data-testid="button-quick-pricing"
              >
                Сколько стоит?
              </button>
              <button
                onClick={() => onSendMessage("Как Mira сравнивается с обычным рекрутером?")}
                className="text-left px-4 py-3 rounded-xl border border-border/50 bg-card/50 text-sm text-muted-foreground hover-elevate transition-all"
                data-testid="button-quick-comparison"
              >
                Сравнение с рекрутером
              </button>
            </div>
          </div>
        ) : (
          <MessageList 
            messages={messages} 
            isChatTyping={isChatTyping} 
            streamingMessage={streamingMessage}
          />
        )}
      </div>

      <div className="sticky bottom-0 z-20 border-t border-border/30 backdrop-blur-2xl bg-card/70 p-4">
        <ChatInput
          onSend={onSendMessage}
          disabled={isLoading}
          placeholder="Напишите сообщение..."
        />
      </div>
    </div>
  );
}
