# EQUILIBRA (versión personal)

## Publicar en Vercel (desde una computadora)
1. Descomprime el ZIP.
2. En github.com crea un repositorio PRIVADO. Usa "uploading an existing file" y arrastra TODO el contenido de la carpeta (incluidas api, public y src). Confirma con "Commit changes".
3. En aistudio.google.com/apikey crea tu clave de Gemini.
4. En vercel.com entra con GitHub > Add New > Project > importa el repositorio (detecta Vite solo).
5. Antes de "Deploy", en Environment Variables agrega:
   - GEMINI_API_KEY = tu clave
   - CODIGO_ACCESO  = una palabra secreta que tú elijas (usa una larga)
6. Deploy. Si cambias las variables después, haz "Redeploy".

## En el iPhone
Abre el enlace en Safari > Compartir > Añadir a pantalla de inicio > Añadir.
Haz la configuración inicial DESDE EL ÍCONO (no en Safari), porque pueden guardar datos por separado.

## Dedicatoria
Edita src/regalo.ts en GitHub (lápiz), escribe entre las comillas invertidas si ocupa varias líneas y guarda. Vercel publica solo.

## Si el chat dice "Modo básico"
- Código: revísalo en Ajustes (distingue mayúsculas).
- "No está configurado": faltan variables en Vercel o falta Redeploy.
- "No pude conectar": mira Vercel > Logs. Puede ser el límite gratuito o un cambio de nombre del modelo (variable opcional GEMINI_MODEL).
