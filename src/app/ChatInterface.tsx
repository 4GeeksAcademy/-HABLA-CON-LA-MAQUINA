'use client';

import { useState, useEffect } from 'react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

interface Metrics {
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
  model: string;
  responseTime: number;
}

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [metrics, setMetrics] = useState<Metrics>({
    promptTokens: 0,
    completionTokens: 0,
    totalTokens: 0,
    model: 'qwen/qwen3.8-27b',
    responseTime: 0,
  });

  // Cargar historial y métricas de localStorage al montar
  useEffect(() => {
    const savedMessages = localStorage.getItem('chat_messages');
    const savedMetrics = localStorage.getItem('chat_metrics');

    if (savedMessages) {
      try {
        setMessages(JSON.parse(savedMessages));
      } catch (e) {
        console.error('Error loading messages:', e);
      }
    }

    if (savedMetrics) {
      try {
        setMetrics(JSON.parse(savedMetrics));
      } catch (e) {
        console.error('Error loading metrics:', e);
      }
    }
  }, []);

  // Guardar mensajes en localStorage cada vez que cambian
  useEffect(() => {
    localStorage.setItem('chat_messages', JSON.stringify(messages));
  }, [messages]);

  // Guardar métricas en localStorage cada vez que cambian
  useEffect(() => {
    localStorage.setItem('chat_metrics', JSON.stringify(metrics));
  }, [metrics]);

  /**
   * Envía un mensaje a Groq y obtiene la respuesta
   */
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validar que el input no esté vacío
    if (!inputValue.trim()) return;

    // Crear mensaje del usuario
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: Date.now(),
    };

    // Agregar mensaje del usuario al estado
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInputValue('');
    setIsLoading(true);

    const startTime = Date.now();

    try {
      // Preparar el payload: enviar historial completo
      const payload = {
        messages: updatedMessages.map((msg) => ({
          role: msg.role,
          content: msg.content,
        })),
      };

      // Realizar petición a nuestra ruta API (que maneja la autenticación)
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const endTime = Date.now();
      const responseTime = endTime - startTime;

      // Validar respuesta HTTP
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `HTTP ${response.status}`);
      }

      // Parsear respuesta JSON
      const data = await response.json();
      const assistantContent = data.choices[0].message.content;

      // Actualizar métricas con valores reales de Groq
      setMetrics((prev) => ({
        ...prev,
        promptTokens: prev.promptTokens + data.usage.prompt_tokens,
        completionTokens: prev.completionTokens + data.usage.completion_tokens,
        totalTokens: prev.totalTokens + data.usage.prompt_tokens + data.usage.completion_tokens,
        responseTime: responseTime,
      }));

      // Crear mensaje del asistente
      const assistantMessage: Message = {
        id: Date.now().toString(),
        role: 'assistant',
        content: assistantContent,
        timestamp: Date.now(),
      };

      // Agregar respuesta al estado
      setMessages([...updatedMessages, assistantMessage]);
    } catch (error) {
      // Mostrar error al usuario
      const errorContent =
        error instanceof Error ? error.message : 'Error desconocido';

      const errorMessage: Message = {
        id: Date.now().toString(),
        role: 'assistant',
        content: `❌ Error: ${errorContent}`,
        timestamp: Date.now(),
      };

      setMessages([...updatedMessages, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Borra la conversación y reinicia las métricas
   */
  const handleClearConversation = () => {
    if (confirm('¿Estás seguro de que deseas borrar la conversación?')) {
      setMessages([]);
      setMetrics({
        promptTokens: 0,
        completionTokens: 0,
        totalTokens: 0,
        model: 'qwen/qwen3.8-27b',
        responseTime: 0,
      });
      localStorage.removeItem('chat_messages');
      localStorage.removeItem('chat_metrics');
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              Habla con la Máquina
            </h1>
            <p className="text-sm text-gray-600">Powered by Groq API</p>
          </div>
          <button
            onClick={handleClearConversation}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm"
          >
            Borrar conversación
          </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Chat History */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.length === 0 ? (
              <div className="flex items-center justify-center h-full">
                <div className="text-center text-gray-500">
                  <p className="text-lg">No hay mensajes aún</p>
                  <p className="text-sm">Comienza una conversación</p>
                </div>
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                      msg.role === 'user'
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-200 text-gray-900'
                    }`}
                  >
                    <p className="text-sm">{msg.content}</p>
                    <p
                      className={`text-xs mt-1 ${
                        msg.role === 'user' ? 'text-blue-100' : 'text-gray-600'
                      }`}
                    >
                      {new Date(msg.timestamp).toLocaleTimeString('es-ES', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                </div>
              ))
            )}

            {/* Indicador de carga */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-200 text-gray-900 px-4 py-3 rounded-lg">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-gray-600 rounded-full animate-bounce"></div>
                    <div
                      className="w-2 h-2 bg-gray-600 rounded-full animate-bounce"
                      style={{ animationDelay: '0.1s' }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-gray-600 rounded-full animate-bounce"
                      style={{ animationDelay: '0.2s' }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-600 mt-2">Pensando...</p>
                </div>
              </div>
            )}
          </div>

          {/* Input Form */}
          <div className="bg-white border-t border-gray-200 p-4">
            <form onSubmit={handleSendMessage} className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Escribe tu mensaje..."
                disabled={isLoading}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
              />
              <button
                type="submit"
                disabled={isLoading || !inputValue.trim()}
                className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
              >
                Enviar
              </button>
            </form>
          </div>
        </div>

        {/* Metrics Panel */}
        <div className="w-64 bg-white border-l border-gray-200 p-4 overflow-y-auto">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Métricas</h2>

          <div className="space-y-4">
            {/* Total Tokens */}
            <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-4 rounded-lg border border-purple-200">
              <p className="text-xs text-gray-600 font-semibold uppercase">
                Total de Tokens
              </p>
              <p className="text-3xl font-bold text-purple-600 mt-2">
                {metrics.totalTokens}
              </p>
            </div>

            {/* Prompt Tokens */}
            <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg border border-blue-200">
              <p className="text-xs text-gray-600 font-semibold uppercase">
                Tokens Input
              </p>
              <p className="text-2xl font-bold text-blue-600 mt-2">
                {metrics.promptTokens}
              </p>
            </div>

            {/* Completion Tokens */}
            <div className="bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-lg border border-green-200">
              <p className="text-xs text-gray-600 font-semibold uppercase">
                Tokens Output
              </p>
              <p className="text-2xl font-bold text-green-600 mt-2">
                {metrics.completionTokens}
              </p>
            </div>

            {/* Response Time */}
            <div className="bg-gradient-to-r from-orange-50 to-orange-100 p-4 rounded-lg border border-orange-200">
              <p className="text-xs text-gray-600 font-semibold uppercase">
                Tiempo Respuesta
              </p>
              <p className="text-2xl font-bold text-orange-600 mt-2">
                {metrics.responseTime}ms
              </p>
            </div>

            {/* Model */}
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-4 rounded-lg border border-gray-200">
              <p className="text-xs text-gray-600 font-semibold uppercase">
                Modelo
              </p>
              <p className="text-sm font-mono text-gray-700 mt-2">
                {metrics.model}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
