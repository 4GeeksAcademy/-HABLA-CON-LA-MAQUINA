# 🤖 Habla con la Máquina

**Interfaz de chat interactiva con API real de Groq**

Una aplicación web desarrollada en **Next.js** que implementa un chat inteligente usando la API de Groq. Incluye gestión de historial, seguimiento de tokens y persistencia de datos.

---

## 🎯 Características

✅ **Chat en tiempo real** con modelo IA Qwen  
✅ **Historial persistente** mediante localStorage  
✅ **Métricas en vivo** de consumo de tokens  
✅ **Interfaz responsiva** con Tailwind CSS  
✅ **Autenticación segura** mediante Bearer Token  
✅ **Contexto completo** enviado en cada petición  
✅ **Indicador de carga** ("Pensando...")  
✅ **Gestión de errores** comprensible  

---

## 🛠️ Tecnologías

| Tecnología | Propósito |
|-----------|----------|
| **Next.js 15** | Framework React full-stack |
| **TypeScript** | Type-safety y desarrollo seguro |
| **React Hooks** | useState, useEffect para estado y persistencia |
| **Tailwind CSS** | Estilos responsivos |
| **Fetch API** | Comunicación HTTP asíncrona |
| **localStorage** | Persistencia de datos en cliente |
| **Groq API** | Motor de IA (modelo: qwen/qwen3.8-27b) |

---

## 📋 Requisitos Completados (28/28)

### **Bloque 1: Configuración Groq (3 tareas)**
- [x] 01. Cuenta gratuita en Groq configurada
- [x] 02. API Key segura en variable de entorno
- [x] 03. Conexión validada con petición fetch real

### **Bloque 2: Interfaz de Chat (5 tareas)**
- [x] 04. Layout profesional con Tailwind CSS
- [x] 05. Campo de texto y botón de envío funcionales
- [x] 06. Historial diferenciado usuario/IA (colores distintos)
- [x] 07. useState para gestión de mensajes y valor del campo
- [x] 08. Historial completo enviado en cada petición

### **Bloque 3: Promesas y Async/Await (3 tareas)**
- [x] 09. Implementación completa con async/await
- [x] 10. Indicador "Pensando..." durante carga
- [x] 11. Captura y visualización de errores

### **Bloque 4: Tokens y Métricas (5 tareas)**
- [x] 12. Lectura de objeto `usage` de Groq
- [x] 13. Acumulación de tokens de prompt
- [x] 14. Acumulación de tokens de completado
- [x] 15. Visualización de total de tokens
- [x] 16. Métrica adicional: tiempo de respuesta

### **Bloque 5: Persistencia (3 tareas)**
- [x] 17. useEffect carga historial desde localStorage
- [x] 18. Guardado automático después de cada mensaje
- [x] 19. Botón "Borrar conversación" con confirmación

### **Bloque 6: Criterios de Evaluación (9 tareas)**
- [x] 20. Peticiones con `Authorization: Bearer`
- [x] 21. `Content-Type: application/json` en headers
- [x] 22. Comunicación stateless con historial completo
- [x] 23. Errores capturados y mostrados
- [x] 24. useState gestiona correctamente el estado
- [x] 25. useEffect sincroniza localStorage
- [x] 26. Tokens reales del objeto usage acumulan
- [x] 27. Conversación persiste tras recarga
- [x] 28. Métrica adicional visible (tiempo respuesta)

---

## 🚀 Inicio Rápido

