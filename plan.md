# Plan de Trabajo: Habla con la Máquina

## 🎯 Objetivo General
Construir una interfaz de chat funcional con API real de Groq que:
- Envía/recibe mensajes en tiempo real
- Mide y acumula tokens de consumo
- Persiste datos en localStorage
- Implementa seguridad (API Key en el backend)

---

## 📅 Fases de Desarrollo

### **Fase 1: Configuración Base** (Commits: 1-2)
**Objetivo:** Proyecto Next.js funcional, variables de entorno, estructura inicial

✅ **Completado en este turn:**
- [x] Inicializar Next.js con TypeScript y Tailwind
- [x] Crear estructura de carpetas (src/app)
- [x] Configurar TypeScript, tailwind, ESLint
- [x] Instalar dependencias

**Próximos pasos:**
- [ ] Crear archivo `.env.example`
- [ ] Crear archivo `.env.local` (tu intervención)
- [ ] Verificar que npm run dev funciona

---

### **Fase 2: Interfaz de Chat Base** (Commits: 3-4)
**Objetivo:** UI funcional con estado local

**Tareas:**
- [ ] Importar/crear layout desde v0.dev
- [ ] Campo de texto + botón enviar
- [ ] Mostrar historial de mensajes
- [ ] Diferenciación visual usuario/IA
- [ ] useState para mensajes y estado

**Commits esperados:**
- `Implementar interfaz de chat con estado local`

---

### **Fase 3: Integración con Groq** (Commits: 5-7)
**Objetivo:** Comunicación real con API de Groq

**Tareas:**
- [ ] Crear ruta API: `app/api/chat/route.ts`
- [ ] Implementar fetch async/await con Bearer Token
- [ ] Enviar historial completo en cada petición
- [ ] Capturar y mostrar errores
- [ ] Indicador "Pensando..." durante carga

**Validaciones:**
- Que Groq reciba Authorization Bearer
- Que se envíe Content-Type application/json
- Que se envíe el historial completo

**Commits esperados:**
- `Crear ruta API de chat con seguridad`
- `Implementar comunicación async con Groq`

---

### **Fase 4: Panel de Tokens y Métricas** (Commits: 8-9)
**Objetivo:** Seguimiento del consumo de tokens

**Tareas:**
- [ ] Leer objeto `usage` de respuesta de Groq
- [ ] Acumular tokens_prompt
- [ ] Acumular tokens_completion
- [ ] Mostrar total de tokens
- [ ] Mostrar modelo utilizado
- [ ] Implementar métrica adicional (ej: tiempo de respuesta)

**Validaciones:**
- Que los números sean reales (sin simulación)
- Que se acumulen correctamente entre mensajes

**Commits esperados:**
- `Implementar panel de métricas de tokens`

---

### **Fase 5: Persistencia** (Commits: 10-11)
**Objetivo:** Guardar y recuperar datos localmente

**Tareas:**
- [ ] useEffect para cargar historial desde localStorage
- [ ] Guardar mensajes después de cada petición
- [ ] Guardar métricas acumuladas
- [ ] Botón "Borrar conversación"
- [ ] Limpiar localStorage al borrar

**Validaciones:**
- Recarga de página: datos persisten
- Borrado: todo desaparece (excepto estructura)

**Commits esperados:**
- `Implementar persistencia con localStorage`

---

### **Fase 6: Pruebas y Documentación** (Commits: 12-13)
**Objetivo:** Validar todas las 28 tareas, documentar el proyecto

**Tareas:**
- [ ] Pruebas manuales (escritorio + móvil)
- [ ] Validar cada una de las 28 tareas
- [ ] Documentación README.md en español
- [ ] Actualizar progress.md con evidencias
- [ ] Revisión de seguridad (sin secrets en Git)

**Validaciones:**
- Verificar que `.env.local` no está en Git
- Que `node_modules` está en `.gitignore`
- Que no hay API Key en el código

**Commits esperados:**
- `Documentación y pruebas finales`

---

### **Fase 7: Pull Request y Merge**
**Objetivo:** Integrar cambios a main

**Acciones:**
1. Crear PR desde `feature/groq-chat` a `main`
2. Revisar todos los cambios
3. Autorizar merge (tu intervención)
4. Verificar que repositorio está limpio

---

## 🛠️ Tecnologías y Conceptos

| Concepto | Uso | Estado |
|----------|-----|--------|
| **React** | Componentes interactivos | 📚 Aprendiendo |
| **useState** | Estado local de mensajes | 📚 Aprendiendo |
| **useEffect** | Cargar/guardar localStorage | 📚 Aprendiendo |
| **TypeScript** | Type-safety | 📚 Aprendiendo |
| **fetch** | Comunicación HTTP | 📚 Aprendiendo |
| **async/await** | Operaciones asíncronas | 📚 Aprendiendo |
| **Bearer Token** | Autenticación API | 📚 Aprendiendo |
| **localStorage** | Persistencia de datos | 📚 Aprendiendo |
| **Variables entorno** | Seguridad de secrets | 📚 Aprendiendo |
| **Tailwind CSS** | Estilos responsive | 📚 Aprendiendo |
| **Git/GitHub** | Control de versiones | 📚 Aprendiendo |

---

## ⚠️ Restricciones de Seguridad

✅ **SÍ:**
- Usar `.env.local` para API Key
- Crear ruta API (`app/api/chat/route.ts`) para ocultar la clave
- Usar Bearer Token en las cabeceras
- Usar fetch nativo sin SDKs

❌ **NO:**
- Usar `NEXT_PUBLIC_` para secrets
- Guardar API Key en localStorage
- Subir `.env.local` a GitHub
- Usar SDK de Groq, OpenAI o Vercel AI

---

## 📊 Checklist de Validación

Antes de cada commit:
- [ ] TypeScript sin errores (`npm run build`)
- [ ] ESLint sin warnings (`npm run lint`)
- [ ] No hay `GROQ_API_KEY` en archivos públicos
- [ ] `.env.local` está en `.gitignore`
- [ ] `node_modules` no está en Git
- [ ] Funcionalidad probada manualmente

---

## 🎓 Aprendizaje del Usuario

Después de cada fase, explicaré:
1. **Qué hemos hecho** (resumen técnico)
2. **Para qué sirve** (caso de uso)
3. **Qué concepto usamos** (React, async, etc)
4. **Cómo verificarlo** (pasos prácticos)

---

## 📞 Intervenciones Necesarias del Usuario

1. **Fase 1:** Proporcionar API Key de Groq
2. **Fase 2:** Importar layout de v0.dev (si es necesario)
3. **Fase 7:** Autorizar merge final a main

---

**Última actualización:** 2026-12-30  
**Próximo paso:** Verificar que `npm run dev` funciona
