# Nomad — React Native

Ficha de producto con colores, cantidad y bolsa de compra de demostración.

Proyecto de portafolio hecho con React Native, Expo y TypeScript. Interfaz en español, diseño adaptable, controles accesibles y persistencia local con AsyncStorage. Cada carpeta es una aplicación independiente. No requiere cuenta ni servidor.

## Ejecutar

```powershell
cd C:\Users\kevin\Repositories\rn-nomad-product
npm install
npm start
```

Abre con una versión de Expo Go compatible con el SDK del proyecto, o usa un development build. Presiona `a` para un emulador Android configurado, o `w` para la versión web. La compilación local de iOS requiere macOS.

```powershell
npm run typecheck
npm run lint
npx expo export --platform web
```

## Qué demuestra

- Componentes nativos y estilos con StyleSheet.
- Estado tipado, componentes reutilizables y almacenamiento local.
- Estados vacíos, validación de entradas y feedback de interacción.

## Verificación manual

Interactúa con las acciones principales, recarga y comprueba que los datos se conservan. Prueba ancho móvil y teclado abierto.

## Alcance

Demo local sin autenticación, sincronización ni backend. Los datos permanecen en este dispositivo. Los recursos gráficos del producto se dibujan con Views nativas.