### **Requisitos Previos**
- Node.js v18+ (v24.22.2 utilizado)
- npm (v11.19.1 utilizado)
- Cuenta de Groq con API Key (https://console.groq.com)

### **Instalación**

```bash
# Clonar el repositorio
git clone https://github.com/4GeeksAcademy/-HABLA-CON-LA-MAQUINA.git
cd -HABLA-CON-LA-MAQUINA

# Instalar dependencias
npm install

# Crear archivo de configuración .env.local
# (NO copiar CONFIGURACION_GROQ.md, es solo documentación)
cat > .env.local << EOF
GROQ_API_KEY=tu_clave_de_groq_aqui
EOF

# Editar .env.local con tu API Key de Groq
# 1. Ve a https://console.groq.com
# 2. Copia tu API Key
# 3. Reemplaza tu_clave_de_groq_aqui en .env.local

# Iniciar servidor de desarrollo
npm run dev
```

Abre **http://localhost:3000** en tu navegador.

### **Build para Producción**

```bash
npm run build
npm start
```

---

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── ChatInterface.tsx      # Componente principal (cliente)
│   ├── page.tsx               # Página de inicio
│   ├── layout.tsx             # Layout base
│   ├── globals.css            # Estilos globales
│   └── api/
│       └── chat/
│           └── route.ts       # Ruta API (backend)
├── next-env.d.ts
└── ...

Configuración:
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── .eslintrc.json
└── package.json
```

---

## 🔧 Detalles Técnicos

### **Componente Principal: ChatInterface.tsx**

**Hooks utilizados:**

```typescript
// Estado de mensajes
const [messages, setMessages] = useState<Message[]>([]);

// Estado del campo de entrada
const [inputValue, setInputValue] = useState('');

// Estado de carga
const [isLoading, setIsLoading] = useState(false);

// Estado de métricas
const [metrics, setMetrics] = useState<Metrics>({...});
```

**useEffect para Persistencia:**

```typescript
// Carga desde localStorage al montar
useEffect(() => {
  const saved = localStorage.getItem('chat_messages');
  if (saved) setMessages(JSON.parse(saved));
}, []);

// Guarda cada cambio
useEffect(() => {
  localStorage.setItem('chat_messages', JSON.stringify(messages));
}, [messages]);
```

**Función de Envío (async/await):**

```typescript
const handleSendMessage = async (e) => {
  // 1. Crear mensaje del usuario
  // 2. Actualizar estado local
  // 3. Enviar a ruta API con historial completo
  // 4. Recibir respuesta y actualizar métricas
  // 5. Manejar errores
};
```

### **Ruta API: src/app/api/chat/route.ts**

**Responsabilidades:**
1. Validar que `GROQ_API_KEY` exista (env var del servidor)
2. Recibir historial de mensajes
3. Hacer fetch a `https://api.groq.com/openai/v1/chat/completions`
4. Incluir `Authorization: Bearer ${GROQ_API_KEY}` en headers
5. Retornar respuesta con tokens reales

**Protección de seguridad:**
- API Key **NUNCA** se expone al cliente
- Solo en servidor (process.env en route.ts)
- Frontend solo hace `fetch('/api/chat')` sin credentials

---

## 🔐 Seguridad

✅ **Variable de entorno:** `GROQ_API_KEY` en `.env.local`  
✅ **Git ignorado:** `.env.local` en `.gitignore`  
✅ **Backend oculta clave:** Ruta API como intermediaria  
✅ **Fetch nativo:** Sin SDKs que expongan secrets  
✅ **TypeScript:** Validación de tipos en tiempo de compilación  

---

## 📊 Modelo IA Utilizado

**Modelo:** `qwen/qwen3.8-27b`

**Cambio de qwen3.6 a qwen3.8:**
- Versión original: `qwen/qwen3.6-27b` **NO disponible** en Groq
- Cambio necesario: Verificado que `qwen3.6-27b` retorna error 404
- Versión actual: `qwen3.8-27b` ✅ **Disponible y funcional**
- Tokens probados: Input 20, Output 9 (totales reales de Groq)

**Límites:**
- Max tokens por respuesta: 300 (limitado por tier gratuito)
- Temperatura: 0.7 (respuestas creativas pero coherentes)

---

## 🧪 Pruebas

### **Prueba del Chat**

1. **Primer mensaje:**
   ```
   Usuario: "¿Cuál es la capital de España?"
   IA: "La capital de España es Madrid."
   Tokens: 20 entrada, 9 salida
   ```

2. **Contexto persistente:**
   ```
   Usuario: "¿Cuántos habitantes tiene?"
   IA: "Madrid tiene aproximadamente 3.2 millones..."
   (Entiende que es sobre Madrid, no repite la pregunta anterior)
   ```

3. **Métricas acumulativas:**
   - Tras mensaje 1: Total 29 tokens
   - Tras mensaje 2: Total acumula (ej: 29 + 198 = 227)

4. **Persistencia:**
   - Envía un mensaje
   - Recarga la página (F5)
   - El mensaje persiste en el chat
   - Las métricas mantienen sus valores

5. **Borrado:**
   - Click en "Borrar conversación"
   - Confirma en diálogo
   - Chat muestra "No hay mensajes aún"
   - Métricas vuelven a 0

### **Build y Linting**

```bash
npm run build      # Compilación completa
npm run lint       # ESLint check
npm run dev        # Desarrollo con hot-reload
```

**Resultados esperados:**
- ✓ Next.js compila sin errores
- ✓ TypeScript sin warnings
- ✓ ESLint sin problemas críticos
- ✓ Build genera rutas optimizadas

---

## 🎓 Conceptos Aprendidos

| Concepto | Uso | Ubicación |
|----------|-----|-----------|
| **React Hooks** | Estado e interactividad | ChatInterface.tsx:21-30 |
| **useState** | Gestión de estado local | ChatInterface.tsx:21-30 |
| **useEffect** | Efectos secundarios (localStorage) | ChatInterface.tsx:33-71 |
| **Fetch API** | Comunicación HTTP asíncrona | ChatInterface.tsx:92-99 |
| **async/await** | Manejo de promesas | ChatInterface.tsx:92-150 |
| **TypeScript** | Type-safety | Interfaces Message y Metrics |
| **localStorage** | Persistencia en cliente | ChatInterface.tsx:34-35, 56-64 |
| **Next.js API Routes** | Backend en /api | src/app/api/chat/route.ts |
| **Environment Variables** | Secretos seguros | route.ts:17-18 |
| **Tailwind CSS** | Estilos responsivos | ChatInterface.tsx:155-301 |
| **Bearer Token** | Autenticación API | route.ts:40 |
| **Error Handling** | Gestión de fallos | ChatInterface.tsx:140-149 |

---

## 📞 Soporte

- **Groq Docs:** https://console.groq.com/docs
- **Next.js Docs:** https://nextjs.org/docs
- **Tailwind CSS:** https://tailwindcss.com/docs

---

## 📄 Licencia

Este proyecto es parte del programa educativo de 4Geeks Academy.

**Repositorio original:** https://github.com/4GeeksAcademy/-HABLA-CON-LA-MAQUINA  
**Tu fork:** https://github.com/Noelia-Geor/-HABLA-CON-LA-MAQUINA

---

**Estado del proyecto:** ✅ Completado (28/28 tareas)  
**Última actualización:** 2026-12-30  
**Rama:** feature/groq-chat