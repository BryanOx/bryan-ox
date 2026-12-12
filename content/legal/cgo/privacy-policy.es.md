# Política de privacidad de Classic Games Online

Fecha de entrada en vigor: 2026-12-12
Versión: 1.0

Esta política explica qué información maneja la aplicación Classic Games Online ("CGO", "la aplicación"), para qué y qué opciones tienes. Describe lo que la aplicación hace hoy. Las secciones marcadas **Cuando se active** describen funciones previstas que no están activas en la versión actual; solo se aplicarán cuando una actualización futura las active, y esta política se actualizará antes de que eso ocurra.

La versión en inglés (`privacy-policy.md`) es la de referencia; si hay diferencias, prevalece la versión en inglés.

- Responsable: Bryan Oxley
- Contacto: <bryanoxley1999@gmail.com>

## Resumen

| Tema | Hoy |
|------|-----|
| Cuenta o inicio de sesión | Ninguno. La aplicación funciona sin cuenta. |
| Datos que la aplicación envía por internet | Ninguno. Las partidas, los ajustes y los datos de uso quedan en tu dispositivo. |
| Datos de uso (analíticas) | Se registran solo en tu dispositivo. Puedes desactivarlos en Ajustes. |
| Informes de problemas | Solo se envían si tú decides hacerlo, desde tu propia aplicación de correo. |
| Publicidad | Ninguna hoy. Se prevén anuncios con recompensa (ver "Cuando se active: anuncios con recompensa"). |
| Público | Todas las edades. La aplicación no está dirigida a niños. |

## Información guardada en tu dispositivo

### Ajustes

Tus preferencias (sonido, movimiento reducido, modo de movimiento, vibración, idioma y la opción de datos de uso) se guardan en un archivo de tu dispositivo (`cgo_settings.cfg` en el almacenamiento privado de la aplicación). No se envían a ningún lugar.

### Datos de uso (analíticas)

Para saber dónde los juegos son difíciles de usar, la aplicación registra eventos sencillos de juego, por ejemplo el inicio o el final de una partida, la puntuación de una ronda, el abandono de una partida, una acción que las reglas no permitieron (con el motivo) y el envío de un informe de problema (solo con su categoría).

- Cada evento tiene un nombre, una marca de tiempo y unos pocos valores pequeños (como el modo de juego, el número de ronda, el resultado o la duración en segundos). Los eventos nunca incluyen tu nombre, tu correo electrónico, tus contactos, tu ubicación, identificadores del dispositivo ni nada de lo que escribas.
- Los eventos se escriben en un archivo del almacenamiento privado de la aplicación en tu dispositivo (`analytics/events.jsonl`, con como máximo una copia anterior; el registro se limita a unos 512 KB antes de rotar).
- La versión actual **no** sube estos eventos. Se quedan en tu dispositivo.
- Puedes desactivarlo en cualquier momento en **Ajustes > Compartir datos de uso anónimos**. Mientras esté desactivado, no se registran eventos nuevos.

### Progreso de juego

Las partidas contra bots se juegan por completo en tu dispositivo.

## Informes de problemas

En **Ajustes > Informar un problema** puedes escribirnos un mensaje. Al tocar enviar, la aplicación abre tu propia aplicación de correo con un borrador dirigido a <bryanoxley1999@gmail.com>. No se envía nada a menos que tú mismo envíes ese correo, y tu proveedor de correo lo gestiona según sus propias condiciones. Veremos tu dirección de correo porque el mensaje sale de tu cuenta.

El borrador contiene la categoría elegida (error, usabilidad o sugerencia), tu mensaje y, solo si **Incluir información del dispositivo** está marcado (lo está por defecto y puedes desmarcarlo), estos campos:

| Campo | Ejemplo | Para qué |
|-------|---------|----------|
| `app_version` | `1.0.0` | Saber qué versión tiene el problema |
| `os_name` | `Android` | Saber en qué sistema funciona |
| `locale` | `es` | Saber el idioma de la aplicación |
| `screen_size` | `1080x2400` | Reproducir problemas de diseño |
| `game_id` | `conga` | Saber a qué juego estabas jugando |

