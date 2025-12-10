# Formulario Digital de Orden de Trabajo Dental

Este proyecto incluye un formulario digital completamente funcional basado en el formato de orden de trabajo de **Fusión Taller Dental**.

## 📋 Características

- ✅ Formulario completamente en español
- ✅ Validación de campos requeridos
- ✅ Selección de unidades dentales (17-47)
- ✅ Múltiples tipos de trabajo (Carillas, Zirconio, E.max, Metalocerámica, etc.)
- ✅ Selector de color con escala VITA
- ✅ Control de textura, brillo y translucidez
- ✅ Sección de material enviado
- ✅ Observaciones y notas adicionales
- ✅ Diseño responsivo (móvil, tablet, desktop)
- ✅ Interfaz moderna con Tailwind CSS

## 🚀 Cómo Usar

### Acceder al Formulario

1. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```

2. Abre tu navegador en:
   ```
   http://localhost:3000/orden-dental
   ```

### Completar el Formulario

1. **Información del Doctor y Paciente**
   - Ingresa el nombre del doctor
   - Ingresa el nombre del paciente
   - Selecciona la fecha de entrega requerida

2. **Seleccionar Unidades Dentales**
   - Haz clic en los números de los dientes que requieren trabajo
   - Las unidades seleccionadas se resaltan en rojo

3. **Tipo de Trabajo**
   - Selecciona uno o más tipos de trabajo:
     - Carillas (Microcarilla, Refractaria, Estratificada E.max, Monolítica E.max)
     - Zirconio (Monolítica Prettau, Estratificada)
     - E.max (Monolítica, Estratificada, Inlay/Onlay)
     - Metalocerámica (Corona, Total metálica, Inlay/Onlay)
     - Adoro (Corona, Inlay/Onlay)
     - Otros (Corona Captek, Encerado de Diagnóstico, Provisionales)

4. **Material Enviado**
   - Indica la cantidad de cada material enviado
   - Especifica cualquier otro material en el campo adicional

5. **Diagrama de Color**
   - Selecciona el código de color VITA (A1-A4, B1-B4, C1-C4, D2-D4)
   - O ingresa un color personalizado
   - Configura textura, glaseado y mamelones
   - Ajusta el nivel de translucidez (1-10)

6. **Tipo de Envío**
   - Prueba de estructura
   - Prueba estética
   - Terminado

7. **Observaciones**
   - Agrega cualquier nota o instrucción especial
   - Indica quién articula el caso (Doctor o Técnico)

8. **Enviar**
   - Haz clic en "Enviar Orden"
   - El sistema validará que todos los campos requeridos estén completos

## 📁 Estructura de Archivos

```
/types/dental-order.ts                           # Definiciones de tipos TypeScript
/components/DentalOrderForm.tsx                  # Componente principal del formulario
/components/dental-order/
  ├── DoctorPatientInfo.tsx                      # Información del doctor y paciente
  ├── ToothSelector.tsx                          # Selector de unidades dentales
  ├── WorkTypeSelector.tsx                       # Selector de tipos de trabajo
  ├── MaterialSentSection.tsx                    # Sección de material enviado
  ├── ColorDiagram.tsx                           # Diagrama de color y configuración
  └── ObservationsSection.tsx                    # Observaciones y firma
/lib/dental-order-validator.ts                   # Lógica de validación
/app/orden-dental/page.tsx                       # Página de ejemplo
```

## 🎨 Personalización

### Modificar Colores

El formulario usa el esquema de colores de Fusión Taller Dental (rojo #DC2626). Para cambiar los colores:

1. Busca `bg-red-600` y `text-red-600` en los componentes
2. Reemplaza con tu color preferido de Tailwind CSS

### Agregar Campos Adicionales

1. Actualiza la interfaz `DentalOrderForm` en `/types/dental-order.ts`
2. Crea un nuevo componente en `/components/dental-order/`
3. Impórtalo y úsalo en `DentalOrderForm.tsx`

### Integrar con Backend

Para enviar los datos a un servidor:

```typescript
const handleSubmit = async (formData: DentalOrderFormType) => {
  try {
    const response = await fetch('/api/ordenes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      // Orden enviada exitosamente
    }
  } catch (error) {
    // Manejar error
  }
};
```

## 🔍 Validación

El formulario incluye validación automática para:
- ✅ Nombre del doctor (requerido)
- ✅ Nombre del paciente (requerido)
- ✅ Fecha de entrega (requerida)
- ✅ Al menos una unidad dental seleccionada
- ✅ Al menos un tipo de trabajo seleccionado

Advertencias opcionales:
- ⚠️ Fecha de entrega en el pasado
- ⚠️ Sin color seleccionado
- ⚠️ Sin material enviado especificado
- ⚠️ Sin observaciones

## 📱 Responsividad

El formulario está optimizado para:
- 📱 Móviles (< 768px)
- 💻 Tablets (768px - 1024px)
- 🖥️ Desktop (> 1024px)

## 🛠️ Tecnologías Utilizadas

- **Next.js 16** - Framework de React
- **React 19** - Biblioteca de UI
- **TypeScript** - Tipado estático
- **Tailwind CSS 4** - Estilos utilitarios

## 📄 Licencia

Este formulario está basado en el formato de orden de trabajo de Fusión Taller Dental.
