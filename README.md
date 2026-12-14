# 📘 DWEC06 - Tarea de Evaluación

## 📝 Descripción general

En esta tarea, desarrollarás una aplicación web en Angular que se conecte a una API para realizar un CRUD. 

La aplicación debe estar estructurada en **múltiples componentes, utilizar servicios para la comunicación con la API y gestionar la información mediante modelos de datos.**

La temática del proyecto es libre, lo que te permite elegir con qué tipo de información trabajarás. 

---

## 🎯Objetivos de Aprendizaje

- Desarrollar una aplicación **web SPA** con estructura modular utilizando Angular.

- **Configurar el sistema de routing** de para navegar entre componentes y pasar parámetros por la URL.

- Consumir una API REST y mostrar información **dinámica en la interfaz**.

- **Programar servicios** para la gestión de datos y consultas HTTP.

- Gestionar **formularios y entradas de datos** de los usuarios.

- Utilizar **modelos de datos** para gestionar información.

- Asegurar una **navegación fluida** empleando una `navbar`.

---

## 📚 Recursos

##### Listado de APIs

Para facilitarte la elección de temática:

- En el apartado el directorio de recursos dispones de un [documento](./recursos/2-lista-apis.md) con una selección de APIs que puedes utilizar.

- En los recursos en formato vídeo de la UD 4 tienes un ejemplo de cómo utilizar [Supabase](https://supabase.com/), la herramienta de creación de APIs *no-code.*

- Si lo prefieres, puedes utilizar otra API de tu elección.

> [!TIP]
> 
> Una vez seleccionada la API que utilizarás en el proyecto, ejecuta **Postman** para comprobar que los endpoints responden correctamente y puedas revisar los formatos en que se devuelven los datos.

## 🛠️ Ejercicios

### Ejercicio 1: Creación de la Estructura y Componentes.

**Objetivo:** Construir una base para tu aplicación que contenga los apartados listados.

**Requisitos:**

- Crea un proyecto **no standalone** en Angular - debe utilizar`app.module.ts` y `@NgModule`-.

- Añade una **barra de navegación** con enlaces a las distintas secciones de la aplicación, usando la directiva `routerLink` de Angular.

- Crea e incluye múltiples componentes que se carguen dinámicamente en función de lo que el usuario seleccione en la barra de navegación, utiliza el `routing` para esto.

- Incorpora las **entidades necesarias en el modelo de datos** para gestionar los datos que recibas de la API.

- Configura una **ruta comodín** que redirija a una página por defecto cuando la ruta no exista.

### Ejercicio 2: Implementación de la Lógica CRUD con una API.

**Objetivo**: Integrar consultas HTTP utilizando una API externa.

**Requisitos:**

- Siguiendo el patrón **Singleton** crear al menos un servicio para la gestión de las consultas.

- Implementar las siguientes operaciones CRUD en la aplicación:
  
  - `POST`: 
    
    - Agregar nuevos registros. 
    
    - Incluye en al menos uno de los componentes un **formulario de entrada de datos** que envíe los datos al servicio.
  
  - `GET` : 
    
    - Visualizar datos obtenidos a través de la API en la interfaz gráfica. 
    
    - Incorporar las entidades necesarias en el modelo de datos para gestionar la información. Implementa **los dos métodos siguientes**:
      
      - *All*: Mostrar lista completa de elementos.
      
      - *ById*: Mostrar información de un elemento concreto en función de un identificador recogido de la URL.
  
  - `PUT`: Modificar registros existentes.
  
  - `DELETE`: Eliminar registros existentes.

> [!CAUTION]
> 
> Las operaciones POST, PUT y DELETE **NO necesitan persistencia de datos real**; solo deben ejecutarse correctamente contra un endpoint.

### Ejercicio 3: Funcionalidad Extra.

- **Objetivo**: Incluir un elemento de ampliación de información o visualización de datos:
  - **Filtros o búsqueda** sobre el listado de elementos.
  - **Vista de detalle** de un elemento usando parámetros por URL
  - **Manejo de errores** de la API con mensajes visibles al usuario.
