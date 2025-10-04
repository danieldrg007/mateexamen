// src/data/bank.js
export const seedQuestions = [
  // 1
  {
    id:"M41",
    topic:"Aritmética/Promedios",
    difficulty:1,
    stem:"Un estudiante necesita promedio mínimo de 8. Tiene 7.2, 8.5 y 7.9. ¿Calificación mínima del 4.º parcial?",
    choices:["8.1","8.2","8.4","8.9"],
    correctIndex:2,
    explanation:"(7.2+8.5+7.9+x)/4 ≥ 8 ⇒ 23.6+x ≥ 32 ⇒ x ≥ 8.4."
  },
  // 2
  {
    id:"M42",
    topic:"Radicales",
    difficulty:1,
    stem:"Calcula $(\\sqrt{2})(\\sqrt{2})$.",
    choices:["$\\sqrt{2}$","2","4","$2\\sqrt{2}$"],
    correctIndex:1,
    explanation:"\\(\\sqrt{2}\\cdot\\sqrt{2}=\\sqrt{4}=2\\)."
  },
  // 3
  {
    id:"M43",
    topic:"Productos notables",
    difficulty:1,
    stem:"Desarrolla $(x-y)^2$.",
    choices:["$x^2-y^2$","$x^2+y^2$","$x^2-2xy+y^2$","$x^2+2xy+y^2$"],
    correctIndex:2,
    explanation:"$(a-b)^2=a^2-2ab+b^2$."
  },
  // 4
  {
    id:"M44",
    topic:"Fracciones algebraicas",
    difficulty:1,
    stem:"Simplifica $\\dfrac{x^2-5x+6}{2x-6}$.",
    choices:["$\\dfrac{x-3}{2}$","$\\dfrac{x-2}{2}$","$\\dfrac{x-2}{x-3}$","$\\dfrac{x-3}{x-2}$"],
    correctIndex:1,
    explanation:"Factoriza: $(x-2)(x-3)/[2(x-3)]=(x-2)/2$, con $x\\ne3$."
  },
  // 5
  {
    id:"M45",
    topic:"Ecuaciones lineales",
    difficulty:1,
    stem:"Resuelve $\\frac{x}{2}+5=x+3$.",
    choices:["$x=-4$","$x=-2$","$x=2$","$x=4$"],
    correctIndex:3,
    explanation:"$\\tfrac{x}{2}-x=-2\\Rightarrow -\\tfrac{x}{2}=-2\\Rightarrow x=4$."
  },
  // 6
  {
    id:"M46",
    topic:"Intervalos",
    difficulty:1,
    stem:"Conjunto solución de $x\\ge -5$:",
    choices:["$[-5,\\infty)$","$(-\\infty,-5)$","$(-\\infty,-5]$","$(-5,\\infty)$"],
    correctIndex:0,
    explanation:"$x\\ge -5\\Rightarrow [-5,\\infty)$."
  },
  // 7
  {
    id:"M47",
    topic:"Sistemas lineales (precios)",
    difficulty:2,
    stem:"5 cuadernos + 8 lápices = $115; 3 cuadernos + 5 lápices = $70. ¿Precio de cada cuaderno?",
    choices:["$10","$12","$13","$15"],
    correctIndex:3,
    explanation:"De 5c+8p=115 y 3c+5p=70 ⇒ (25c+40p)−(24c+40p)=575−560 ⇒ c=15."
  },
  // 8
  {
    id:"M48",
    topic:"Funciones (dominio)",
    difficulty:1,
    stem:"Dominio de $f(x)=x^3+2x^2-3x+1$:",
    choices:["$[-\\infty,\\infty]$","$(-\\infty,1)$","$(-\\infty,\\infty)$","$(-1,\\infty)$"],
    correctIndex:2,
    explanation:"Todo polinomio está definido en $\\mathbb{R}$."
  },
  // 9
  {
    id:"M49",
    topic:"Gráficas",
    difficulty:1,
    stem:"La gráfica de $y=x^2-1$ es una:",
    choices:["recta","elipse","parábola","hipérbola"],
    correctIndex:2,
    explanation:"$y=x^2-1$ es una parábola que abre hacia arriba."
  },
  // 10
  {
    id:"M50",
    topic:"Composición de funciones",
    difficulty:2,
    stem:"Si $f(x)=\\dfrac{1}{x^2-1}$ y $g(x)=x+2$, entonces $(f\\circ g)(x)$ es:",
    choices:["$\\dfrac{1}{x^2+2}$","$\\dfrac{1}{x^2+4x+5}$","$\\dfrac{1}{x^2+5}$","$\\dfrac{1}{x^2+4x+3}$"],
    correctIndex:3,
    explanation:"$f(g(x))=1/((x+2)^2-1)=1/(x^2+4x+3)$."
  },
  // 11
  {
    id:"M51",
    topic:"Trigonometría",
    difficulty:1,
    stem:"En triángulo rectángulo 3–4–5, el seno de un ángulo que ve al cateto 3 es:",
    choices:["$\\tfrac{3}{5}$","$\\tfrac{4}{5}$","$\\tfrac{5}{3}$","$\\tfrac{5}{4}$"],
    correctIndex:0,
    explanation:"sen = opuesto/hipotenusa = 3/5."
  },
  // 12
  {
    id:"M52",
    topic:"Pitágoras",
    difficulty:1,
    stem:"Rectángulo 12 m × 20 m. Longitud de la diagonal:",
    choices:["$\\sqrt{32}$","$\\sqrt{544}$","32","544"],
    correctIndex:1,
    explanation:"$\\sqrt{12^2+20^2}=\\sqrt{144+400}=\\sqrt{544}=4\\sqrt{34}$."
  },
  // 13
  {
    id:"M53",
    topic:"Logaritmos (dominio)",
    difficulty:1,
    stem:"Dominio de $y=\\log(x-2)$:",
    choices:["$(2,\\infty)$","$[2,\\infty)$","$(-\\infty,2)$","$(-\\infty,2]$"],
    correctIndex:0,
    explanation:"$x-2>0\\Rightarrow x>2$."
  },
  // 14
  {
    id:"M55",
    topic:"Distancia entre puntos",
    difficulty:1,
    stem:"Distancia entre $A(1,1)$ y $B(-1,-1)$:",
    choices:["$2\\sqrt{2}$","$4\\sqrt{2}$","2","4"],
    correctIndex:0,
    explanation:"$\\sqrt{(2)^2+(2)^2}=\\sqrt{8}=2\\sqrt{2}$."
  },
  // 15
  {
    id:"M56",
    topic:"Pendiente",
    difficulty:1,
    stem:"Pendiente de la recta $2y-4x+3=0$:",
    choices:["$-2$","$-\\tfrac{1}{2}$","$\\tfrac{3}{2}$","2"],
    correctIndex:3,
    explanation:"$2y=4x-3\\Rightarrow y=2x-\\tfrac{3}{2}$, pendiente 2."
  },
  // 16
  {
    id:"M57",
    topic:"Circunferencia (ecuación)",
    difficulty:1,
    stem:"Circunferencia con centro en el origen y radio 4:",
    choices:["$x^2+y^2+16=0$","$x^2+y^2-16=0$","$x^2+y^2-4=0$","$x^2+y^2+4=0$"],
    correctIndex:1,
    explanation:"$x^2+y^2=r^2=16\\Rightarrow x^2+y^2-16=0$."
  },
  // 17
  {
    id:"M58",
    topic:"Circunferencia (centro y radio)",
    difficulty:1,
    stem:"En $(x+3)^2+(y-2)^2=36$, el centro y radio son:",
    choices:["C(3,2); r=6","C(3,2); r=36","C(-3,2); r=6","C(-3,2); r=36"],
    correctIndex:2,
    explanation:"Centro $(-3,2)$, radio $\\sqrt{36}=6$."
  },
  // 18
  {
    id:"M59",
    topic:"Parábola (vértice y foco)",
    difficulty:2,
    stem:"Para $(x-4)^2=12(y-3)$, vértice y foco:",
    choices:["V(-4,-3); F(-4,-6)","V(3,4); F(6,4)","V(4,3); F(4,6)","V(-3,-4); F(-6,-4)"],
    correctIndex:2,
    explanation:"$(x-h)^2=4p(y-k)$, $4p=12\\Rightarrow p=3$. V=(4,3), F=(4,6)."
  },
  // 19
  {
    id:"M60",
    topic:"Elipse (focos)",
    difficulty:2,
    stem:"Focos de la elipse $9x^2+y^2=9$:",
    choices:["$(-\\sqrt{8},0)$ y $(\\sqrt{8},0)$","$(-\\sqrt{10},0)$ y $(\\sqrt{10},0)$","$(0,-\\sqrt{8})$ y $(0,\\sqrt{8})$","$(0,-\\sqrt{10})$ y $(0,\\sqrt{10})$"],
    correctIndex:2,
    explanation:"$x^2/1 + y^2/9 = 1$ (eje mayor vertical). $a^2=9, b^2=1, c^2=a^2-b^2=8$ ⇒ focos $(0,\\pm\\sqrt{8})$."
  },
  // 20
  {
    id:"M62",
    topic:"Traslación de circunferencia",
    difficulty:2,
    stem:"Traslada $x^2+y^2-36=0$ al centro $C(-2,4)$. Ecuación resultante:",
    choices:["$(x-4)^2+(y+16)^2=36$","$(x+4)^2+(y-16)^2=36$","$(x+2)^2+(y-4)^2=36$","$(x-2)^2+(y+4)^2=36$"],
    correctIndex:2,
    explanation:"Radio 6; centro nuevo $(-2,4)$ ⇒ $(x+2)^2+(y-4)^2=36$."
  }
];
