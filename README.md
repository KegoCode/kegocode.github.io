# Portafolio

Las herramientas que construyo para usar todos los días: dotfiles, karch, ktile, kash y kbot.

**[kegocode.github.io/portafolio](https://kegocode.github.io/portafolio/)**

![Portada del sitio, con el menú de los cinco proyectos](img/portada.png)

La portada copia el menú de arranque de karch, mi Arch Linux.

## Cómo está hecho

HTML, CSS y un poco de JavaScript, sin programas para compilar ni dependencias. Para verlo en tu equipo:

```bash
python -m http.server 8123
```

Y abre `http://localhost:8123`.

| Archivo | Qué es |
|---|---|
| `index.html` | Todo el contenido |
| `estilos.css` | Los colores, la letra y el diseño |
| `menu.js` | Las flechas del menú y la sección marcada en la barra. Sin él, el sitio funciona igual |
| `img/` | Las capturas. Los gastos, las tareas y las notas que se ven son inventados |
| `letra/` | CaskaydiaMono Nerd Font, con solo los caracteres que usa el sitio |

La letra es de [Nerd Fonts](https://github.com/ryanoasis/nerd-fonts) y parte de Cascadia Code, de Microsoft. Conserva su licencia, [SIL OFL 1.1](letra/LICENCIA-OFL.txt).
