// Study Pocket class notes. SAMPLE CONTENT: replaced with his real notes once they arrive.
// Each topic: id, subject, title, body (simple markdown: #, ##, -, **bold**), points (key points, used for
// the summary check, study cards and fact reminders).
window.STUDY_DATA = {
  version: 1,
  subjects: [
    { id: 'bio', name: 'Biology', colour: '#0F7B6C' },
    { id: 'math', name: 'Maths', colour: '#3A5BA0' },
    { id: 'hist', name: 'Caribbean History', colour: '#C2553F' }
  ],
  exams: [
    { subject: 'bio', label: 'Biology Paper 1', date: '2027-01-12' },
    { subject: 'math', label: 'Maths Paper 2', date: '2027-01-15' },
    { subject: 'hist', label: 'Caribbean History', date: '2027-01-19' }
  ],
  topics: [
    {
      id: 'bio-photosynthesis', subject: 'bio', unit: 'Plants', title: 'Photosynthesis',
      body: `# Photosynthesis
Plants make their own food (glucose) using light energy.

## The word equation
**carbon dioxide + water → glucose + oxygen** (light energy, absorbed by chlorophyll)

## Where it happens
- In the **chloroplasts**, mostly in the palisade cells of the leaf.
- **Chlorophyll** is the green pigment that absorbs light.

## What affects the rate
- **Light intensity**: more light, faster rate, until something else runs out.
- **Carbon dioxide** concentration.
- **Temperature**: enzymes work faster when warm, but are damaged if it gets too hot.

## What the plant does with glucose
- Respiration for energy.
- Stored as **starch**.
- Made into cellulose for cell walls.`,
      points: [
        'Photosynthesis: carbon dioxide + water → glucose + oxygen, using light energy.',
        'It happens in the chloroplasts, mostly in palisade cells.',
        'Chlorophyll is the green pigment that absorbs light.',
        'Light, carbon dioxide and temperature all limit the rate.',
        'Too much heat damages the enzymes and slows photosynthesis.',
        'Plants store glucose as starch.'
      ]
    },
    {
      id: 'bio-cells', subject: 'bio', unit: 'Cells', title: 'Plant and animal cells',
      body: `# Plant and animal cells

## Found in both
- **Nucleus**: controls the cell and holds the DNA.
- **Cell membrane**: controls what goes in and out.
- **Cytoplasm**: where most chemical reactions happen.
- **Mitochondria**: where respiration releases energy.

## Only in plant cells
- **Cell wall** made of cellulose, for support.
- **Chloroplasts** for photosynthesis.
- A large permanent **vacuole** filled with cell sap.`,
      points: [
        'The nucleus controls the cell and contains DNA.',
        'The cell membrane controls what enters and leaves the cell.',
        'Mitochondria are where respiration releases energy.',
        'Only plant cells have a cellulose cell wall, chloroplasts and a large vacuole.'
      ]
    },
    {
      id: 'math-quadratics', subject: 'math', unit: 'Algebra', title: 'Solving quadratics',
      body: `# Solving quadratics
A quadratic looks like **ax² + bx + c = 0**.

## Three ways to solve
- **Factorise**: find two numbers that multiply to c and add to b.
- **Quadratic formula**: x = (−b ± √(b² − 4ac)) ÷ 2a
- **Complete the square**: write it as (x + p)² + q = 0.

## The discriminant (b² − 4ac)
- More than 0: two answers.
- Equal to 0: one answer.
- Less than 0: no real answers.`,
      points: [
        'A quadratic has the form ax² + bx + c = 0.',
        'To factorise, find two numbers that multiply to c and add to b.',
        'Quadratic formula: x = (−b ± √(b² − 4ac)) ÷ 2a.',
        'If b² − 4ac is less than 0 there are no real answers.'
      ]
    },
    {
      id: 'hist-emancipation', subject: 'hist', unit: 'Freedom', title: 'Emancipation in the British Caribbean',
      body: `# Emancipation in the British Caribbean

## Key dates
- **1807**: the British slave trade is abolished.
- **1 August 1834**: the Abolition Act takes effect and apprenticeship begins.
- **1838**: apprenticeship ends early and full freedom follows.

## Why apprenticeship failed
- Planters kept treating apprentices like enslaved people.
- Long hours, harsh punishments and little pay.
- Pressure from abolitionists in Britain.

## After 1838
- Many freed people left the estates and set up **free villages**.
- Planters brought in indentured workers to replace lost labour.`,
      points: [
        'The British slave trade was abolished in 1807.',
        'Apprenticeship began on 1 August 1834.',
        'Apprenticeship ended early in 1838, bringing full freedom.',
        'Many freed people left the estates to set up free villages.',
        'Planters brought in indentured workers after emancipation.'
      ]
    }
  ],
  // Extra facts for reminders (key points above are used too).
  facts: [
    'Study tip: reading then writing a summary from memory beats re-reading three times.',
    'Study tip: short sessions spread over days stick better than one long night.'
  ]
};
