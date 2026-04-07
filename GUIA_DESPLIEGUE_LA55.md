# Guía de Mantenimiento y Despliegue: La 55 Taller Creativo

Este documento detalla las soluciones técnicas aplicadas para estabilizar la interfaz y el método exacto utilizado para el despliegue en Vercel, de modo que cualquier sesión futura pueda replicarlo sin errores.

## 1. Estabilización del Título Hero (Home)
**Problema:** El texto "de Precisión Milimétrica" se movía horizontalmente cada vez que la palabra anterior (Textil, Visual, Digital) cambiaba de longitud.

**Solución:**
- Se encapsuló el componente `RotatingText` en un contenedor con `display: inline-flex`.
- Se asignó un **`minWidth: "4.2em"`** (ancho reserva) suficiente para albergar la palabra más larga ("Digital" o "Gráfica") sin empujar el resto de la frase.
- Se ajustó el tamaño de fuente global a `6.5vw` para evitar recortes en pantallas pequeñas.

```tsx
// src/components/home/HomeSections.tsx
<div style={{ display: "inline-flex", minWidth: "4.2em", justifyContent: "center" }}>
  <RotatingText texts={['Textil', 'Visual', 'Digital', 'Gráfica']} ... />
</div>
```

## 2. Visibilidad del Stack Tecnológico (LogoLoop)
**Problema:** Los iconos de tecnologías (icons-react, nextjs, etc.) no eran visibles en modo oscuro.

**Solución:**
- Se aplicó `color: #FFFFFF !important` a las clases del contenedor.
- Se aumentó el tamaño de los iconos a `48px` para mejorar el impacto visual.
- Se añadió un `drop-shadow` suave para dar profundidad.
- En el código JSX, se pasas el prop `color="white"` a cada icono de `react-icons`.

```css
/* src/components/ui/LogoLoop.css */
.logoloop__node {
  color: #FFFFFF !important;
  filter: drop-shadow(0 0 8px rgba(255, 255, 255, 0.2));
}
.logoloop__node svg {
  width: 48px !important;
  height: 48px !important;
  fill: currentColor;
}
```

## 3. Despliegue en Vercel (Terminal)
**Comando Correcto:**
Para realizar un redeploy forzado desde la terminal cuando el proyecto no está enlazado o para evitar problemas de login, se utiliza:

```bash
npx vercel --prod --yes --name la55-taller
```

> [!IMPORTANT]
> **Nota para Antigravity:** 
> Este comando usa el nombre del proyecto `la55-taller` definido en `package.json`. Si el CLI lo solicita, el despliegue se realiza bajo el alias `la55-taller.vercel.app`.

---
*Documentación generada por Antigravity - Taller Creativo 55 WEB*
