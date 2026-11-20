/* Exámenes con autocorrección. Se genera con docente/generar_examen.py: no editar a mano. */
window.EXAMENES = {
 "planillas-de-calculo-08": {
  "titulo": "Examen final integrador",
  "minutos": {
   "quiz": 20,
   "practica": 90,
   "entrega": 10
  },
  "pesos": {
   "practica": 0.7,
   "quiz": 0.3
  },
  "aprueba": 6,
  "partes": [
   {
    "controles": [
     {
      "tipo": "numero",
      "pregunta": "¿Cuántos productos cargaste en BD_PRODUCTOS?",
      "puntos": 5,
      "h": "b1e6c25e"
     },
     {
      "tipo": "fecha",
      "pregunta": "Escribí la FECHA_INGRESO de las Témperas x6 tal como la muestra tu planilla.",
      "puntos": 5,
      "h": "02788cc4",
      "ayuda": "Ejemplo de formato: 1/2/2026"
     }
    ],
    "lista": []
   },
   {
    "controles": [
     {
      "tipo": "numero",
      "pregunta": "¿Cuántas celdas de STOCK quedaron pintadas de rojo por la alerta?",
      "puntos": 7,
      "h": "0568a4b4"
     }
    ],
    "lista": [
     {
      "texto": "Encabezados de las cuatro hojas con el mismo estilo",
      "puntos": 2
     },
     {
      "texto": "Cada columna con su formato (número, moneda, fecha, porcentaje)",
      "puntos": 2
     },
     {
      "texto": "Bordes en la tabla de productos",
      "puntos": 2
     },
     {
      "texto": "Fila de encabezados inmovilizada en BD_PRODUCTOS y REGISTRO_VENTAS",
      "puntos": 2
     }
    ]
   },
   {
    "controles": [
     {
      "tipo": "opcion",
      "pregunta": "¿Qué producto tenía la categoría mal cargada?",
      "puntos": 5,
      "h": "5b1d9106",
      "opciones": [
       "Resma A4 500 Hojas",
       "Témperas x6",
       "Sobres Manila A4 x10",
       "Corrector Líquido"
      ]
     },
     {
      "tipo": "opcion",
      "pregunta": "Después de ordenar, ¿qué producto quedó en la fila 2 de BD_PRODUCTOS?",
      "puntos": 5,
      "h": "69565a2d",
      "opciones": [
       "Block de Dibujo N°5",
       "Cuaderno Tapa Dura 48h",
       "Marcadores x12 Colores",
       "Témperas x6"
      ]
     },
     {
      "tipo": "opcion",
      "pregunta": "¿Y en la última fila con datos (fila 11)?",
      "puntos": 5,
      "h": "5b1d9106",
      "opciones": [
       "Lápiz Negro HB",
       "Sobres Manila A4 x10",
       "Resma A4 500 Hojas",
       "Corrector Líquido"
      ]
     }
    ],
    "lista": []
   },
   {
    "controles": [
     {
      "tipo": "numero",
      "pregunta": "En REPORTE, ¿cuánto da el Valor de Inventario ($)?",
      "puntos": 5,
      "h": "fe9dfab4"
     },
     {
      "tipo": "numero",
      "pregunta": "¿Cuánto da el Producto más Caro ($)?",
      "puntos": 5,
      "h": "65a7b27e"
     },
     {
      "tipo": "numero",
      "pregunta": "¿Cuánto da el Precio Promedio?",
      "puntos": 5,
      "h": "8bad3d4c"
     },
     {
      "tipo": "numero",
      "pregunta": "¿Cuál es el PRECIO_C/IVA de la Resma A4 500 Hojas?",
      "puntos": 5,
      "h": "14fb5dca"
     }
    ],
    "lista": []
   },
   {
    "controles": [
     {
      "tipo": "numero",
      "pregunta": "En REGISTRO_VENTAS, ¿qué PRECIO_UNITARIO muestra la venta de Témperas x6?",
      "puntos": 5,
      "h": "ebff1faf"
     },
     {
      "tipo": "numero",
      "pregunta": "¿Cuánto da la suma de toda la columna PRECIO_FINAL?",
      "puntos": 10,
      "h": "16e45ab2"
     }
    ],
    "lista": []
   },
   {
    "controles": [
     {
      "tipo": "numero",
      "pregunta": "En Venta por Categoría, ¿cuánto vendió en pesos la categoría Escritura?",
      "puntos": 5,
      "h": "7b737bdd"
     },
     {
      "tipo": "numero",
      "pregunta": "En Stock por Categoría, ¿cuántas unidades tiene Papelería?",
      "puntos": 5,
      "h": "ec2cf9a3"
     },
     {
      "tipo": "numero",
      "pregunta": "En el buscador de caja, ¿cuánto se cobró el 6/5/2026?",
      "puntos": 5,
      "h": "a013a67d"
     }
    ],
    "lista": []
   },
   {
    "controles": [],
    "lista": [
     {
      "texto": "Gráfico que compara las ventas por categoría, con título",
      "puntos": 2
     },
     {
      "texto": "Gráfico de la proporción del stock por categoría, con título",
      "puntos": 2
     },
     {
      "texto": "Columnas calculadas del registro protegidas",
      "puntos": 2
     },
     {
      "texto": "REPORTE descargado como PDF",
      "puntos": 2
     },
     {
      "texto": "Archivo compartido con el profesor como Lector",
      "puntos": 2
     }
    ]
   }
  ]
 }
};
