---
titulo: "Base de CV para recursos humanos"
resumen: "Cientos de correos con CV por día se buscaban a mano; hoy más de 46.000 CV están reunidos en una base local, con filtros, y los nuevos entran solos."
caminos: [tecnico]
orden: 3
estado: publicado
resultadoCorto: "En uso diario por recursos humanos: buscan un CV en segundos."
uso: "Diario, por recursos humanos"
contexto: "Empresa de seguridad privada de San Juan"
rol: "Diseño, desarrollo y verificación"
autoria:
  yo: "Diseñé la base y su interfaz, y la desarrollé con IA."
---

## Problema

A recursos humanos le llegaban cientos de correos con CV por día. Para encontrar a un candidato había que revisar los correos a mano, y los CV quedaban dispersos entre mensajes.

## Qué se construyó

Una base de datos local que reúne más de 46.000 CV en PDF sacados del correo, con una interfaz para consultarla:

- **Carga automática.** Los CV nuevos que llegan al correo entran solos a la base.
- **Búsqueda con filtros** por ubicación, perfil y estado del candidato.
- **Tecnologías:** MySQL para la base y Python para la interfaz.

## Resultado

Recursos humanos la usa a diario. Busca un CV en segundos, en lugar de revisar correos a mano; ningún CV se pierde, porque todo queda en un solo lugar; y el equipo ahorra horas por semana, aunque no tengo una cifra medida.

## Privacidad

Los CV tienen datos personales de terceros. Por eso la base corre en local y esos datos no salen de la empresa.

Se describe como referencia: por tratarse de un sistema de la empresa, no se muestran capturas, enlaces ni datos.
