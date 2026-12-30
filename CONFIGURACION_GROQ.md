# Configuración de API Key de Groq

## Cómo configurar tu API Key de forma segura

### 1. Obtener la clave en Groq
1. Accede a https://console.groq.com
2. Inicia sesión con tu cuenta gratuita
3. Genera una nueva API Key
4. Cópiala (solo se muestra una vez)

### 2. Guardar en `.env.local`
1. Crea un archivo llamado `.env.local` en la raíz del proyecto
2. Añade esta línea:
   ```
   GROQ_API_KEY=tu_clave_aqui
   ```
3. Guarda el archivo (no lo compartas ni lo subas a Git)

### 3. Verificar que funciona
El archivo `.env.local` está protegido por `.gitignore`, así que nunca se expondrá.

## Modelos disponibles en Groq
- qwen-32b (recomendado)
- qwen2-7b
- mixtral-8x7b
- llama2-70b
- llama3.1-70b
- llama3.2-11b

Verifica disponibilidad en https://console.groq.com/keys