Cada campo se limita a 100 caracteres. No se agrega ninguna otra información del dispositivo. Usamos los informes solo para corregir problemas y mejorar la aplicación, y los conservamos solo el tiempo necesario para ello.

## Conservación y eliminación de datos

- Los ajustes y los datos de uso permanecen en tu dispositivo hasta que los borres.
- Desinstalar la aplicación, o borrar su almacenamiento desde los ajustes del dispositivo, elimina todos estos datos. La aplicación no guarda copias en otro lugar.
- Los correos que nos envías se conservan solo el tiempo necesario para atender tu informe. Para pedir que se elimine un informe, escribe a <bryanoxley1999@gmail.com>.

## Niños

CGO está pensada para un público general de adolescentes, adultos y personas mayores. No está dirigida a niños y no recopilamos a sabiendas información personal de niños. La versión actual no recopila información personal de nadie. Si crees que un niño nos envió un informe con información personal, escribe a <bryanoxley1999@gmail.com> y lo eliminaremos.

## Cuando se active: anuncios con recompensa

Una versión futura prevé ofrecer anuncios opcionales con recompensa mediante Google AdMob, usados solo para desbloquear objetos cosméticos (como diseños de cartas). Esta sección se aplica solo cuando se publique esa actualización.

- Los anuncios se muestran solo cuando tocas una oferta que indica la recompensa. Nunca interrumpen una partida ni dan ventaja en el juego.
- Para mostrar y medir anuncios, Google AdMob puede recopilar el identificador de publicidad del dispositivo, la dirección IP e información sobre el dispositivo y la interacción con los anuncios, según las políticas de Google: <https://policies.google.com/technologies/partner-sites>.
- En el Espacio Económico Europeo, el Reino Unido y Suiza, la aplicación pedirá tu consentimiento mediante la plataforma de mensajes al usuario (UMP) de Google antes de que los anuncios usen datos personales, y podrás cambiar tu elección más tarde en la aplicación.
- Puedes restablecer o eliminar tu identificador de publicidad, o desactivar los anuncios personalizados, en los ajustes del dispositivo.
- La aplicación seguirá considerando que su público no está dirigido a niños.

## Cuando se active: funciones en línea

Una versión futura podría agregar funciones en línea (por ejemplo cuentas, juego en línea, clasificaciones, cosméticos guardados en la nube o el envío a nuestro servidor de los datos de uso descritos arriba). Esta sección se aplica solo cuando se publiquen esas funciones.

- Antes de que cualquier dato salga de tu dispositivo hacia nuestros servidores, esta política se actualizará para indicar exactamente qué se envía, para qué, dónde se guarda y por cuánto tiempo.
- El envío de datos de uso mantendría las mismas reglas que hoy: sin nombres, correos, contactos ni ubicación, y la opción de desactivarlo en Ajustes seguiría aplicándose.
- Las funciones de cuenta incluirían una forma de eliminar la cuenta y sus datos.

## Seguridad

Los datos del dispositivo se guardan en el almacenamiento privado de la aplicación, que otras aplicaciones no pueden leer en un dispositivo Android estándar. La aplicación no solicita permisos de ubicación, contactos, cámara, micrófono ni almacenamiento.

## Tus derechos

Según dónde vivas, puedes tener derecho a acceder, rectificar, eliminar u oponerte al uso de tu información personal. Como la versión actual guarda los datos en tu dispositivo, puedes ejercer la mayoría de estos derechos directamente cambiando los ajustes o desinstalando la aplicación. Para cualquier otra cuestión, incluidos los correos de informes de problemas, escribe a <bryanoxley1999@gmail.com>.

## Cambios en esta política

Actualizaremos esta política cuando la aplicación cambie la forma en que maneja la información, y cambiaremos la fecha de entrada en vigor indicada arriba. Los cambios importantes, como activar anuncios o funciones en línea, se anunciarán en la aplicación antes de que entren en vigor.

## Registro de cambios

| Versión | Fecha | Cambio |
|---------|-------|--------|
| 1.0 | 2026-12-12 | Primera versión: ajustes y datos de uso en el dispositivo, informes de problemas por correo; anuncios con recompensa y funciones en línea previstos, descritos como "Cuando se active". |
