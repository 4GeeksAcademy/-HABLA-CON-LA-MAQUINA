# Progreso: Habla con la Máquina

**Proyecto:** Interfaz de chat con API real de Groq  
**Fecha inicio:** 2026-12-30  
**Estado:** 🚀 En desarrollo  

---

## 📋 Tareas Obligatorias (28/28)

### Bloque 1: Cuenta y Configuración (3 tareas)
- [x] 01. Disponer de una cuenta gratuita en Groq
- [x] 02. Configurar la API Key mediante una variable de entorno segura
- [x] 03. Confirmar que la clave funciona mediante una llamada fetch real a la API de Groq con autenticación Bearer

### Bloque 2: Interfaz de Chat (5 tareas)
- [x] 04. Generar el layout inicial mediante v0.dev e incorporarlo al proyecto Next.js
- [x] 05. Construir un campo de texto y un botón para enviar mensajes
- [x] 06. Mostrar el historial completo diferenciando visualmente los mensajes del usuario y de la IA
- [x] 07. Utilizar useState para gestionar los mensajes y el valor del campo de texto
- [x] 08. Añadir cada mensaje al estado y enviar el historial completo de la conversación a Groq en cada petición

### Bloque 3: Promesas y Flujo Asíncrono (3 tareas)
- [x] 09. Gestionar las llamadas fetch mediante async/await
- [x] 10. Mostrar un indicador de carga o estado "Pensando..." mediante useState
- [x] 11. Capturar respuestas HTTP incorrectas y mostrar mensajes de error comprensibles

### Bloque 4: Panel de Tokens y Métricas (5 tareas)
- [ ] 12. Leer el objeto usage de cada respuesta real de Groq
- [ ] 13. Acumular y mostrar los tokens de prompt
- [ ] 14. Acumular y mostrar los tokens de completado
- [ ] 15. Mostrar el total combinado de tokens consumidos durante la sesión
- [ ] 16. Mostrar al menos una métrica adicional real, como el nombre del modelo o el tiempo de respuesta

### Bloque 5: Persistencia de Sesión (3 tareas)
- [ ] 17. Utilizar useEffect para recuperar el historial desde localStorage al montar el componente
- [ ] 18. Guardar el historial en localStorage después de cada nuevo mensaje
- [ ] 19. Incorporar un botón "Borrar conversación" que reinicie los mensajes y elimine los datos correspondientes de localStorage

### Bloque 6: Criterios de Evaluación (9 tareas)
- [ ] 20. Groq recibe peticiones fetch con Authorization Bearer y Content-Type application/json
- [ ] 21. El historial completo se envía en cada llamada, gestionando correctamente la comunicación stateless
- [ ] 22. Se utiliza async/await y se muestra un estado de carga
- [ ] 23. Los errores se capturan y se muestran mediante mensajes comprensibles
- [ ] 24. useState gestiona correctamente mensajes, carga y métricas
- [ ] 25. useEffect carga y sincroniza correctamente el historial con localStorage
- [ ] 26. Los datos reales del objeto usage se acumulan correctamente
- [ ] 27. La conversación sobrevive a una recarga y puede borrarse manualmente
- [ ] 28. Existe al menos una métrica adicional visible más allá del consumo de tokens

---

## 📊 Resumen de Progreso

| Bloque | Tareas | Completadas | Estado |
|--------|--------|-------------|--------|
| Configuración | 3 | 3 | ✅ Completado |
| Interfaz Chat | 5 | 5 | ✅ Completado |
| Async/Await | 3 | 3 | ✅ Completado |
| Tokens/Métricas | 5 | 0 | ⏳ Próximo |
| Persistencia | 3 | 0 | ⏳ Pendiente |
| Evaluación | 9 | 0 | ⏳ Pendiente |
| **TOTAL** | **28** | **11** | 🚀 En progreso |

---

## 🔧 Configuración del Proyecto

- **Framework:** Next.js 15
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS
- **Node.js:** v24.22.2
- **npm:** 11.19.1
- **Rama:** `feature/groq-chat`
- **Modelo:** qwen/qwen3.8-27b (disponible en Groq)
- **API:** https://api.groq.com/openai/v1

---

## 🔑 Notas Importantes

1. ✅ API Key segura: Se utiliza variable de entorno en Codespaces Secrets
2. ✅ Modelo académico: qwen/qwen3.8-27b (actualizado de 3.6 que no estaba disponible)
3. ✅ Petición exitosa: Validada con tokens reales (input: 25, output: 291)
4. ✅ Autenticación: Bearer Token en headers
5. ✅ max_tokens: 300 (limitado por tier gratuito)
6. No se simularán respuestas ni tokens
7. Fetch nativo sin SDKs externos
8. localStorage para persistencia sin base de datos

---

## ✅ Próximos Pasos

1. **Bloque 2:** Crear interfaz de chat con componente React
2. **Bloque 3:** Implementar async/await y manejo de errores
3. **Bloque 4:** Panel de tokens y métricas en tiempo real
4. **Bloque 5:** Persistencia en localStorage
5. **Validación final:** Criterios de evaluación (Bloque 6)
