# MiniModa - Agregar producto con stock al carrito

- **Prioridad:** alta
- **Requisito:** El cliente puede agregar al carrito un producto disponible en stock y ver el producto, la cantidad y el total actualizados en el carrito.

## Pasos
1. Abrir https://minimoda-navy.vercel.app/ y entrar a "Tienda".
2. Ubicar el producto "Body Manga Larga Estrellitas" (Bebé 0-2, color Azul, talla 6M, $8.500, Stock: 12).
3. Presionar "Agregar al carrito" en ese producto.
4. Abrir el carrito desde el ícono de la bolsa del encabezado.
5. Revisar el producto agregado, la cantidad y el total.

## Datos
Producto: Body Manga Larga Estrellitas; color: Azul; talla: 6M (fijos, no se eligen); precio: $8.500; stock inicial: 12; cantidad agregada: 1.

## Resultado esperado
El carrito muestra "Body Manga Larga Estrellitas" con cantidad 1 y precio $8.500. El total es $8.500 y el ícono del carrito muestra 1. No aparece ningún error de falta de stock.

## Nota
El caso lo generó el MCP casos-de-prueba con datos genéricos (remera básica, talle M, color negro, cantidad 2). Lo corregí a mano contra la tienda real y contra las capturas 01-tienda.png y 02-carrito.png.
