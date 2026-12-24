# Contador de personas online

Cuenta UID anónimos únicos con al menos una sesión abierta. Las pestañas que comparten el mismo UID (normalmente en un mismo perfil de navegador y origen) cuentan como una sola persona. Diferentes navegadores, perfiles o modos privados pueden generar UID distintos incluso en un mismo dispositivo. No mide la audiencia del servidor de streaming ni a quienes escuchan por otra app.

El proyecto Firebase `la-roca-online` usa Realtime Database en Estados Unidos (us-central1), Authentication anónima y las reglas de `database.rules.json`. La URL de la base y la configuración de la app web están en `firebase-config.js`.

Para probarlo, abrí la radio en una pestaña y luego en varias del mismo perfil y origen: el contador debería mantenerse. Cerrá las pestañas de a una; solo debería bajar cuando se desconecte la última sesión del UID. Abrí la radio en otro navegador o dispositivo para comprobar que el contador sube. El servidor puede tardar unos segundos en eliminar una presencia mediante `onDisconnect`.

El contador es orientativo: Authentication anónima no impide que alguien automatice sesiones y altere el número. Spark admite hasta 100 conexiones simultáneas a Realtime Database; las pestañas siguen usando conexiones individuales aunque compartan UID. Las reglas de este repositorio se aplican manualmente en la consola Firebase; si se modifican, actualizar ambos lugares.
