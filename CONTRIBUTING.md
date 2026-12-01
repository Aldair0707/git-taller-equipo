# Cómo colaborar en este repo

## Flujo de trabajo del equipo
1. Cada tarea tiene un **issue**. Asígnate uno antes de empezar.
2. Crea una rama desde `main`: `git switch -c feat/nombre-corto` (o `fix/`, `docs/`).
3. Haz commits pequeños y con mensaje convencional.
4. Sube tu rama y abre un **Pull Request** hacia `main`.
5. Alguien de tu equipo lo revisa y lo aprueba. Luego se hace merge.
6. Nunca hagas push directo a `main`.

## Mensajes de commit (convencionales)
`tipo: descripción corta en presente`

| Tipo | Úsalo para |
|---|---|
| feat | algo nuevo |
| fix | arreglar un error |
| docs | solo documentación |
| style | formato o colores, sin cambiar lógica |
| refactor | reordenar código sin cambiar lo que hace |
| chore | tareas de mantenimiento |

Ejemplos: `feat: agrega mi tarjeta al tablero`, `fix: corrige color del encabezado`.

## Antes de abrir tu PR
- [ ] `git pull origin main` (o `git fetch` + merge) para traer lo último
- [ ] Abre `index.html` en el navegador y revisa que se vea bien
- [ ] Tu PR enlaza el issue (`Closes #n`)
