export type TopicId =
  | 'suma'
  | 'resta'
  | 'doble'
  | 'mitad'
  | 'identidades'
  | 'ecuaciones';

export type DifficultyLevel = 'basico' | 'intermedio' | 'avanzado';

export interface FormulaItem {
  label: string;
  tex: string;
  note?: string;
}

export interface WorkedExample {
  title: string;
  statementTex: string;
  statementText?: string;
  steps: {
    explanation: string;
    tex: string;
  }[];
  finalTex: string;
}

export interface ExerciseItem {
  id: string;
  difficulty: DifficultyLevel;
  promptText: string;
  promptTex?: string;
  answerType: 'numeric' | 'expression' | 'angleSet';
  expectedNumeric?: number;
  expectedExpr?: string;
  forbiddenRawForms?: string[];
  expectedAngles?: number[];
  answerDisplayTex: string;
  placeholder: string;
  hint: string;
  solutionSteps: {
    explanation: string;
    tex: string;
  }[];
}

export interface TopicData {
  id: TopicId;
  shortTitle: string;
  number: string;
  title: string;
  subtitle: string;
  summary: string;
  formulas: FormulaItem[];
  keyTip: string;
  examples: WorkedExample[];
  exercises: ExerciseItem[];
}

export const TRIG_TOPICS: TopicData[] = [
  {
    id: 'suma',
    shortTitle: 'Suma de ángulos',
    number: '01',
    title: 'Razones trigonométricas de la suma de dos ángulos',
    subtitle: 'Descomposición exacta de sen(α + β), cos(α + β) y tg(α + β)',
    summary:
      'Las razones trigonométricas no son lineales: el seno de una suma no es la suma de los senos. Estas fórmulas permiten hallar valores exactos de ángulos compuestos a partir de ángulos conocidos.',
    formulas: [
      {
        label: 'Seno de la suma',
        tex: '\\operatorname{sen}(\\alpha + \\beta) = \\operatorname{sen}\\alpha\\cos\\beta + \\cos\\alpha\\operatorname{sen}\\beta',
      },
      {
        label: 'Coseno de la suma',
        tex: '\\cos(\\alpha + \\beta) = \\cos\\alpha\\cos\\beta - \\operatorname{sen}\\alpha\\operatorname{sen}\\beta',
      },
      {
        label: 'Tangente de la suma',
        tex: '\\operatorname{tg}(\\alpha + \\beta) = \\dfrac{\\operatorname{tg}\\alpha + \\operatorname{tg}\\beta}{1 - \\operatorname{tg}\\alpha\\operatorname{tg}\\beta}',
        note: 'Válida cuando \\cos(\\alpha+\\beta)\\neq 0.',
      },
    ],
    keyTip:
      'Regla mnemotécnica: el seno mezcla razones y mantiene el signo (+); el coseno agrupa iguales y cambia el signo (−).',
    examples: [
      {
        title: 'Cálculo exacto de sen(75°)',
        statementText: 'Descomponemos 75° como suma de dos ángulos notables: 45° + 30°.',
        statementTex: '\\operatorname{sen}(75^\\circ) = \\operatorname{sen}(45^\\circ + 30^\\circ)',
        steps: [
          {
            explanation: 'Aplicamos la fórmula del seno de la suma:',
            tex: '\\operatorname{sen}(45^\\circ+30^\\circ) = \\operatorname{sen}45^\\circ\\cos 30^\\circ + \\cos 45^\\circ\\operatorname{sen}30^\\circ',
          },
          {
            explanation: 'Sustituimos los valores exactos conocidos:',
            tex: '= \\dfrac{\\sqrt{2}}{2}\\cdot\\dfrac{\\sqrt{3}}{2} + \\dfrac{\\sqrt{2}}{2}\\cdot\\dfrac{1}{2}',
          },
          {
            explanation: 'Multiplicamos y agrupamos con denominador común:',
            tex: '= \\dfrac{\\sqrt{6}}{4} + \\dfrac{\\sqrt{2}}{4} = \\dfrac{\\sqrt{6}+\\sqrt{2}}{4}',
          },
        ],
        finalTex: '\\operatorname{sen}(75^\\circ) = \\dfrac{\\sqrt{6}+\\sqrt{2}}{4} \\approx 0{,}9659',
      },
      {
        title: 'Coseno de la suma a partir de razones dadas',
        statementText:
          'Sabiendo que α y β están en el primer cuadrante con sen α = 3/5 y cos β = 12/13, calcula cos(α + β).',
        statementTex: '\\operatorname{sen}\\alpha = \\dfrac{3}{5}, \\quad \\cos\\beta = \\dfrac{12}{13} \\quad (\\alpha,\\beta \\in \\text{I C})',
        steps: [
          {
            explanation: 'Hallamos cos α y sen β mediante la relación fundamental (positivos en I C):',
            tex: '\\cos\\alpha = \\sqrt{1-\\left(\\dfrac{3}{5}\\right)^2} = \\dfrac{4}{5}, \\qquad \\operatorname{sen}\\beta = \\sqrt{1-\\left(\\dfrac{12}{13}\\right)^2} = \\dfrac{5}{13}',
          },
          {
            explanation: 'Sustituimos en la fórmula del coseno de la suma:',
            tex: '\\cos(\\alpha+\\beta) = \\dfrac{4}{5}\\cdot\\dfrac{12}{13} - \\dfrac{3}{5}\\cdot\\dfrac{5}{13}',
          },
          {
            explanation: 'Operamos las fracciones:',
            tex: '= \\dfrac{48}{65} - \\dfrac{15}{65} = \\dfrac{33}{65}',
          },
        ],
        finalTex: '\\cos(\\alpha+\\beta) = \\dfrac{33}{65}',
      },
    ],
    exercises: [
      {
        id: 'suma-b1',
        difficulty: 'basico',
        promptText: 'Calcula el valor exacto descomponiendo 75° = 45° + 30°:',
        promptTex: '\\cos(75^\\circ)',
        answerType: 'numeric',
        expectedNumeric: (Math.sqrt(6) - Math.sqrt(2)) / 4,
        answerDisplayTex: '\\dfrac{\\sqrt{6}-\\sqrt{2}}{4}',
        placeholder: 'Ej.: (√6-√2)/4',
        hint: 'Usa cos(45°+30°) = cos 45°·cos 30° − sen 45°·sen 30°.',
        solutionSteps: [
          {
            explanation: 'Aplicamos el coseno de la suma para 45° y 30°:',
            tex: '\\cos(45^\\circ+30^\\circ) = \\cos 45^\\circ\\cos 30^\\circ - \\operatorname{sen}45^\\circ\\operatorname{sen}30^\\circ',
          },
          {
            explanation: 'Sustituimos las razones exactas:',
            tex: '= \\dfrac{\\sqrt{2}}{2}\\cdot\\dfrac{\\sqrt{3}}{2} - \\dfrac{\\sqrt{2}}{2}\\cdot\\dfrac{1}{2} = \\dfrac{\\sqrt{6}-\\sqrt{2}}{4}',
          },
        ],
      },
      {
        id: 'suma-b2',
        difficulty: 'basico',
        promptText: 'Calcula el valor exacto descomponiendo 105° = 60° + 45°:',
        promptTex: '\\operatorname{sen}(105^\\circ)',
        answerType: 'numeric',
        expectedNumeric: (Math.sqrt(6) + Math.sqrt(2)) / 4,
        answerDisplayTex: '\\dfrac{\\sqrt{6}+\\sqrt{2}}{4}',
        placeholder: 'Ej.: (√6+√2)/4',
        hint: 'Aplica sen(60°+45°) = sen 60°·cos 45° + cos 60°·sen 45°.',
        solutionSteps: [
          {
            explanation: 'Desarrollamos sen(60° + 45°):',
            tex: '\\operatorname{sen}(60^\\circ+45^\\circ) = \\dfrac{\\sqrt{3}}{2}\\cdot\\dfrac{\\sqrt{2}}{2} + \\dfrac{1}{2}\\cdot\\dfrac{\\sqrt{2}}{2}',
          },
          {
            explanation: 'Simplificamos en una única fracción:',
            tex: '= \\dfrac{\\sqrt{6}+\\sqrt{2}}{4}',
          },
        ],
      },
      {
        id: 'suma-b3',
        difficulty: 'basico',
        promptText: 'Reconoce la fórmula de la suma y calcula el valor exacto de:',
        promptTex: '\\operatorname{sen}50^\\circ\\cos 40^\\circ + \\cos 50^\\circ\\operatorname{sen}40^\\circ',
        answerType: 'numeric',
        expectedNumeric: 1,
        answerDisplayTex: '1',
        placeholder: 'Escribe un número exacto',
        hint: 'Observa que corresponde al desarrollo de sen(α + β) con α = 50° y β = 40°.',
        solutionSteps: [
          {
            explanation: 'Identificamos la estructura del seno de la suma:',
            tex: '\\operatorname{sen}50^\\circ\\cos 40^\\circ + \\cos 50^\\circ\\operatorname{sen}40^\\circ = \\operatorname{sen}(50^\\circ + 40^\\circ)',
          },
          {
            explanation: 'Evaluamos el seno resultante:',
            tex: '= \\operatorname{sen}(90^\\circ) = 1',
          },
        ],
      },
      {
        id: 'suma-i1',
        difficulty: 'intermedio',
        promptText: 'Calcula el valor exacto de la tangente usando 75° = 45° + 30°:',
        promptTex: '\\operatorname{tg}(75^\\circ)',
        answerType: 'numeric',
        expectedNumeric: 2 + Math.sqrt(3),
        answerDisplayTex: '2 + \\sqrt{3}',
        placeholder: 'Ej.: 2+√3',
        hint: 'Sustituye tg 45° = 1 y tg 30° = √3/3 en la fórmula y racionaliza el denominador.',
        solutionSteps: [
          {
            explanation: 'Aplicamos la fórmula de la tangente de la suma:',
            tex: '\\operatorname{tg}(45^\\circ+30^\\circ) = \\dfrac{1 + \\frac{\\sqrt{3}}{3}}{1 - 1\\cdot\\frac{\\sqrt{3}}{3}} = \\dfrac{3+\\sqrt{3}}{3-\\sqrt{3}}',
          },
          {
            explanation: 'Multiplicamos numerador y denominador por el conjugado (3 + √3):',
            tex: '= \\dfrac{(3+\\sqrt{3})^2}{9-3} = \\dfrac{9 + 6\\sqrt{3} + 3}{6} = \\dfrac{12+6\\sqrt{3}}{6} = 2 + \\sqrt{3}',
          },
        ],
      },
      {
        id: 'suma-i2',
        difficulty: 'intermedio',
        promptText:
          'Sean α y β ángulos del primer cuadrante con sen α = 3/5 y cos β = 12/13. Calcula sen(α + β):',
        promptTex: '\\operatorname{sen}(\\alpha + \\beta)',
        answerType: 'numeric',
        expectedNumeric: 56 / 65,
        answerDisplayTex: '\\dfrac{56}{65}',
        placeholder: 'Ej.: 56/65',
        hint: 'Primero calcula cos α = 4/5 y sen β = 5/13.',
        solutionSteps: [
          {
            explanation: 'Por la relación fundamental en el primer cuadrante:',
            tex: '\\cos\\alpha = \\dfrac{4}{5}, \\qquad \\operatorname{sen}\\beta = \\dfrac{5}{13}',
          },
          {
            explanation: 'Sustituimos en sen(α + β):',
            tex: '\\operatorname{sen}(\\alpha+\\beta) = \\dfrac{3}{5}\\cdot\\dfrac{12}{13} + \\dfrac{4}{5}\\cdot\\dfrac{5}{13} = \\dfrac{36 + 20}{65} = \\dfrac{56}{65}',
          },
        ],
      },
      {
        id: 'suma-i3',
        difficulty: 'intermedio',
        promptText: 'Si tg α = 1/2 y tg β = 1/3, calcula el valor exacto de tg(α + β):',
        promptTex: '\\operatorname{tg}(\\alpha + \\beta)',
        answerType: 'numeric',
        expectedNumeric: 1,
        answerDisplayTex: '1',
        placeholder: 'Escribe la fracción o entero',
        hint: 'Sustituye directamente en (tg α + tg β) / (1 − tg α · tg β).',
        solutionSteps: [
          {
            explanation: 'Sustituimos los datos en la fórmula de la tangente:',
            tex: '\\operatorname{tg}(\\alpha+\\beta) = \\dfrac{\\frac{1}{2}+\\frac{1}{3}}{1 - \\frac{1}{2}\\cdot\\frac{1}{3}} = \\dfrac{\\frac{5}{6}}{1-\\frac{1}{6}} = \\dfrac{\\frac{5}{6}}{\\frac{5}{6}} = 1',
          },
        ],
      },
      {
        id: 'suma-a1',
        difficulty: 'avanzado',
        promptText:
          'Sabiendo que α ∈ II C con sen α = 8/17 y β ∈ IV C con cos β = 4/5, calcula cos(α + β):',
        promptTex: '\\cos(\\alpha + \\beta)',
        answerType: 'numeric',
        expectedNumeric: -36 / 85,
        answerDisplayTex: '-\\dfrac{36}{85}',
        placeholder: 'Ej.: -36/85',
        hint: 'Atención a los signos: en II C el coseno es negativo; en IV C el seno es negativo.',
        solutionSteps: [
          {
            explanation: 'Calculamos las razones que faltan respetando el cuadrante:',
            tex: '\\cos\\alpha = -\\sqrt{1-\\left(\\dfrac{8}{17}\\right)^2} = -\\dfrac{15}{17}, \\qquad \\operatorname{sen}\\beta = -\\sqrt{1-\\left(\\dfrac{4}{5}\\right)^2} = -\\dfrac{3}{5}',
          },
          {
            explanation: 'Aplicamos la fórmula del coseno de la suma:',
            tex: '\\cos(\\alpha+\\beta) = \\left(-\\dfrac{15}{17}\\right)\\left(\\dfrac{4}{5}\\right) - \\left(\\dfrac{8}{17}\\right)\\left(-\\dfrac{3}{5}\\right) = \\dfrac{-60 + 24}{85} = -\\dfrac{36}{85}',
          },
        ],
      },
      {
        id: 'suma-a2',
        difficulty: 'avanzado',
        promptText:
          'Con los mismos datos del ejercicio anterior (α ∈ II C, sen α = 8/17; β ∈ IV C, cos β = 4/5), calcula sen(α + β):',
        promptTex: '\\operatorname{sen}(\\alpha + \\beta)',
        answerType: 'numeric',
        expectedNumeric: 77 / 85,
        answerDisplayTex: '\\dfrac{77}{85}',
        placeholder: 'Ej.: 77/85',
        hint: 'Recuerda: cos α = −15/17 y sen β = −3/5.',
        solutionSteps: [
          {
            explanation: 'Sustituimos en sen(α + β) = sen α cos β + cos α sen β:',
            tex: '\\operatorname{sen}(\\alpha+\\beta) = \\left(\\dfrac{8}{17}\\right)\\left(\\dfrac{4}{5}\\right) + \\left(-\\dfrac{15}{17}\\right)\\left(-\\dfrac{3}{5}\\right)',
          },
          {
            explanation: 'Sumamos las fracciones resultantes:',
            tex: '= \\dfrac{32 + 45}{85} = \\dfrac{77}{85}',
          },
        ],
      },
      {
        id: 'suma-a3',
        difficulty: 'avanzado',
        promptText: 'Calcula el valor exacto de la expresión:',
        promptTex: '\\dfrac{\\operatorname{tg}20^\\circ + \\operatorname{tg}25^\\circ}{1 - \\operatorname{tg}20^\\circ\\operatorname{tg}25^\\circ}',
        answerType: 'numeric',
        expectedNumeric: 1,
        answerDisplayTex: '1',
        placeholder: 'Valor exacto',
        hint: 'Reconoce la fórmula de tg(α + β) con α = 20° y β = 25°.',
        solutionSteps: [
          {
            explanation: 'Compactamos usando la fórmula de la tangente de la suma:',
            tex: '\\dfrac{\\operatorname{tg}20^\\circ + \\operatorname{tg}25^\\circ}{1 - \\operatorname{tg}20^\\circ\\operatorname{tg}25^\\circ} = \\operatorname{tg}(20^\\circ + 25^\\circ) = \\operatorname{tg}(45^\\circ) = 1',
          },
        ],
      },
    ],
  },
  {
    id: 'resta',
    shortTitle: 'Resta de ángulos',
    number: '02',
    title: 'Razones trigonométricas de la resta de dos ángulos',
    subtitle: 'Obtención directa de sen(α − β), cos(α − β) y tg(α − β)',
    summary:
      'Sustituyendo β por −β en las identidades de la suma y aplicando la paridad (cos(−β) = cos β y sen(−β) = −sen β) obtenemos las fórmulas de la diferencia.',
    formulas: [
      {
        label: 'Seno de la resta',
        tex: '\\operatorname{sen}(\\alpha - \\beta) = \\operatorname{sen}\\alpha\\cos\\beta - \\cos\\alpha\\operatorname{sen}\\beta',
      },
      {
        label: 'Coseno de la resta',
        tex: '\\cos(\\alpha - \\beta) = \\cos\\alpha\\cos\\beta + \\operatorname{sen}\\alpha\\operatorname{sen}\\beta',
      },
      {
        label: 'Tangente de la resta',
        tex: '\\operatorname{tg}(\\alpha - \\beta) = \\dfrac{\\operatorname{tg}\\alpha - \\operatorname{tg}\\beta}{1 + \\operatorname{tg}\\alpha\\operatorname{tg}\\beta}',
        note: 'Observa el signo (+) en el denominador.',
      },
    ],
    keyTip:
      'El coseno de la resta suma los productos: cos α cos β + sen α sen β. Es la herramienta clásica para calcular ángulos de 15°.',
    examples: [
      {
        title: 'Cálculo exacto de sen(15°)',
        statementText: 'Expresamos 15° como diferencia de dos ángulos notables: 45° − 30°.',
        statementTex: '\\operatorname{sen}(15^\\circ) = \\operatorname{sen}(45^\\circ - 30^\\circ)',
        steps: [
          {
            explanation: 'Aplicamos la identidad del seno de la diferencia:',
            tex: '\\operatorname{sen}(45^\\circ-30^\\circ) = \\operatorname{sen}45^\\circ\\cos 30^\\circ - \\cos 45^\\circ\\operatorname{sen}30^\\circ',
          },
          {
            explanation: 'Sustituimos los valores conocidos:',
            tex: '= \\dfrac{\\sqrt{2}}{2}\\cdot\\dfrac{\\sqrt{3}}{2} - \\dfrac{\\sqrt{2}}{2}\\cdot\\dfrac{1}{2}',
          },
          {
            explanation: 'Operamos y unificamos el denominador:',
            tex: '= \\dfrac{\\sqrt{6}-\\sqrt{2}}{4}',
          },
        ],
        finalTex: '\\operatorname{sen}(15^\\circ) = \\dfrac{\\sqrt{6}-\\sqrt{2}}{4} \\approx 0{,}2588',
      },
      {
        title: 'Cálculo exacto de tg(15°)',
        statementText: 'Aplicamos la tangente de la resta con α = 45° y β = 30°.',
        statementTex: '\\operatorname{tg}(15^\\circ) = \\operatorname{tg}(45^\\circ - 30^\\circ)',
        steps: [
          {
            explanation: 'Sustituimos tg 45° = 1 y tg 30° = √3/3:',
            tex: '\\operatorname{tg}(45^\\circ-30^\\circ) = \\dfrac{1 - \\frac{\\sqrt{3}}{3}}{1 + 1\\cdot\\frac{\\sqrt{3}}{3}} = \\dfrac{3-\\sqrt{3}}{3+\\sqrt{3}}',
          },
          {
            explanation: 'Racionalizamos multiplicando por el conjugado (3 − √3):',
            tex: '= \\dfrac{(3-\\sqrt{3})^2}{9-3} = \\dfrac{9 - 6\\sqrt{3} + 3}{6} = \\dfrac{12-6\\sqrt{3}}{6} = 2 - \\sqrt{3}',
          },
        ],
        finalTex: '\\operatorname{tg}(15^\\circ) = 2 - \\sqrt{3} \\approx 0{,}2679',
      },
    ],
    exercises: [
      {
        id: 'resta-b1',
        difficulty: 'basico',
        promptText: 'Calcula el valor exacto escribiendo 15° = 45° − 30°:',
        promptTex: '\\cos(15^\\circ)',
        answerType: 'numeric',
        expectedNumeric: (Math.sqrt(6) + Math.sqrt(2)) / 4,
        answerDisplayTex: '\\dfrac{\\sqrt{6}+\\sqrt{2}}{4}',
        placeholder: 'Ej.: (√6+√2)/4',
        hint: 'Recuerda que en cos(α − β) el signo intermedio es positivo (+).',
        solutionSteps: [
          {
            explanation: 'Aplicamos el coseno de la diferencia:',
            tex: '\\cos(45^\\circ-30^\\circ) = \\cos 45^\\circ\\cos 30^\\circ + \\operatorname{sen}45^\\circ\\operatorname{sen}30^\\circ',
          },
          {
            explanation: 'Sustituimos los valores exactos:',
            tex: '= \\dfrac{\\sqrt{2}}{2}\\cdot\\dfrac{\\sqrt{3}}{2} + \\dfrac{\\sqrt{2}}{2}\\cdot\\dfrac{1}{2} = \\dfrac{\\sqrt{6}+\\sqrt{2}}{4}',
          },
        ],
      },
      {
        id: 'resta-b2',
        difficulty: 'basico',
        promptText: 'Simplifica y calcula el valor exacto de:',
        promptTex: '\\cos 70^\\circ\\cos 10^\\circ + \\operatorname{sen}70^\\circ\\operatorname{sen}10^\\circ',
        answerType: 'numeric',
        expectedNumeric: 0.5,
        answerDisplayTex: '\\dfrac{1}{2}',
        placeholder: 'Ej.: 1/2',
        hint: 'Corresponde al desarrollo de cos(70° − 10°).',
        solutionSteps: [
          {
            explanation: 'Agrupamos mediante la fórmula del coseno de la resta:',
            tex: '\\cos 70^\\circ\\cos 10^\\circ + \\operatorname{sen}70^\\circ\\operatorname{sen}10^\\circ = \\cos(70^\\circ - 10^\\circ)',
          },
          {
            explanation: 'Calculamos cos(60°):',
            tex: '= \\cos(60^\\circ) = \\dfrac{1}{2}',
          },
        ],
      },
      {
        id: 'resta-b3',
        difficulty: 'basico',
        promptText: 'Simplifica y calcula el valor exacto de:',
        promptTex: '\\operatorname{sen}80^\\circ\\cos 50^\\circ - \\cos 80^\\circ\\operatorname{sen}50^\\circ',
        answerType: 'numeric',
        expectedNumeric: 0.5,
        answerDisplayTex: '\\dfrac{1}{2}',
        placeholder: 'Ej.: 1/2',
        hint: 'Corresponde a sen(80° − 50°).',
        solutionSteps: [
          {
            explanation: 'Identificamos la fórmula del seno de la diferencia:',
            tex: '\\operatorname{sen}(80^\\circ - 50^\\circ) = \\operatorname{sen}(30^\\circ) = \\dfrac{1}{2}',
          },
        ],
      },
      {
        id: 'resta-i1',
        difficulty: 'intermedio',
        promptText:
          'Sean α y β ángulos del primer cuadrante con cos α = 4/5 y sen β = 5/13. Calcula sen(α − β):',
        promptTex: '\\operatorname{sen}(\\alpha - \\beta)',
        answerType: 'numeric',
        expectedNumeric: 16 / 65,
        answerDisplayTex: '\\dfrac{16}{65}',
        placeholder: 'Ej.: 16/65',
        hint: 'Halla sen α = 3/5 y cos β = 12/13 antes de sustituir.',
        solutionSteps: [
          {
            explanation: 'Calculamos las razones complementarias en I C:',
            tex: '\\operatorname{sen}\\alpha = \\dfrac{3}{5}, \\qquad \\cos\\beta = \\dfrac{12}{13}',
          },
          {
            explanation: 'Aplicamos la fórmula del seno de la resta:',
            tex: '\\operatorname{sen}(\\alpha-\\beta) = \\dfrac{3}{5}\\cdot\\dfrac{12}{13} - \\dfrac{4}{5}\\cdot\\dfrac{5}{13} = \\dfrac{36 - 20}{65} = \\dfrac{16}{65}',
          },
        ],
      },
      {
        id: 'resta-i2',
        difficulty: 'intermedio',
        promptText:
          'Con los mismos ángulos en I C (cos α = 4/5 y sen β = 5/13), calcula cos(α − β):',
        promptTex: '\\cos(\\alpha - \\beta)',
        answerType: 'numeric',
        expectedNumeric: 63 / 65,
        answerDisplayTex: '\\dfrac{63}{65}',
        placeholder: 'Ej.: 63/65',
        hint: 'Usa cos(α − β) = cos α cos β + sen α sen β.',
        solutionSteps: [
          {
            explanation: 'Sustituimos todas las razones:',
            tex: '\\cos(\\alpha-\\beta) = \\dfrac{4}{5}\\cdot\\dfrac{12}{13} + \\dfrac{3}{5}\\cdot\\dfrac{5}{13} = \\dfrac{48 + 15}{65} = \\dfrac{63}{65}',
          },
        ],
      },
      {
        id: 'resta-i3',
        difficulty: 'intermedio',
        promptText: 'Si tg α = 3 y tg β = 1/2, calcula tg(α − β):',
        promptTex: '\\operatorname{tg}(\\alpha - \\beta)',
        answerType: 'numeric',
        expectedNumeric: 1,
        answerDisplayTex: '1',
        placeholder: 'Valor exacto',
        hint: 'Sustituye en (tg α − tg β) / (1 + tg α · tg β).',
        solutionSteps: [
          {
            explanation: 'Aplicamos la fórmula de la tangente de la resta:',
            tex: '\\operatorname{tg}(\\alpha-\\beta) = \\dfrac{3 - \\frac{1}{2}}{1 + 3\\cdot\\frac{1}{2}} = \\dfrac{\\frac{5}{2}}{\\frac{5}{2}} = 1',
          },
        ],
      },
      {
        id: 'resta-a1',
        difficulty: 'avanzado',
        promptText:
          'Sabiendo que α ∈ III C con cos α = −3/5 y β ∈ II C con sen β = 12/13, calcula sen(α − β):',
        promptTex: '\\operatorname{sen}(\\alpha - \\beta)',
        answerType: 'numeric',
        expectedNumeric: 56 / 65,
        answerDisplayTex: '\\dfrac{56}{65}',
        placeholder: 'Ej.: 56/65',
        hint: 'En III C el seno es negativo (−4/5) y en II C el coseno es negativo (−5/13).',
        solutionSteps: [
          {
            explanation: 'Obtenemos sen α y cos β con sus signos por cuadrante:',
            tex: '\\operatorname{sen}\\alpha = -\\dfrac{4}{5}, \\qquad \\cos\\beta = -\\dfrac{5}{13}',
          },
          {
            explanation: 'Sustituimos en el seno de la resta:',
            tex: '\\operatorname{sen}(\\alpha-\\beta) = \\left(-\\dfrac{4}{5}\\right)\\left(-\\dfrac{5}{13}\\right) - \\left(-\\dfrac{3}{5}\\right)\\left(\\dfrac{12}{13}\\right) = \\dfrac{20 + 36}{65} = \\dfrac{56}{65}',
          },
        ],
      },
      {
        id: 'resta-a2',
        difficulty: 'avanzado',
        promptText: 'Calcula el valor exacto de la expresión:',
        promptTex: '\\dfrac{\\operatorname{tg}80^\\circ - \\operatorname{tg}20^\\circ}{1 + \\operatorname{tg}80^\\circ\\operatorname{tg}20^\\circ}',
        answerType: 'numeric',
        expectedNumeric: Math.sqrt(3),
        answerDisplayTex: '\\sqrt{3}',
        placeholder: 'Ej.: √3',
        hint: 'Corresponde a la tangente de una resta de ángulos.',
        solutionSteps: [
          {
            explanation: 'Aplicamos en sentido inverso la fórmula de la tangente de la resta:',
            tex: '\\dfrac{\\operatorname{tg}80^\\circ - \\operatorname{tg}20^\\circ}{1 + \\operatorname{tg}80^\\circ\\operatorname{tg}20^\\circ} = \\operatorname{tg}(80^\\circ - 20^\\circ) = \\operatorname{tg}(60^\\circ) = \\sqrt{3}',
          },
        ],
      },
      {
        id: 'resta-a3',
        difficulty: 'avanzado',
        promptText: 'Calcula el valor exacto de tg(15°) expresado con radical:',
        promptTex: '\\operatorname{tg}(15^\\circ)',
        answerType: 'numeric',
        expectedNumeric: 2 - Math.sqrt(3),
        answerDisplayTex: '2 - \\sqrt{3}',
        placeholder: 'Ej.: 2-√3',
        hint: 'Escribe 15° = 45° − 30° y racionaliza.',
        solutionSteps: [
          {
            explanation: 'Usamos tg(45° − 30°):',
            tex: '\\operatorname{tg}(15^\\circ) = \\dfrac{1 - \\frac{\\sqrt{3}}{3}}{1 + \\frac{\\sqrt{3}}{3}} = \\dfrac{3-\\sqrt{3}}{3+\\sqrt{3}} = \\dfrac{(3-\\sqrt{3})^2}{6} = 2 - \\sqrt{3}',
          },
        ],
      },
    ],
  },
  {
    id: 'doble',
    shortTitle: 'Ángulo doble',
    number: '03',
    title: 'Razones trigonométricas del ángulo doble',
    subtitle: 'Duplicación de ángulos: sen(2α), cos(2α) y tg(2α)',
    summary:
      'Haciendo β = α en las identidades de la suma se obtienen las razones de 2α. El coseno del ángulo doble admite tres formas equivalentes fundamentales para simplificar ecuaciones e integrales.',
    formulas: [
      {
        label: 'Seno del ángulo doble',
        tex: '\\operatorname{sen}(2\\alpha) = 2\\operatorname{sen}\\alpha\\cos\\alpha',
      },
      {
        label: 'Coseno del ángulo doble',
        tex: '\\cos(2\\alpha) = \\cos^2\\alpha - \\operatorname{sen}^2\\alpha = 2\\cos^2\\alpha - 1 = 1 - 2\\operatorname{sen}^2\\alpha',
      },
      {
        label: 'Tangente del ángulo doble',
        tex: '\\operatorname{tg}(2\\alpha) = \\dfrac{2\\operatorname{tg}\\alpha}{1 - \\operatorname{tg}^2\\alpha}',
      },
    ],
    keyTip:
      'Si solo conoces sen α y te piden cos(2α), usa directamente 1 − 2 sen²α: evitas calcular cos α y ahorras pasos.',
    examples: [
      {
        title: 'Razones de 2α en el segundo cuadrante',
        statementText: 'Sabiendo que α ∈ II C y sen α = 4/5, calcula sen(2α), cos(2α) y tg(2α).',
        statementTex: '\\operatorname{sen}\\alpha = \\dfrac{4}{5}, \\quad \\alpha \\in \\text{II C}',
        steps: [
          {
            explanation: 'Hallamos cos α con signo negativo por estar α en el II cuadrante:',
            tex: '\\cos\\alpha = -\\sqrt{1-\\left(\\dfrac{4}{5}\\right)^2} = -\\dfrac{3}{5}',
          },
          {
            explanation: 'Calculamos sen(2α) y cos(2α):',
            tex: '\\operatorname{sen}(2\\alpha) = 2\\left(\\dfrac{4}{5}\\right)\\left(-\\dfrac{3}{5}\\right) = -\\dfrac{24}{25}, \\quad \\cos(2\\alpha) = \\left(-\\dfrac{3}{5}\\right)^2 - \\left(\\dfrac{4}{5}\\right)^2 = -\\dfrac{7}{25}',
          },
          {
            explanation: 'Obtenemos la tangente dividiendo seno entre coseno:',
            tex: '\\operatorname{tg}(2\\alpha) = \\dfrac{-24/25}{-7/25} = \\dfrac{24}{7}',
          },
        ],
        finalTex: '\\operatorname{sen}(2\\alpha)=-\\dfrac{24}{25}, \\quad \\cos(2\\alpha)=-\\dfrac{7}{25}, \\quad \\operatorname{tg}(2\\alpha)=\\dfrac{24}{7}',
      },
      {
        title: 'Truco algebraico con sen α + cos α',
        statementText: 'Si sen α + cos α = 7/5, halla sen(2α) sin calcular α.',
        statementTex: '\\operatorname{sen}\\alpha + \\cos\\alpha = \\dfrac{7}{5}',
        steps: [
          {
            explanation: 'Elevamos al cuadrado ambos miembros de la igualdad:',
            tex: '(\\operatorname{sen}\\alpha + \\cos\\alpha)^2 = \\left(\\dfrac{7}{5}\\right)^2 \\implies \\operatorname{sen}^2\\alpha + 2\\operatorname{sen}\\alpha\\cos\\alpha + \\cos^2\\alpha = \\dfrac{49}{25}',
          },
          {
            explanation: 'Aplicamos sen²α + cos²α = 1 y 2 sen α cos α = sen(2α):',
            tex: '1 + \\operatorname{sen}(2\\alpha) = \\dfrac{49}{25} \\implies \\operatorname{sen}(2\\alpha) = \\dfrac{49}{25} - 1 = \\dfrac{24}{25}',
          },
        ],
        finalTex: '\\operatorname{sen}(2\\alpha) = \\dfrac{24}{25}',
      },
    ],
    exercises: [
      {
        id: 'doble-b1',
        difficulty: 'basico',
        promptText: 'Si α ∈ I C y sen α = 3/5, calcula sen(2α):',
        promptTex: '\\operatorname{sen}(2\\alpha)',
        answerType: 'numeric',
        expectedNumeric: 24 / 25,
        answerDisplayTex: '\\dfrac{24}{25}',
        placeholder: 'Ej.: 24/25',
        hint: 'Primero obtén cos α = 4/5 y aplica sen(2α) = 2 sen α cos α.',
        solutionSteps: [
          {
            explanation: 'En el primer cuadrante cos α = √(1 − 9/25) = 4/5.',
            tex: '\\operatorname{sen}(2\\alpha) = 2\\cdot\\dfrac{3}{5}\\cdot\\dfrac{4}{5} = \\dfrac{24}{25}',
          },
        ],
      },
      {
        id: 'doble-b2',
        difficulty: 'basico',
        promptText: 'Sabiendo que sen α = 3/5, calcula cos(2α):',
        promptTex: '\\cos(2\\alpha)',
        answerType: 'numeric',
        expectedNumeric: 7 / 25,
        answerDisplayTex: '\\dfrac{7}{25}',
        placeholder: 'Ej.: 7/25',
        hint: 'Usa la forma cos(2α) = 1 − 2 sen²α.',
        solutionSteps: [
          {
            explanation: 'Sustituimos directamente en cos(2α) = 1 − 2 sen²α:',
            tex: '\\cos(2\\alpha) = 1 - 2\\left(\\dfrac{3}{5}\\right)^2 = 1 - \\dfrac{18}{25} = \\dfrac{7}{25}',
          },
        ],
      },
      {
        id: 'doble-b3',
        difficulty: 'basico',
        promptText: 'Calcula el valor exacto sin calculadora:',
        promptTex: '2\\operatorname{sen}(15^\\circ)\\cos(15^\\circ)',
        answerType: 'numeric',
        expectedNumeric: 0.5,
        answerDisplayTex: '\\dfrac{1}{2}',
        placeholder: 'Ej.: 1/2',
        hint: 'Reconoce la fórmula de sen(2α) para α = 15°.',
        solutionSteps: [
          {
            explanation: 'Aplicamos sen(2α) = 2 sen α cos α en sentido inverso:',
            tex: '2\\operatorname{sen}(15^\\circ)\\cos(15^\\circ) = \\operatorname{sen}(30^\\circ) = \\dfrac{1}{2}',
          },
        ],
      },
      {
        id: 'doble-i1',
        difficulty: 'intermedio',
        promptText: 'Si tg α = 3/4, calcula tg(2α):',
        promptTex: '\\operatorname{tg}(2\\alpha)',
        answerType: 'numeric',
        expectedNumeric: 24 / 7,
        answerDisplayTex: '\\dfrac{24}{7}',
        placeholder: 'Ej.: 24/7',
        hint: 'Aplica tg(2α) = 2 tg α / (1 − tg²α).',
        solutionSteps: [
          {
            explanation: 'Sustituimos tg α = 3/4 en la fórmula:',
            tex: '\\operatorname{tg}(2\\alpha) = \\dfrac{2\\cdot\\frac{3}{4}}{1 - \\left(\\frac{3}{4}\\right)^2} = \\dfrac{\\frac{3}{2}}{\\frac{7}{16}} = \\dfrac{24}{7}',
          },
        ],
      },
      {
        id: 'doble-i2',
        difficulty: 'intermedio',
        promptText: 'Si α ∈ II C y cos α = −5/13, calcula sen(2α):',
        promptTex: '\\operatorname{sen}(2\\alpha)',
        answerType: 'numeric',
        expectedNumeric: -120 / 169,
        answerDisplayTex: '-\\dfrac{120}{169}',
        placeholder: 'Ej.: -120/169',
        hint: 'En II C el seno es positivo: sen α = 12/13.',
        solutionSteps: [
          {
            explanation: 'Hallamos sen α en el II cuadrante:',
            tex: '\\operatorname{sen}\\alpha = +\\sqrt{1-\\left(-\\dfrac{5}{13}\\right)^2} = \\dfrac{12}{13}',
          },
          {
            explanation: 'Aplicamos sen(2α) = 2 sen α cos α:',
            tex: '\\operatorname{sen}(2\\alpha) = 2\\left(\\dfrac{12}{13}\\right)\\left(-\\dfrac{5}{13}\\right) = -\\dfrac{120}{169}',
          },
        ],
      },
      {
        id: 'doble-i3',
        difficulty: 'intermedio',
        promptText: 'Calcula el valor exacto de:',
        promptTex: '\\cos^2(22{,}5^\\circ) - \\operatorname{sen}^2(22{,}5^\\circ)',
        answerType: 'numeric',
        expectedNumeric: Math.SQRT2 / 2,
        answerDisplayTex: '\\dfrac{\\sqrt{2}}{2}',
        placeholder: 'Ej.: √2/2',
        hint: 'Es el coseno del ángulo doble de 22,5°.',
        solutionSteps: [
          {
            explanation: 'Reconocemos cos²α − sen²α = cos(2α):',
            tex: '\\cos^2(22{,}5^\\circ) - \\operatorname{sen}^2(22{,}5^\\circ) = \\cos(45^\\circ) = \\dfrac{\\sqrt{2}}{2}',
          },
        ],
      },
      {
        id: 'doble-a1',
        difficulty: 'avanzado',
        promptText: 'Sabiendo que α ∈ IV C y tg α = −4/3, calcula cos(2α):',
        promptTex: '\\cos(2\\alpha)',
        answerType: 'numeric',
        expectedNumeric: -7 / 25,
        answerDisplayTex: '-\\dfrac{7}{25}',
        placeholder: 'Ej.: -7/25',
        hint: 'Usa 1 + tg²α = 1/cos²α para hallar cos²α = 9/25 y aplica cos(2α) = 2cos²α − 1.',
        solutionSteps: [
          {
            explanation: 'Calculamos cos²α a partir de la tangente:',
            tex: '\\dfrac{1}{\\cos^2\\alpha} = 1 + \\left(-\\dfrac{4}{3}\\right)^2 = \\dfrac{25}{9} \\implies \\cos^2\\alpha = \\dfrac{9}{25}',
          },
          {
            explanation: 'Sustituimos en cos(2α) = 2cos²α − 1:',
            tex: '\\cos(2\\alpha) = 2\\cdot\\dfrac{9}{25} - 1 = \\dfrac{18}{25} - 1 = -\\dfrac{7}{25}',
          },
        ],
      },
      {
        id: 'doble-a2',
        difficulty: 'avanzado',
        promptText: 'Si sen α − cos α = 1/5, calcula sen(2α):',
        promptTex: '\\operatorname{sen}(2\\alpha)',
        answerType: 'numeric',
        expectedNumeric: 24 / 25,
        answerDisplayTex: '\\dfrac{24}{25}',
        placeholder: 'Ej.: 24/25',
        hint: 'Eleva al cuadrado ambos miembros: (sen α − cos α)² = 1 − sen(2α).',
        solutionSteps: [
          {
            explanation: 'Elevamos al cuadrado la igualdad:',
            tex: '(\\operatorname{sen}\\alpha - \\cos\\alpha)^2 = \\dfrac{1}{25} \\implies 1 - \\operatorname{sen}(2\\alpha) = \\dfrac{1}{25}',
          },
          {
            explanation: 'Despejamos sen(2α):',
            tex: '\\operatorname{sen}(2\\alpha) = 1 - \\dfrac{1}{25} = \\dfrac{24}{25}',
          },
        ],
      },
      {
        id: 'doble-a3',
        difficulty: 'avanzado',
        promptText: 'Calcula el valor exacto de:',
        promptTex: '\\dfrac{2\\operatorname{tg}(15^\\circ)}{1 - \\operatorname{tg}^2(15^\\circ)}',
        answerType: 'numeric',
        expectedNumeric: Math.sqrt(3) / 3,
        answerDisplayTex: '\\dfrac{\\sqrt{3}}{3}',
        placeholder: 'Ej.: √3/3',
        hint: 'Aplica en sentido inverso la fórmula de tg(2α).',
        solutionSteps: [
          {
            explanation: 'Compactamos como tangente del ángulo doble:',
            tex: '\\dfrac{2\\operatorname{tg}(15^\\circ)}{1 - \\operatorname{tg}^2(15^\\circ)} = \\operatorname{tg}(30^\\circ) = \\dfrac{\\sqrt{3}}{3}',
          },
        ],
      },
    ],
  },
  {
    id: 'mitad',
    shortTitle: 'Ángulo mitad',
    number: '04',
    title: 'Razones trigonométricas del ángulo mitad',
    subtitle: 'Bisección de ángulos: sen(α/2), cos(α/2) y tg(α/2) y control del signo',
    summary:
      'Se deducen despejando sen²(α/2) y cos²(α/2) desde cos α = 1 − 2 sen²(α/2) y cos α = 2 cos²(α/2) − 1. El signo ± se decide siempre según el cuadrante en el que cae α/2.',
    formulas: [
      {
        label: 'Seno del ángulo mitad',
        tex: '\\operatorname{sen}\\left(\\dfrac{\\alpha}{2}\\right) = \\pm\\sqrt{\\dfrac{1 - \\cos\\alpha}{2}}',
      },
      {
        label: 'Coseno del ángulo mitad',
        tex: '\\cos\\left(\\dfrac{\\alpha}{2}\\right) = \\pm\\sqrt{\\dfrac{1 + \\cos\\alpha}{2}}',
      },
      {
        label: 'Tangente del ángulo mitad',
        tex: '\\operatorname{tg}\\left(\\dfrac{\\alpha}{2}\\right) = \\pm\\sqrt{\\dfrac{1 - \\cos\\alpha}{1 + \\cos\\alpha}} = \\dfrac{1 - \\cos\\alpha}{\\operatorname{sen}\\alpha}',
        note: 'La última forma racional ya fija automáticamente el signo.',
      },
    ],
    keyTip:
      '¡Atención al cuadrante de α/2! Si α ∈ (180°, 270°), al dividir por 2 resulta α/2 ∈ (90°, 135°), que pertenece al II cuadrante (seno positivo, coseno y tangente negativos).',
    examples: [
      {
        title: 'Ángulo mitad cuando α está en el III cuadrante',
        statementText: 'Sabiendo que α ∈ (180°, 270°) y cos α = −7/25, calcula cos(α/2).',
        statementTex: '\\cos\\alpha = -\\dfrac{7}{25}, \\quad 180^\\circ < \\alpha < 270^\\circ',
        steps: [
          {
            explanation: 'Determinamos el cuadrante de α/2 dividiendo el intervalo entre 2:',
            tex: '90^\\circ < \\dfrac{\\alpha}{2} < 135^\\circ \\implies \\dfrac{\\alpha}{2} \\in \\text{II C} \\implies \\cos\\left(\\dfrac{\\alpha}{2}\\right) < 0',
          },
          {
            explanation: 'Aplicamos la fórmula del coseno del ángulo mitad con signo negativo:',
            tex: '\\cos\\left(\\dfrac{\\alpha}{2}\\right) = -\\sqrt{\\dfrac{1 + \\left(-\\frac{7}{25}\\right)}{2}} = -\\sqrt{\\dfrac{\\frac{18}{25}}{2}} = -\\sqrt{\\dfrac{9}{25}}',
          },
        ],
        finalTex: '\\cos\\left(\\dfrac{\\alpha}{2}\\right) = -\\dfrac{3}{5}',
      },
      {
        title: 'Valor exacto de tg(22,5°)',
        statementText: 'Usamos la forma sin raíz de la tangente del ángulo mitad con α = 45°.',
        statementTex: '\\operatorname{tg}(22{,}5^\\circ) = \\operatorname{tg}\\left(\\dfrac{45^\\circ}{2}\\right)',
        steps: [
          {
            explanation: 'Aplicamos tg(α/2) = (1 − cos α) / sen α:',
            tex: '\\operatorname{tg}(22{,}5^\\circ) = \\dfrac{1 - \\frac{\\sqrt{2}}{2}}{\\frac{\\sqrt{2}}{2}} = \\dfrac{2 - \\sqrt{2}}{\\sqrt{2}}',
          },
          {
            explanation: 'Simplificamos dividiendo cada término entre √2:',
            tex: '= \\dfrac{2}{\\sqrt{2}} - 1 = \\sqrt{2} - 1',
          },
        ],
        finalTex: '\\operatorname{tg}(22{,}5^\\circ) = \\sqrt{2} - 1 \\approx 0{,}4142',
      },
    ],
    exercises: [
      {
        id: 'mitad-b1',
        difficulty: 'basico',
        promptText: 'Si α ∈ (0°, 90°) y cos α = 7/25, calcula sen(α/2):',
        promptTex: '\\operatorname{sen}\\left(\\dfrac{\\alpha}{2}\\right)',
        answerType: 'numeric',
        expectedNumeric: 3 / 5,
        answerDisplayTex: '\\dfrac{3}{5}',
        placeholder: 'Ej.: 3/5',
        hint: 'Como α/2 ∈ (0°, 45°), el signo es positivo. Sustituye en √((1 − cos α)/2).',
        solutionSteps: [
          {
            explanation: 'Aplicamos la fórmula con signo positivo (I C):',
            tex: '\\operatorname{sen}\\left(\\dfrac{\\alpha}{2}\\right) = +\\sqrt{\\dfrac{1 - \\frac{7}{25}}{2}} = \\sqrt{\\dfrac{18}{50}} = \\sqrt{\\dfrac{9}{25}} = \\dfrac{3}{5}',
          },
        ],
      },
      {
        id: 'mitad-b2',
        difficulty: 'basico',
        promptText: 'Si α ∈ (0°, 90°) y cos α = 7/25, calcula cos(α/2):',
        promptTex: '\\cos\\left(\\dfrac{\\alpha}{2}\\right)',
        answerType: 'numeric',
        expectedNumeric: 4 / 5,
        answerDisplayTex: '\\dfrac{4}{5}',
        placeholder: 'Ej.: 4/5',
        hint: 'Sustituye cos α = 7/25 en +√((1 + cos α)/2).',
        solutionSteps: [
          {
            explanation: 'Aplicamos la fórmula del coseno mitad en I C:',
            tex: '\\cos\\left(\\dfrac{\\alpha}{2}\\right) = +\\sqrt{\\dfrac{1 + \\frac{7}{25}}{2}} = \\sqrt{\\dfrac{32}{50}} = \\sqrt{\\dfrac{16}{25}} = \\dfrac{4}{5}',
          },
        ],
      },
      {
        id: 'mitad-b3',
        difficulty: 'basico',
        promptText: 'Si α ∈ (0°, 90°) y cos α = 3/5, calcula tg(α/2):',
        promptTex: '\\operatorname{tg}\\left(\\dfrac{\\alpha}{2}\\right)',
        answerType: 'numeric',
        expectedNumeric: 0.5,
        answerDisplayTex: '\\dfrac{1}{2}',
        placeholder: 'Ej.: 1/2',
        hint: 'Usa √((1 − cos α)/(1 + cos α)) con signo positivo.',
        solutionSteps: [
          {
            explanation: 'Sustituimos cos α = 3/5:',
            tex: '\\operatorname{tg}\\left(\\dfrac{\\alpha}{2}\\right) = +\\sqrt{\\dfrac{1 - \\frac{3}{5}}{1 + \\frac{3}{5}}} = \\sqrt{\\dfrac{\\frac{2}{5}}{\\frac{8}{5}}} = \\sqrt{\\dfrac{1}{4}} = \\dfrac{1}{2}',
          },
        ],
      },
      {
        id: 'mitad-i1',
        difficulty: 'intermedio',
        promptText: 'Sabiendo que α ∈ (180°, 270°) y cos α = −7/25, calcula sen(α/2):',
        promptTex: '\\operatorname{sen}\\left(\\dfrac{\\alpha}{2}\\right)',
        answerType: 'numeric',
        expectedNumeric: 4 / 5,
        answerDisplayTex: '\\dfrac{4}{5}',
        placeholder: 'Ej.: 4/5',
        hint: 'α/2 ∈ (90°, 135°), luego está en II C donde el seno es positivo.',
        solutionSteps: [
          {
            explanation: 'Como 90° < α/2 < 135°, el seno es positivo:',
            tex: '\\operatorname{sen}\\left(\\dfrac{\\alpha}{2}\\right) = +\\sqrt{\\dfrac{1 - \\left(-\\frac{7}{25}\\right)}{2}} = \\sqrt{\\dfrac{32}{50}} = \\dfrac{4}{5}',
          },
        ],
      },
      {
        id: 'mitad-i2',
        difficulty: 'intermedio',
        promptText: 'Sabiendo que α ∈ (180°, 270°) y cos α = −1/8, calcula cos(α/2):',
        promptTex: '\\cos\\left(\\dfrac{\\alpha}{2}\\right)',
        answerType: 'numeric',
        expectedNumeric: -Math.sqrt(7) / 4,
        answerDisplayTex: '-\\dfrac{\\sqrt{7}}{4}',
        placeholder: 'Ej.: -√7/4',
        hint: 'α/2 está en el II cuadrante, así que su coseno es negativo.',
        solutionSteps: [
          {
            explanation: 'Al ser α/2 ∈ (90°, 135°), elegimos el signo negativo:',
            tex: '\\cos\\left(\\dfrac{\\alpha}{2}\\right) = -\\sqrt{\\dfrac{1 - \\frac{1}{8}}{2}} = -\\sqrt{\\dfrac{7}{16}} = -\\dfrac{\\sqrt{7}}{4}',
          },
        ],
      },
      {
        id: 'mitad-i3',
        difficulty: 'intermedio',
        promptText: 'Calcula el valor exacto de sen(22,5°) usando α = 45°:',
        promptTex: '\\operatorname{sen}(22{,}5^\\circ)',
        answerType: 'numeric',
        expectedNumeric: Math.sin(22.5 * (Math.PI / 180)),
        answerDisplayTex: '\\dfrac{\\sqrt{2-\\sqrt{2}}}{2}',
        placeholder: 'Ej.: √(2-√2)/2',
        hint: 'Sustituye cos 45° = √2/2 en √((1 − cos 45°)/2).',
        solutionSteps: [
          {
            explanation: 'Aplicamos la fórmula del seno mitad con α = 45°:',
            tex: '\\operatorname{sen}(22{,}5^\\circ) = \\sqrt{\\dfrac{1 - \\frac{\\sqrt{2}}{2}}{2}} = \\sqrt{\\dfrac{2 - \\sqrt{2}}{4}} = \\dfrac{\\sqrt{2-\\sqrt{2}}}{2}',
          },
        ],
      },
      {
        id: 'mitad-a1',
        difficulty: 'avanzado',
        promptText: 'Si α ∈ (270°, 360°) y sen α = −24/25, calcula tg(α/2):',
        promptTex: '\\operatorname{tg}\\left(\\dfrac{\\alpha}{2}\\right)',
        answerType: 'numeric',
        expectedNumeric: -3 / 4,
        answerDisplayTex: '-\\dfrac{3}{4}',
        placeholder: 'Ej.: -3/4',
        hint: 'En IV C, cos α = +7/25. Como α/2 ∈ (135°, 180°), la tangente es negativa.',
        solutionSteps: [
          {
            explanation: 'Calculamos cos α en el IV cuadrante (positivo):',
            tex: '\\cos\\alpha = +\\sqrt{1 - \\left(-\\dfrac{24}{25}\\right)^2} = \\dfrac{7}{25}',
          },
          {
            explanation: 'Como α/2 ∈ (135°, 180°) (II C), usamos signo negativo (o la fórmula racional):',
            tex: '\\operatorname{tg}\\left(\\dfrac{\\alpha}{2}\\right) = \\dfrac{1 - \\frac{7}{25}}{-\\frac{24}{25}} = \\dfrac{18}{-24} = -\\dfrac{3}{4}',
          },
        ],
      },
      {
        id: 'mitad-a2',
        difficulty: 'avanzado',
        promptText: 'Si α ∈ (90°, 180°) y tg α = −4/3, calcula tg(α/2):',
        promptTex: '\\operatorname{tg}\\left(\\dfrac{\\alpha}{2}\\right)',
        answerType: 'numeric',
        expectedNumeric: 2,
        answerDisplayTex: '2',
        placeholder: 'Valor exacto',
        hint: 'En II C, cos α = −3/5 y α/2 ∈ (45°, 90°) (I C).',
        solutionSteps: [
          {
            explanation: 'De tg α = −4/3 en II C obtenemos cos α = −3/5.',
            tex: '\\cos\\alpha = -\\dfrac{1}{\\sqrt{1 + 16/9}} = -\\dfrac{3}{5}',
          },
          {
            explanation: 'Como α/2 ∈ (45°, 90°), la tangente es positiva:',
            tex: '\\operatorname{tg}\\left(\\dfrac{\\alpha}{2}\\right) = +\\sqrt{\\dfrac{1 - (-3/5)}{1 + (-3/5)}} = \\sqrt{\\dfrac{8/5}{2/5}} = \\sqrt{4} = 2',
          },
        ],
      },
      {
        id: 'mitad-a3',
        difficulty: 'avanzado',
        promptText: 'Calcula el valor exacto de cos(15°) mediante el ángulo mitad de 30°:',
        promptTex: '\\cos(15^\\circ)',
        answerType: 'numeric',
        expectedNumeric: Math.cos(15 * (Math.PI / 180)),
        answerDisplayTex: '\\dfrac{\\sqrt{2+\\sqrt{3}}}{2}',
        placeholder: 'Ej.: √(2+√3)/2',
        hint: 'Usa cos(30°/2) = √((1 + cos 30°)/2) con cos 30° = √3/2.',
        solutionSteps: [
          {
            explanation: 'Sustituimos cos 30° = √3/2:',
            tex: '\\cos(15^\\circ) = \\sqrt{\\dfrac{1 + \\frac{\\sqrt{3}}{2}}{2}} = \\sqrt{\\dfrac{2+\\sqrt{3}}{4}} = \\dfrac{\\sqrt{2+\\sqrt{3}}}{2}',
          },
        ],
      },
    ],
  },
  {
    id: 'identidades',
    shortTitle: 'Identidades',
    number: '05',
    title: 'Identidades trigonométricas',
    subtitle: 'Demostración y simplificación combinando relaciones fundamentales y ángulos compuestos',
    summary:
      'Una identidad trigonométrica es una igualdad válida para todo valor del ángulo donde las expresiones estén definidas. Para demostrarla se suele partir del miembro más complejo y pasarlo todo a senos y cosenos.',
    formulas: [
      {
        label: 'Relación fundamental',
        tex: '\\operatorname{sen}^2 x + \\cos^2 x = 1',
      },
      {
        label: 'Relaciones derivadas',
        tex: '1 + \\operatorname{tg}^2 x = \\dfrac{1}{\\cos^2 x}, \\qquad 1 + \\operatorname{cotg}^2 x = \\dfrac{1}{\\operatorname{sen}^2 x}',
      },
      {
        label: 'Reducción de potencias',
        tex: '\\operatorname{sen}^2 x = \\dfrac{1 - \\cos(2x)}{2}, \\qquad \\cos^2 x = \\dfrac{1 + \\cos(2x)}{2}',
      },
    ],
    keyTip:
      'Estrategia universal: elige el lado más complejo, expresa tangentes y secantes en función de sen x y cos x, busca factores comunes y aplica el ángulo doble.',
    examples: [
      {
        title: 'Demostración de tg x + cotg x = 2 / sen(2x)',
        statementText: 'Partimos del primer miembro y lo transformamos hasta llegar al segundo.',
        statementTex: '\\operatorname{tg} x + \\operatorname{cotg} x = \\dfrac{2}{\\operatorname{sen}(2x)}',
        steps: [
          {
            explanation: 'Expresamos tangente y cotangente en senos y cosenos:',
            tex: '\\operatorname{tg} x + \\operatorname{cotg} x = \\dfrac{\\operatorname{sen} x}{\\cos x} + \\dfrac{\\cos x}{\\operatorname{sen} x}',
          },
          {
            explanation: 'Sumamos las fracciones y aplicamos la relación fundamental:',
            tex: '= \\dfrac{\\operatorname{sen}^2 x + \\cos^2 x}{\\operatorname{sen} x\\cos x} = \\dfrac{1}{\\operatorname{sen} x\\cos x}',
          },
          {
            explanation: 'Multiplicamos numerador y denominador por 2 para formar sen(2x):',
            tex: '= \\dfrac{2}{2\\operatorname{sen} x\\cos x} = \\dfrac{2}{\\operatorname{sen}(2x)}',
          },
        ],
        finalTex: '\\text{Queda demostrada: } \\operatorname{tg} x + \\operatorname{cotg} x \\equiv \\dfrac{2}{\\operatorname{sen}(2x)}',
      },
      {
        title: 'Simplificación mediante el ángulo doble',
        statementText: 'Demuestra la identidad del cociente de (1 − cos 2x) entre sen 2x.',
        statementTex: '\\dfrac{1 - \\cos(2x)}{\\operatorname{sen}(2x)} = \\operatorname{tg} x',
        steps: [
          {
            explanation: 'Sustituimos cos(2x) = 1 − 2 sen²x y sen(2x) = 2 sen x cos x:',
            tex: '\\dfrac{1 - (1 - 2\\operatorname{sen}^2 x)}{2\\operatorname{sen} x\\cos x} = \\dfrac{2\\operatorname{sen}^2 x}{2\\operatorname{sen} x\\cos x}',
          },
          {
            explanation: 'Simplificamos el factor común 2 sen x:',
            tex: '= \\dfrac{\\operatorname{sen} x}{\\cos x} = \\operatorname{tg} x',
          },
        ],
        finalTex: '\\dfrac{1 - \\cos(2x)}{\\operatorname{sen}(2x)} \\equiv \\operatorname{tg} x',
      },
    ],
    exercises: [
      {
        id: 'ident-b1',
        difficulty: 'basico',
        promptText: 'Simplifica al máximo la siguiente expresión en función de x:',
        promptTex: '\\dfrac{\\operatorname{sen}(2x)}{2\\cos x}',
        answerType: 'expression',
        expectedExpr: 'sen(x)',
        forbiddenRawForms: ['sen(2x)/(2cos(x))', 'sin(2x)/(2cos(x))'],
        answerDisplayTex: '\\operatorname{sen} x',
        placeholder: 'Ej.: sen(x)',
        hint: 'Desarrolla sen(2x) = 2 sen x cos x y simplifica.',
        solutionSteps: [
          {
            explanation: 'Sustituimos la fórmula del seno del ángulo doble:',
            tex: '\\dfrac{\\operatorname{sen}(2x)}{2\\cos x} = \\dfrac{2\\operatorname{sen} x\\cos x}{2\\cos x} = \\operatorname{sen} x',
          },
        ],
      },
      {
        id: 'ident-b2',
        difficulty: 'basico',
        promptText: 'Simplifica la siguiente expresión hasta obtener un valor constante:',
        promptTex: '(\\operatorname{sen} x + \\cos x)^2 - \\operatorname{sen}(2x)',
        answerType: 'numeric',
        expectedNumeric: 1,
        answerDisplayTex: '1',
        placeholder: 'Escribe el resultado simplificado',
        hint: 'Desarrolla el cuadrado del binomio y agrupa sen²x + cos²x.',
        solutionSteps: [
          {
            explanation: 'Desarrollamos el cuadrado y sustituimos sen(2x):',
            tex: '(\\operatorname{sen}^2 x + 2\\operatorname{sen} x\\cos x + \\cos^2 x) - 2\\operatorname{sen} x\\cos x = \\operatorname{sen}^2 x + \\cos^2 x = 1',
          },
        ],
      },
      {
        id: 'ident-b3',
        difficulty: 'basico',
        promptText: 'Reduce a una sola razón trigonométrica:',
        promptTex: '\\dfrac{1 - \\cos^2 x}{\\operatorname{sen} x}',
        answerType: 'expression',
        expectedExpr: 'sen(x)',
        forbiddenRawForms: ['(1-cos(x)^2)/sen(x)', '(1-cos^2(x))/sen(x)'],
        answerDisplayTex: '\\operatorname{sen} x',
        placeholder: 'Ej.: sen(x)',
        hint: 'Usa la relación fundamental: 1 − cos²x = sen²x.',
        solutionSteps: [
          {
            explanation: 'Aplicamos sen²x = 1 − cos²x y simplificamos:',
            tex: '\\dfrac{1 - \\cos^2 x}{\\operatorname{sen} x} = \\dfrac{\\operatorname{sen}^2 x}{\\operatorname{sen} x} = \\operatorname{sen} x',
          },
        ],
      },
      {
        id: 'ident-i1',
        difficulty: 'intermedio',
        promptText: 'Simplifica a una única razón trigonométrica de x:',
        promptTex: '\\dfrac{1 + \\cos(2x)}{2\\cos x}',
        answerType: 'expression',
        expectedExpr: 'cos(x)',
        forbiddenRawForms: ['(1+cos(2x))/(2cos(x))'],
        answerDisplayTex: '\\cos x',
        placeholder: 'Ej.: cos(x)',
        hint: 'Sustituye cos(2x) por 2 cos²x − 1.',
        solutionSteps: [
          {
            explanation: 'Usamos cos(2x) = 2cos²x − 1 para cancelar el 1:',
            tex: '\\dfrac{1 + (2\\cos^2 x - 1)}{2\\cos x} = \\dfrac{2\\cos^2 x}{2\\cos x} = \\cos x',
          },
        ],
      },
      {
        id: 'ident-i2',
        difficulty: 'intermedio',
        promptText: 'Simplifica a una única razón trigonométrica de x:',
        promptTex: '\\dfrac{1 - \\cos(2x)}{\\operatorname{sen}(2x)}',
        answerType: 'expression',
        expectedExpr: 'tg(x)',
        forbiddenRawForms: ['(1-cos(2x))/sen(2x)', '(1-cos(2x))/sin(2x)'],
        answerDisplayTex: '\\operatorname{tg} x',
        placeholder: 'Ej.: tg(x)',
        hint: 'Usa 1 − cos(2x) = 2 sen²x y sen(2x) = 2 sen x cos x.',
        solutionSteps: [
          {
            explanation: 'Sustituimos numerador y denominador con ángulo doble:',
            tex: '\\dfrac{2\\operatorname{sen}^2 x}{2\\operatorname{sen} x\\cos x} = \\dfrac{\\operatorname{sen} x}{\\cos x} = \\operatorname{tg} x',
          },
        ],
      },
      {
        id: 'ident-i3',
        difficulty: 'intermedio',
        promptText: 'Simplifica a una única razón de ángulo doble:',
        promptTex: '\\cos^4 x - \\operatorname{sen}^4 x',
        answerType: 'expression',
        expectedExpr: 'cos(2x)',
        forbiddenRawForms: ['cos^4(x)-sen^4(x)', 'cos(x)^4-sen(x)^4'],
        answerDisplayTex: '\\cos(2x)',
        placeholder: 'Ej.: cos(2x)',
        hint: 'Factoriza como diferencia de cuadrados: (a² + b²)(a² − b²).',
        solutionSteps: [
          {
            explanation: 'Factorizamos como diferencia de cuadrados:',
            tex: '\\cos^4 x - \\operatorname{sen}^4 x = (\\cos^2 x + \\operatorname{sen}^2 x)(\\cos^2 x - \\operatorname{sen}^2 x)',
          },
          {
            explanation: 'El primer factor vale 1 y el segundo es cos(2x):',
            tex: '= 1 \\cdot \\cos(2x) = \\cos(2x)',
          },
        ],
      },
      {
        id: 'ident-a1',
        difficulty: 'avanzado',
        promptText: 'Simplifica esta expresión clásica a una sola razón de ángulo doble:',
        promptTex: '\\dfrac{2\\operatorname{tg} x}{1 + \\operatorname{tg}^2 x}',
        answerType: 'expression',
        expectedExpr: 'sen(2x)',
        forbiddenRawForms: ['2tg(x)/(1+tg^2(x))', '2tan(x)/(1+tan^2(x))'],
        answerDisplayTex: '\\operatorname{sen}(2x)',
        placeholder: 'Ej.: sen(2x)',
        hint: 'Recuerda que 1 + tg²x = 1 / cos²x.',
        solutionSteps: [
          {
            explanation: 'Sustituimos tg x = sen x / cos x y 1 + tg²x = 1/cos²x:',
            tex: '\\dfrac{2\\frac{\\operatorname{sen} x}{\\cos x}}{\\frac{1}{\\cos^2 x}} = 2\\dfrac{\\operatorname{sen} x}{\\cos x}\\cdot\\cos^2 x',
          },
          {
            explanation: 'Simplificamos y reconocemos el ángulo doble:',
            tex: '= 2\\operatorname{sen} x\\cos x = \\operatorname{sen}(2x)',
          },
        ],
      },
      {
        id: 'ident-a2',
        difficulty: 'avanzado',
        promptText: 'Expresa en forma simplificada usando suma y resta de ángulos (3x = 2x + x, x = 2x − x):',
        promptTex: '\\dfrac{\\operatorname{sen}(3x) + \\operatorname{sen}(x)}{2\\cos x}',
        answerType: 'expression',
        expectedExpr: 'sen(2x)',
        forbiddenRawForms: ['(sen(3x)+sen(x))/(2cos(x))'],
        answerDisplayTex: '\\operatorname{sen}(2x)',
        placeholder: 'Ej.: sen(2x)',
        hint: 'Escribe sen(2x+x) + sen(2x−x) y cancela los términos cruzados.',
        solutionSteps: [
          {
            explanation: 'Desarrollamos sen(2x + x) y sen(2x − x):',
            tex: '\\operatorname{sen}(2x+x) + \\operatorname{sen}(2x-x) = 2\\operatorname{sen}(2x)\\cos x',
          },
          {
            explanation: 'Dividimos entre 2 cos x:',
            tex: '\\dfrac{2\\operatorname{sen}(2x)\\cos x}{2\\cos x} = \\operatorname{sen}(2x)',
          },
        ],
      },
      {
        id: 'ident-a3',
        difficulty: 'avanzado',
        promptText: 'Simplifica a una sola razón trigonométrica de 2x:',
        promptTex: '\\dfrac{1 - \\operatorname{tg}^2 x}{1 + \\operatorname{tg}^2 x}',
        answerType: 'expression',
        expectedExpr: 'cos(2x)',
        forbiddenRawForms: ['(1-tg^2(x))/(1+tg^2(x))', '(1-tan^2(x))/(1+tan^2(x))'],
        answerDisplayTex: '\\cos(2x)',
        placeholder: 'Ej.: cos(2x)',
        hint: 'Multiplica numerador y denominador por cos²x.',
        solutionSteps: [
          {
            explanation: 'Expresamos todo en senos y cosenos multiplicando por cos²x:',
            tex: '\\dfrac{\\cos^2 x - \\operatorname{sen}^2 x}{\\cos^2 x + \\operatorname{sen}^2 x} = \\dfrac{\\cos(2x)}{1} = \\cos(2x)',
          },
        ],
      },
    ],
  },
  {
    id: 'ecuaciones',
    shortTitle: 'Ecuaciones',
    number: '06',
    title: 'Ecuaciones trigonométricas',
    subtitle: 'Transformación mediante identidades y despeje con funciones arco (arcsen, arccos, arctg)',
    summary:
      'Para resolver una ecuación trigonométrica buscamos expresarla en términos de una única razón y un mismo ángulo usando las identidades previas. Después aplicamos las funciones arco y hallamos todas las soluciones en la circunferencia goniométrica.',
    formulas: [
      {
        label: 'Ecuación en seno',
        tex: '\\operatorname{sen} x = a \\implies \\begin{cases} x_1 = \\operatorname{arcsen}(a) + 360^\\circ k \\\\ x_2 = 180^\\circ - \\operatorname{arcsen}(a) + 360^\\circ k \\end{cases}',
      },
      {
        label: 'Ecuación en coseno',
        tex: '\\cos x = a \\implies \\begin{cases} x_1 = \\arccos(a) + 360^\\circ k \\\\ x_2 = 360^\\circ - \\arccos(a) + 360^\\circ k \\end{cases}',
      },
      {
        label: 'Ecuación en tangente',
        tex: '\\operatorname{tg} x = a \\implies x = \\operatorname{arctg}(a) + 180^\\circ k \\quad (k \\in \\mathbb{Z})',
      },
    ],
    keyTip:
      'Cuando aparece sen(2x) o cos(2x) junto a sen x o cos x, sustituye el ángulo doble para obtener un polinomio factorizable. Recuerda comprobar si aparecen ángulos suplementarios u opuestos en [0°, 360°).',
    examples: [
      {
        title: 'Ecuación con ángulo doble por factorización',
        statementText: 'Resuelve en el intervalo [0°, 360°):',
        statementTex: '\\operatorname{sen}(2x) - \\operatorname{sen} x = 0',
        steps: [
          {
            explanation: 'Sustituimos sen(2x) = 2 sen x cos x y sacamos factor común:',
            tex: '2\\operatorname{sen} x\\cos x - \\operatorname{sen} x = 0 \\implies \\operatorname{sen} x\\,(2\\cos x - 1) = 0',
          },
          {
            explanation: 'Igualamos cada factor a cero y aplicamos arcsen y arccos:',
            tex: '\\operatorname{sen} x = 0 \\implies x = 0^\\circ, 180^\\circ',
          },
          {
            explanation: 'Resolvemos el segundo factor:',
            tex: '\\cos x = \\dfrac{1}{2} \\implies x = \\arccos\\left(\\dfrac{1}{2}\\right) = 60^\\circ \\quad \\text{y} \\quad x = 360^\\circ - 60^\\circ = 300^\\circ',
          },
        ],
        finalTex: 'x \\in \\{0^\\circ,\\; 60^\\circ,\\; 180^\\circ,\\; 300^\\circ\\}',
      },
      {
        title: 'Ecuación cuadrática transformando cos(2x)',
        statementText: 'Resuelve en [0°, 360°):',
        statementTex: '\\cos(2x) + \\operatorname{sen} x = 1',
        steps: [
          {
            explanation: 'Expresamos cos(2x) en función de sen x usando cos(2x) = 1 − 2 sen²x:',
            tex: '(1 - 2\\operatorname{sen}^2 x) + \\operatorname{sen} x = 1 \\implies -2\\operatorname{sen}^2 x + \\operatorname{sen} x = 0',
          },
          {
            explanation: 'Sacamos factor común sen x:',
            tex: '\\operatorname{sen} x\\,(1 - 2\\operatorname{sen} x) = 0',
          },
          {
            explanation: 'Hallamos todas las soluciones en una vuelta completa:',
            tex: '\\operatorname{sen} x = 0 \\Rightarrow x = 0^\\circ, 180^\\circ; \\qquad \\operatorname{sen} x = \\dfrac{1}{2} \\Rightarrow x = 30^\\circ, 150^\\circ',
          },
        ],
        finalTex: 'x \\in \\{0^\\circ,\\; 30^\\circ,\\; 150^\\circ,\\; 180^\\circ\\}',
      },
    ],
    exercises: [
      {
        id: 'ec-b1',
        difficulty: 'basico',
        promptText: 'Resuelve en el intervalo [0°, 360°) (escribe las soluciones separadas por comas):',
        promptTex: '2\\operatorname{sen} x - 1 = 0',
        answerType: 'angleSet',
        expectedAngles: [30, 150],
        answerDisplayTex: '30^\\circ,\\; 150^\\circ',
        placeholder: 'Ej.: 30°, 150°',
        hint: 'Despeja sen x = 1/2 y busca los dos cuadrantes donde el seno es positivo.',
        solutionSteps: [
          {
            explanation: 'Despejamos sen x y aplicamos la función arcsen:',
            tex: '\\operatorname{sen} x = \\dfrac{1}{2} \\implies x_1 = \\operatorname{arcsen}\\left(\\dfrac{1}{2}\\right) = 30^\\circ',
          },
          {
            explanation: 'Añadimos el ángulo suplementario en el II cuadrante:',
            tex: 'x_2 = 180^\\circ - 30^\\circ = 150^\\circ',
          },
        ],
      },
      {
        id: 'ec-b2',
        difficulty: 'basico',
        promptText: 'Resuelve en el intervalo [0°, 360°):',
        promptTex: '2\\cos x + \\sqrt{2} = 0',
        answerType: 'angleSet',
        expectedAngles: [135, 225],
        answerDisplayTex: '135^\\circ,\\; 225^\\circ',
        placeholder: 'Ej.: 135°, 225°',
        hint: 'Despeja cos x = −√2/2; el coseno es negativo en II y III cuadrante.',
        solutionSteps: [
          {
            explanation: 'Despejamos cos x y aplicamos arccos:',
            tex: '\\cos x = -\\dfrac{\\sqrt{2}}{2} \\implies x_1 = \\arccos\\left(-\\dfrac{\\sqrt{2}}{2}\\right) = 135^\\circ',
          },
          {
            explanation: 'La segunda solución es el simétrico respecto al eje X:',
            tex: 'x_2 = 360^\\circ - 135^\\circ = 225^\\circ',
          },
        ],
      },
      {
        id: 'ec-b3',
        difficulty: 'basico',
        promptText: 'Resuelve en el intervalo [0°, 360°):',
        promptTex: '\\operatorname{tg} x - \\sqrt{3} = 0',
        answerType: 'angleSet',
        expectedAngles: [60, 240],
        answerDisplayTex: '60^\\circ,\\; 240^\\circ',
        placeholder: 'Ej.: 60°, 240°',
        hint: 'Recuerda que el periodo de la tangente es 180°.',
        solutionSteps: [
          {
            explanation: 'Aplicamos arctg(√3) y sumamos 180°:',
            tex: 'x_1 = \\operatorname{arctg}(\\sqrt{3}) = 60^\\circ, \\qquad x_2 = 60^\\circ + 180^\\circ = 240^\\circ',
          },
        ],
      },
      {
        id: 'ec-i1',
        difficulty: 'intermedio',
        promptText: 'Resuelve en [0°, 360°) transformando el ángulo doble:',
        promptTex: '\\operatorname{sen}(2x) = \\operatorname{sen} x',
        answerType: 'angleSet',
        expectedAngles: [0, 60, 180, 300],
        answerDisplayTex: '0^\\circ,\\; 60^\\circ,\\; 180^\\circ,\\; 300^\\circ',
        placeholder: 'Ej.: 0°, 60°, 180°, 300°',
        hint: 'No dividas por sen x (perderías soluciones); saca factor común sen x.',
        solutionSteps: [
          {
            explanation: 'Pasamos todo a un miembro y factorizamos:',
            tex: '2\\operatorname{sen} x\\cos x - \\operatorname{sen} x = 0 \\implies \\operatorname{sen} x(2\\cos x - 1) = 0',
          },
          {
            explanation: 'Resolvemos cada factor en [0°, 360°):',
            tex: '\\operatorname{sen} x = 0 \\Rightarrow 0^\\circ, 180^\\circ; \\qquad \\cos x = \\dfrac{1}{2} \\Rightarrow 60^\\circ, 300^\\circ',
          },
        ],
      },
      {
        id: 'ec-i2',
        difficulty: 'intermedio',
        promptText: 'Resuelve la ecuación de segundo grado en [0°, 360°):',
        promptTex: '2\\cos^2 x - \\cos x - 1 = 0',
        answerType: 'angleSet',
        expectedAngles: [0, 120, 240],
        answerDisplayTex: '0^\\circ,\\; 120^\\circ,\\; 240^\\circ',
        placeholder: 'Ej.: 0°, 120°, 240°',
        hint: 'Haz el cambio t = cos x y resuelve 2t² − t − 1 = 0.',
        solutionSteps: [
          {
            explanation: 'Resolvemos la cuadrática en t = cos x:',
            tex: 't = \\dfrac{1 \\pm \\sqrt{1 + 8}}{4} = \\dfrac{1 \\pm 3}{4} \\implies t_1 = 1,\\; t_2 = -\\dfrac{1}{2}',
          },
          {
            explanation: 'Deshacemos el cambio con arccos:',
            tex: '\\cos x = 1 \\Rightarrow x = 0^\\circ; \\qquad \\cos x = -\\dfrac{1}{2} \\Rightarrow x = 120^\\circ, 240^\\circ',
          },
        ],
      },
      {
        id: 'ec-i3',
        difficulty: 'intermedio',
        promptText: 'Resuelve en [0°, 360°) usando la relación entre seno y coseno:',
        promptTex: '\\operatorname{sen} x + \\sqrt{3}\\cos x = 0',
        answerType: 'angleSet',
        expectedAngles: [120, 300],
        answerDisplayTex: '120^\\circ,\\; 300^\\circ',
        placeholder: 'Ej.: 120°, 300°',
        hint: 'Divide ambos miembros por cos x (comprobando que cos x ≠ 0) para obtener tg x.',
        solutionSteps: [
          {
            explanation: 'Despejamos y dividimos por cos x:',
            tex: '\\operatorname{sen} x = -\\sqrt{3}\\cos x \\implies \\operatorname{tg} x = -\\sqrt{3}',
          },
          {
            explanation: 'Hallamos las soluciones en II y IV cuadrante:',
            tex: 'x_1 = 120^\\circ, \\qquad x_2 = 120^\\circ + 180^\\circ = 300^\\circ',
          },
        ],
      },
      {
        id: 'ec-a1',
        difficulty: 'avanzado',
        promptText: 'Resuelve en [0°, 360°) (recuerda buscar 2x en [0°, 720°)):',
        promptTex: '\\operatorname{sen}(2x) = \\dfrac{\\sqrt{3}}{2}',
        answerType: 'angleSet',
        expectedAngles: [30, 60, 210, 240],
        answerDisplayTex: '30^\\circ,\\; 60^\\circ,\\; 210^\\circ,\\; 240^\\circ',
        placeholder: 'Ej.: 30°, 60°, 210°, 240°',
        hint: 'Escribe 2x = 60° + 360°k y 2x = 120° + 360°k; después divide todo entre 2.',
        solutionSteps: [
          {
            explanation: 'Hallamos las familias generales para 2x:',
            tex: '2x = 60^\\circ + 360^\\circ k \\implies x = 30^\\circ + 180^\\circ k \\quad (k=0,1 \\Rightarrow 30^\\circ, 210^\\circ)',
          },
          {
            explanation: 'Segunda familia (ángulo suplementario):',
            tex: '2x = 120^\\circ + 360^\\circ k \\implies x = 60^\\circ + 180^\\circ k \\quad (k=0,1 \\Rightarrow 60^\\circ, 240^\\circ)',
          },
        ],
      },
      {
        id: 'ec-a2',
        difficulty: 'avanzado',
        promptText: 'Transforma mediante la identidad fundamental y resuelve en [0°, 360°):',
        promptTex: '2\\operatorname{sen}^2 x + 3\\cos x - 3 = 0',
        answerType: 'angleSet',
        expectedAngles: [0, 60, 300],
        answerDisplayTex: '0^\\circ,\\; 60^\\circ,\\; 300^\\circ',
        placeholder: 'Ej.: 0°, 60°, 300°',
        hint: 'Sustituye sen²x = 1 − cos²x para dejar toda la ecuación en cos x.',
        solutionSteps: [
          {
            explanation: 'Sustituimos sen²x = 1 − cos²x y ordenamos:',
            tex: '2(1 - \\cos^2 x) + 3\\cos x - 3 = 0 \\implies 2\\cos^2 x - 3\\cos x + 1 = 0',
          },
          {
            explanation: 'Factorizamos (2 cos x − 1)(cos x − 1) = 0:',
            tex: '\\cos x = 1 \\Rightarrow x = 0^\\circ; \\qquad \\cos x = \\dfrac{1}{2} \\Rightarrow x = 60^\\circ, 300^\\circ',
          },
        ],
      },
      {
        id: 'ec-a3',
        difficulty: 'avanzado',
        promptText: 'Resuelve en [0°, 360°) usando la fórmula de cos(2x):',
        promptTex: '\\cos(2x) + \\operatorname{sen} x = 1',
        answerType: 'angleSet',
        expectedAngles: [0, 30, 150, 180],
        answerDisplayTex: '0^\\circ,\\; 30^\\circ,\\; 150^\\circ,\\; 180^\\circ',
        placeholder: 'Ej.: 0°, 30°, 150°, 180°',
        hint: 'Sustituye cos(2x) = 1 − 2 sen²x y saca factor común sen x.',
        solutionSteps: [
          {
            explanation: 'Reemplazamos cos(2x) = 1 − 2 sen²x:',
            tex: '1 - 2\\operatorname{sen}^2 x + \\operatorname{sen} x = 1 \\implies \\operatorname{sen} x(1 - 2\\operatorname{sen} x) = 0',
          },
          {
            explanation: 'Obtenemos todas las soluciones en una vuelta:',
            tex: '\\operatorname{sen} x = 0 \\Rightarrow 0^\\circ, 180^\\circ; \\qquad \\operatorname{sen} x = \\dfrac{1}{2} \\Rightarrow 30^\\circ, 150^\\circ',
          },
        ],
      },
    ],
  },
];
