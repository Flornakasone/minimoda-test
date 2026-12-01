# Casos de pago · checkout MiniModa

Demo: https://minimoda-navy.vercel.app/checkout
Datos sintéticos, sin datos reales.

Precondición: un producto en el carrito (Body Manga Larga Estrellitas, país de envío Argentina).

Datos válidos de base:
- Nombre: Ana López
- Dirección: Calle Falsa 123
- Email: ana.lopez@example.com
- País de envío: Argentina
- Tarjeta: 4111111111111123
- Vencimiento: 08/28
- CVV: 123

| ID | Entrada | Esperado (confirmado en UI) |
|---|---|---|
| PAGO-01 | Compra con los datos válidos de base | Aparece "✅ Compra confirmada. Orden MM-… Envío a Argentina: $ 3.500." El número de orden cambia en cada compra. |
| PAGO-02 | Datos válidos de base con CVV `12` | Debajo del campo CVV: "El CVV debe tener 3 o 4 dígitos." Arriba del formulario: "Revisá los campos marcados." Sigue en el checkout, sin confirmar la compra. |
