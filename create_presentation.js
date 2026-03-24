const pptxgen = require('pptxgenjs');
const {
  imageSizingCrop,
  imageSizingContain,
  calcTextBox,
  codeToRuns,
  warnIfSlideHasOverlaps,
  warnIfSlideElementsOutOfBounds,
  safeOuterShadow
} = require('/home/oai/skills/slides/pptxgenjs_helpers');

const pptx = new pptxgen();
pptx.layout = 'LAYOUT_WIDE';
pptx.author = 'OpenAI';
pptx.company = 'OpenAI';
pptx.subject = 'Détection de fraude transactionnelle';
pptx.title = 'Détection de fraude transactionnelle';
pptx.lang = 'fr-FR';
tpptx = pptx;
pptx.theme = {
  headFontFace: 'Aptos Display',
  bodyFontFace: 'Aptos',
  lang: 'fr-FR'
};
pptx.defineSlideMaster({
  title: 'MASTER',
  background: { color: '071524' },
  objects: [
    { rect: { x: 0, y: 0, w: 13.333, h: 7.5, line: { color: '071524', transparency: 100 }, fill: { color: '071524' } } },
    { rect: { x: 0.42, y: 0.28, w: 12.5, h: 0.02, line: { color: '19C4FF', transparency: 35 } } },
    { rect: { x: 0.42, y: 7.18, w: 12.5, h: 0.02, line: { color: '19C4FF', transparency: 55 } } },
  ],
  slideNumber: { x: 12.65, y: 7.04, w: 0.35, h: 0.2, fontFace: 'Aptos', fontSize: 10, color: '9CC6DB', align: 'right' }
});

const C = {
  bg: '071524',
  panel: '10273B',
  panel2: '0D1F31',
  accent: '19C4FF',
  accent2: '00E0A4',
  text: 'F5FAFF',
  muted: 'A7C4D8',
  red: 'FF5A68',
  gold: 'FDBA3B',
  white: 'FFFFFF',
  softLine: '1A3B54'
};

const hero = '/mnt/data/wide_cinematic_digital_illustration_on_a_dark_navy.png';
const classDist = '/mnt/data/Projet_Detection_Fraude_Transactionnelle/assets/class_distribution.png';
const prCurve = '/mnt/data/Projet_Detection_Fraude_Transactionnelle/assets/precision_recall_curve.png';
const cmImg = '/mnt/data/Projet_Detection_Fraude_Transactionnelle/assets/confusion_matrix.png';
const fiImg = '/mnt/data/Projet_Detection_Fraude_Transactionnelle/assets/feature_importance.png';
const modelComp = '/mnt/data/Projet_Detection_Fraude_Transactionnelle/assets/model_comparison.png';

function addTitle(slide, title, subtitle='') {
  slide.addText(title, { x: 0.68, y: 0.55, w: 7.0, h: 0.45, fontFace: 'Aptos Display', fontSize: 25, bold: true, color: C.text, margin: 0 });
  if (subtitle) slide.addText(subtitle, { x: 0.68, y: 1.0, w: 7.2, h: 0.26, fontSize: 11, color: C.muted, margin: 0 });
}

function addPanel(slide, x, y, w, h, fill='10273B') {
  slide.addShape(pptx.ShapeType.roundRect, { x, y, w, h, rectRadius: 0.08, line: { color: fill, transparency: 100 }, fill: { color: fill }, shadow: safeOuterShadow('000000', 0.15, 45, 1, 1) });
}

function addBulletList(slide, items, x, y, w, h, fontSize=17, color=C.text, bulletColor=C.accent) {
  const runs = [];
  items.forEach((item, idx) => {
    runs.push({ text: item, options: { bullet: { indent: fontSize*0.9 }, hanging: 2.5, breakLine: idx < items.length-1, color } });
  });
  slide.addText(runs, { x, y, w, h, fontSize, color, margin: 0.05, paraSpaceAfterPt: 7, valign: 'top' });
}

// Slide 1
{
  const slide = pptx.addSlide('MASTER');
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 13.333, h: 7.5, line: { color: '071524', transparency: 100 }, fill: { color: '071524' } });
  slide.addImage({ path: hero, ...imageSizingCrop(hero, 6.7, 0.45, 5.95, 6.6) });
  slide.addText('Détection de fraude\ntransactionnelle', { x: 0.72, y: 1.02, w: 5.7, h: 1.7, fontFace: 'Aptos Display', fontSize: 29, bold: true, color: C.text, margin: 0 });
  slide.addText('Projet final - Machine Learning Model Deployment', { x: 0.74, y: 2.8, w: 4.8, h: 0.3, fontSize: 15, color: C.muted, margin: 0 });
  slide.addShape(pptx.ShapeType.line, { x: 0.74, y: 3.26, w: 1.85, h: 0, line: { color: C.accent, width: 2.5 } });
  slide.addText('API de scoring - Docker - déploiement en ligne', { x: 0.74, y: 3.52, w: 4.6, h: 0.3, fontSize: 15, color: C.text, margin: 0 });
  slide.addText('Service IA complet pour détecter les transactions suspectes avec FastAPI, scikit-learn et Docker.', { x: 0.74, y: 4.1, w: 4.9, h: 0.8, fontSize: 17, color: C.text, margin: 0, breakLine: false });
  slide.addText('Équipe: ........................................\nEncadrante: Dr. Yosra Hajjaji\nAnnée: 2025/2026', { x: 0.74, y: 5.65, w: 3.9, h: 0.75, fontSize: 12.5, color: C.muted, margin: 0, valign: 'mid' });
  slide.addNotes('[Sources]\n- Visuel: image générée avec OpenAI image generation (pas de source externe).');
  warnIfSlideHasOverlaps(slide, pptx); warnIfSlideElementsOutOfBounds(slide, pptx);
}

// Slide 2
{
  const slide = pptx.addSlide('MASTER');
  addTitle(slide, 'Cadrage du projet', 'Ce que le module exige et ce que notre solution apporte');
  addPanel(slide, 0.7, 1.45, 5.55, 4.95, C.panel);
  addPanel(slide, 6.55, 1.45, 6.05, 4.95, C.panel2);
  slide.addText('Exigences du cahier des charges', { x: 0.95, y: 1.72, w: 3.8, h: 0.35, fontSize: 18, bold: true, color: C.text, margin: 0 });
  addBulletList(slide, [
    'Prétraitement des données et entraînement d\'un modèle ML',
    'Sauvegarde du modèle et service REST avec endpoint /predict',
    'Container Docker fonctionnel et déploiement en ligne',
    'README clair + présentation de démonstration'
  ], 0.95, 2.12, 4.8, 2.7, 16);
  slide.addText('Outils autorisés', { x: 0.95, y: 5.05, w: 2.0, h: 0.25, fontSize: 15, bold: true, color: C.accent, margin: 0 });
  slide.addText('Python, scikit-learn, FastAPI, GitHub, Docker, Hugging Face Spaces / Render (free tier).', { x: 0.95, y: 5.35, w: 4.85, h: 0.6, fontSize: 14.5, color: C.muted, margin: 0 });

  // right diagram
  const nodes = [
    {x:7.0, y:2.0, w:1.55, h:0.75, label:'Données', fill:'173650'},
    {x:9.0, y:2.0, w:1.55, h:0.75, label:'Modèle ML', fill:'173650'},
    {x:11.0, y:2.0, w:1.55, h:0.75, label:'API', fill:'173650'},
    {x:8.0, y:3.35, w:1.75, h:0.78, label:'Docker', fill:'133B3A'},
    {x:10.15, y:3.35, w:2.05, h:0.78, label:'Déploiement', fill:'133B3A'},
  ];
  // connectors first
  slide.addShape(pptx.ShapeType.line, { x: 8.55, y: 2.38, w: 0.45, h: 0, line: { color: C.accent, width: 2, beginArrowType: 'none', endArrowType: 'triangle' } });
  slide.addShape(pptx.ShapeType.line, { x: 10.55, y: 2.38, w: 0.45, h: 0, line: { color: C.accent, width: 2, beginArrowType: 'none', endArrowType: 'triangle' } });
  slide.addShape(pptx.ShapeType.line, { x: 10.0, y: 2.75, w: -1.1, h: 0.58, line: { color: C.accent2, width: 2, beginArrowType: 'none', endArrowType: 'triangle' } });
  slide.addShape(pptx.ShapeType.line, { x: 11.78, y: 2.75, w: -0.25, h: 0.58, line: { color: C.accent2, width: 2, beginArrowType: 'none', endArrowType: 'triangle' } });
  nodes.forEach(n => {
    slide.addShape(pptx.ShapeType.roundRect, { x:n.x, y:n.y, w:n.w, h:n.h, rectRadius:0.06, line:{ color:n.fill, transparency:100 }, fill:{ color:n.fill } });
    slide.addText(n.label, { x:n.x, y:n.y+0.21, w:n.w, h:0.25, align:'center', fontSize:16, bold:true, color:C.text, margin:0 });
  });
  slide.addText('Objectif: passer du notebook à un produit IA réellement démontrable en soutenance.', { x: 6.95, y: 4.65, w: 5.2, h: 0.65, fontSize: 18, color: C.text, bold: true, margin: 0 });
  slide.addText('Notre livrable inclut déjà le code, le modèle sauvegardé, l\'API, Docker, le notebook et la présentation.', { x: 6.95, y: 5.35, w: 5.3, h: 0.6, fontSize: 15, color: C.muted, margin: 0 });
  slide.addNotes('[Sources]\n- Cahier des charges du projet final fourni par l\'enseignante.\n- Outils autorisés du module.');
  warnIfSlideHasOverlaps(slide, pptx); warnIfSlideElementsOutOfBounds(slide, pptx);
}

// Slide 3
{
  const slide = pptx.addSlide('MASTER');
  addTitle(slide, 'Données et variables', 'Base de référence + dataset de démonstration livré dans le projet');
  addPanel(slide, 0.7, 1.45, 6.2, 5.35, C.panel);
  addPanel(slide, 7.1, 1.45, 5.5, 2.55, C.panel2);
  addPanel(slide, 7.1, 4.22, 5.5, 2.58, C.panel2);
  slide.addText('Répartition des classes (dataset demo)', { x: 0.95, y: 1.72, w: 2.8, h: 0.25, fontSize: 16, bold: true, color: C.text, margin: 0 });
  slide.addShape(pptx.ShapeType.roundRect, { x: 0.95, y: 2.05, w: 5.7, h: 3.9, rectRadius:0.05, line:{ color:'FFFFFF', transparency:100 }, fill:{ color:'FFFFFF' } });
  slide.addImage({ path: classDist, ...imageSizingContain(classDist, 1.1, 2.18, 5.4, 3.55) });
  slide.addText('Variables clés', { x: 7.35, y: 1.72, w: 2.0, h: 0.25, fontSize: 16, bold: true, color: C.text, margin: 0 });
  slide.addText('• Montant\n• Heure\n• Distance domicile / dernière transaction\n• Achat en ligne\n• Transaction étrangère\n• Pays à risque\n• Vitesse de transactions\n• Score marchand / appareil', { x: 7.4, y: 2.08, w: 4.6, h: 1.55, fontSize: 15.5, color: C.text, margin: 0.04 });
  slide.addText('Pourquoi ce choix ?', { x: 7.35, y: 4.48, w: 2.5, h: 0.25, fontSize: 16, bold: true, color: C.accent, margin: 0 });
  slide.addText('Le dataset public de référence est extrêmement déséquilibré. Pour une exécution hors ligne et une démo stable, le dépôt inclut un dataset synthétique réaliste qui reprend les signaux métier utiles au scoring.', { x: 7.4, y: 4.83, w: 4.65, h: 1.3, fontSize: 15, color: C.muted, margin: 0.04 });
  slide.addText('Référence académique: 284 807 transactions, 492 fraudes, soit 0,172% de cas positifs.', { x: 0.95, y: 6.16, w: 5.95, h: 0.28, fontSize: 14, color: C.muted, margin: 0 });
  slide.addNotes('[Sources]\n- Dataset CreditCardFraudDetection (OpenML 42175): 284 807 transactions et 492 fraudes.\n- Le dataset demo montré dans cette diapositive est généré localement pour permettre une exécution hors ligne.');
  warnIfSlideHasOverlaps(slide, pptx); warnIfSlideElementsOutOfBounds(slide, pptx);
}

// Slide 4
{
  const slide = pptx.addSlide('MASTER');
  addTitle(slide, 'Pipeline machine learning', 'Du prétraitement jusqu\'au score final');
  // connectors first
  const y = 3.15;
  const xs = [0.95, 3.1, 5.35, 7.7, 10.2];
  for (let i = 0; i < xs.length - 1; i++) {
    slide.addShape(pptx.ShapeType.line, { x: xs[i] + 1.38, y: y + 0.42, w: 0.65, h: 0, line: { color: C.accent, width: 2.2, endArrowType: 'triangle' } });
  }
  const steps = [
    ['1. Input', 'Variables transactionnelles'],
    ['2. Features', 'signaux risque + historique'],
    ['3. Modèle', 'Gradient Boosting'],
    ['4. Seuil', 'optimisé F2 pour recall'],
    ['5. API', 'label + probabilité + niveau']
  ];
  steps.forEach((s, idx) => {
    addPanel(slide, xs[idx], y, 1.38, 1.05, idx === 2 ? '143B58' : '10273B');
    slide.addText(s[0], { x: xs[idx]+0.12, y:y+0.16, w:1.15, h:0.2, align:'center', fontSize:16, bold:true, color:C.text, margin:0 });
    slide.addText(s[1], { x: xs[idx]+0.08, y:y+0.48, w:1.22, h:0.32, align:'center', fontSize:11.5, color:C.muted, margin:0 });
  });
  addPanel(slide, 0.95, 1.55, 3.25, 0.95, C.panel);
  addPanel(slide, 4.45, 1.55, 3.25, 0.95, C.panel);
  addPanel(slide, 7.95, 1.55, 4.0, 0.95, C.panel);
  slide.addText('Prétraitement minimal', { x:1.15, y:1.82, w:2.0, h:0.2, fontSize:17, bold:true, color:C.text, margin:0 });
  slide.addText('Variables déjà numériques, pas de pipeline lourd, ce qui simplifie l\'API.', { x:1.15, y:2.1, w:2.75, h:0.25, fontSize:13.5, color:C.muted, margin:0 });
  slide.addText('Choix du modèle', { x:4.65, y:1.82, w:1.7, h:0.2, fontSize:17, bold:true, color:C.text, margin:0 });
  slide.addText('Gradient Boosting retenu car meilleur compromis précision / rappel sur nos tests.', { x:4.65, y:2.1, w:2.85, h:0.25, fontSize:13.5, color:C.muted, margin:0 });
  slide.addText('Sortie exploitable métier', { x:8.15, y:1.82, w:2.1, h:0.2, fontSize:17, bold:true, color:C.text, margin:0 });
  slide.addText('La réponse renvoie un score, un label, un seuil et un niveau de risque lisible.', { x:8.15, y:2.1, w:3.45, h:0.25, fontSize:13.5, color:C.muted, margin:0 });
  slide.addText('Points forts du pipeline', { x: 0.95, y: 5.0, w: 2.3, h: 0.25, fontSize: 16.5, bold: true, color: C.accent, margin: 0 });
  addBulletList(slide, ['Simple à expliquer en soutenance', 'Rapide à exécuter en local et dans Docker', 'Architecture facile à déployer sur Render / Hugging Face Spaces'], 0.95, 5.35, 5.1, 1.1, 15.5);
  slide.addShape(pptx.ShapeType.roundRect, { x: 7.6, y: 4.95, w: 4.2, h: 1.35, rectRadius:0.05, line:{ color:'133B3A', transparency:100 }, fill:{ color:'133B3A' } });
  slide.addText('Modèle enregistré dans `models/fraud_model.joblib`\n+ seuil stocké dans `metadata.json`', { x: 7.9, y: 5.28, w: 3.55, h: 0.55, fontSize: 17, align: 'center', bold: true, color: C.text, margin: 0 });
  slide.addNotes('[Sources]\n- Architecture et implémentation basées sur les livrables générés dans le dépôt du projet.');
  warnIfSlideHasOverlaps(slide, pptx); warnIfSlideElementsOutOfBounds(slide, pptx);
}

// Slide 5
{
  const slide = pptx.addSlide('MASTER');
  addTitle(slide, 'Résultats', 'Comparaison des modèles et performance du modèle retenu');
  addPanel(slide, 0.7, 1.45, 4.05, 3.25, C.panel);
  addPanel(slide, 4.98, 1.45, 4.05, 3.25, C.panel2);
  addPanel(slide, 9.26, 1.45, 3.37, 5.45, C.panel);
  slide.addText('Comparaison', { x: 0.96, y: 1.72, w: 1.8, h: 0.2, fontSize: 16, bold: true, color: C.text, margin: 0 });
  slide.addShape(pptx.ShapeType.roundRect, { x: 0.95, y: 2.05, w: 3.55, h: 2.3, rectRadius:0.05, line:{ color:'FFFFFF', transparency:100 }, fill:{ color:'FFFFFF' } });
  slide.addImage({ path: modelComp, ...imageSizingContain(modelComp, 1.1, 2.17, 3.25, 2.0) });
  slide.addText('Matrice de confusion', { x: 5.24, y: 1.72, w: 2.2, h: 0.2, fontSize: 16, bold: true, color: C.text, margin: 0 });
  slide.addShape(pptx.ShapeType.roundRect, { x: 5.22, y: 2.05, w: 3.55, h: 2.3, rectRadius:0.05, line:{ color:'FFFFFF', transparency:100 }, fill:{ color:'FFFFFF' } });
  slide.addImage({ path: cmImg, ...imageSizingContain(cmImg, 5.38, 2.14, 3.2, 2.02) });
  slide.addText('Points à retenir', { x: 9.53, y: 1.72, w: 2.0, h: 0.2, fontSize: 16, bold: true, color: C.text, margin: 0 });
  addBulletList(slide, [
    'ROC-AUC: 0,875',
    'Average Precision: 0,348',
    'Seuil choisi pour favoriser le rappel',
    'Risque métier: mieux vaut détecter plus de fraudes, quitte à vérifier certains faux positifs'
  ], 9.5, 2.08, 2.65, 1.95, 15.5);
  slide.addShape(pptx.ShapeType.roundRect, { x: 0.95, y: 4.96, w: 7.82, h: 1.42, rectRadius:0.05, line:{ color:C.softLine, width:1 }, fill:{ color:'0A1B2A' } });
  slide.addText('Courbe précision-rappel', { x: 1.18, y: 5.13, w: 2.2, h: 0.2, fontSize: 16, bold: true, color: C.text, margin: 0 });
  slide.addShape(pptx.ShapeType.roundRect, { x: 3.58, y: 5.02, w: 4.95, h: 1.03, rectRadius:0.05, line:{ color:'FFFFFF', transparency:100 }, fill:{ color:'FFFFFF' } });
  slide.addImage({ path: prCurve, ...imageSizingContain(prCurve, 3.72, 5.08, 4.67, 0.82) });
  slide.addText('Variable la plus influente: score marchand, confiance appareil, achat étranger, vitesses de transaction.', { x: 9.5, y: 5.05, w: 2.65, h: 0.95, fontSize: 14.5, color: C.muted, margin: 0.04 });
  slide.addNotes('[Sources]\n- Toutes les métriques et figures proviennent du modèle entraîné dans le projet livré.');
  warnIfSlideHasOverlaps(slide, pptx); warnIfSlideElementsOutOfBounds(slide, pptx);
}

// Slide 6
{
  const slide = pptx.addSlide('MASTER');
  addTitle(slide, 'API REST FastAPI', 'Endpoint /predict prêt pour la démonstration');
  addPanel(slide, 0.7, 1.45, 6.0, 5.55, C.panel);
  addPanel(slide, 6.95, 1.45, 5.65, 5.55, C.panel2);
  slide.addText('Exemple de requête', { x: 0.96, y: 1.72, w: 2.2, h: 0.2, fontSize: 16, bold: true, color: C.text, margin: 0 });
  const reqCode = `POST /predict\n{\n  "amount": 1850.75,\n  "hour": 2,\n  "online_order": 1,\n  "foreign_transaction": 1,\n  "merchant_risk_score": 0.83,\n  "device_trust_score": 0.18,\n  "velocity_24h": 16\n}`;
  slide.addText(codeToRuns(reqCode, 'json'), { x: 1.0, y: 2.05, w: 5.3, h: 2.4, fontFace:'Aptos Mono', fontSize: 14, color:'EAF6FF', margin: 0.08, fill:{ color:'08121B' }, line:{ color:'08121B' }, breakLine: false });
  slide.addText('Fonctionnalités', { x: 0.96, y: 4.86, w: 2.0, h: 0.2, fontSize: 16, bold: true, color: C.accent, margin: 0 });
  addBulletList(slide, ['Validation des entrées avec Pydantic', 'Endpoint /health pour vérifier le chargement du modèle', 'Endpoint /predict_batch pour scorer plusieurs transactions'], 1.0, 5.18, 5.25, 1.2, 15.5);
  slide.addText('Exemple de réponse', { x: 7.2, y: 1.72, w: 2.3, h: 0.2, fontSize: 16, bold: true, color: C.text, margin: 0 });
  const resCode = `{
  "fraud_probability": 1.0,
  "threshold": 0.0696,
  "prediction": 1,
  "prediction_label": "fraud",
  "risk_level": "very_high"
}`;
  slide.addText(codeToRuns(resCode, 'json'), { x: 7.2, y: 2.05, w: 4.85, h: 2.25, fontFace:'Aptos Mono', fontSize: 14, color:'EAF6FF', margin: 0.08, fill:{ color:'08121B' }, line:{ color:'08121B' } });
  slide.addShape(pptx.ShapeType.roundRect, { x: 7.22, y: 4.78, w: 4.8, h: 1.48, rectRadius:0.05, line:{ color:'133B3A', transparency:100 }, fill:{ color:'133B3A' } });
  slide.addText('Démo soutenance:\n1) /health\n2) /docs\n3) POST /predict\n4) lecture du score', { x: 7.55, y: 5.03, w: 4.1, h: 0.9, fontSize: 17, color: C.text, bold: true, margin: 0 });
  slide.addNotes('[Sources]\n- Exemple de payload et de réponse issus de l\'API générée dans le projet.');
  warnIfSlideHasOverlaps(slide, pptx); warnIfSlideElementsOutOfBounds(slide, pptx);
}

// Slide 7
{
  const slide = pptx.addSlide('MASTER');
  addTitle(slide, 'Docker et déploiement', 'Comment transformer le projet en service public');
  addPanel(slide, 0.7, 1.45, 12.0, 5.55, C.panel);
  // connectors first
  const steps = [
    {x:1.0, label:'Repo GitHub'},
    {x:3.5, label:'Dockerfile'},
    {x:6.0, label:'Image service'},
    {x:8.5, label:'Render / HF'},
    {x:11.0, label:'URL publique'}
  ];
  for (let i=0;i<steps.length-1;i++) {
    slide.addShape(pptx.ShapeType.line, { x: steps[i].x+1.25, y: 3.1, w: 0.95, h: 0, line: { color: C.accent, width: 2.3, endArrowType: 'triangle' } });
  }
  steps.forEach((s, i) => {
    addPanel(slide, s.x, 2.6, 1.35, 0.95, i===3 ? '143B58' : '10273B');
    slide.addText(s.label, { x: s.x+0.07, y: 2.93, w: 1.2, h: 0.22, align:'center', fontSize: 14.5, bold: true, color: C.text, margin: 0 });
  });
  slide.addText('Commandes clés', { x: 1.0, y: 4.25, w: 1.8, h: 0.2, fontSize: 16.5, bold: true, color: C.accent, margin: 0 });
  const dockerCode = `docker build -t fraud-detection-api .\ndocker run -p 7860:7860 fraud-detection-api\nuvicorn app.main:app --host 0.0.0.0 --port 7860`;
  slide.addText(codeToRuns(dockerCode, 'bash'), { x: 1.0, y: 4.55, w: 5.4, h: 1.05, fontFace:'Aptos Mono', fontSize: 14, color:'EAF6FF', margin:0.08, fill:{ color:'08121B' }, line:{ color:'08121B' } });
  slide.addText('Ce qui manque encore pour la remise finale', { x: 7.2, y: 4.25, w: 3.5, h: 0.2, fontSize: 16.5, bold: true, color: C.text, margin: 0 });
  addBulletList(slide, ['Créer le dépôt GitHub de l\'équipe', 'Déployer sur un service gratuit', 'Copier l\'URL publique dans la présentation et le README'], 7.2, 4.58, 4.8, 1.12, 15.5);
  slide.addText('Le code fourni est déjà structuré pour Render et Hugging Face Spaces.', { x: 7.2, y: 5.93, w: 4.4, h: 0.3, fontSize: 14.5, color: C.muted, margin: 0 });
  slide.addNotes('[Sources]\n- Outils autorisés et plateformes gratuites: document du module fourni par l\'enseignante.');
  warnIfSlideHasOverlaps(slide, pptx); warnIfSlideElementsOutOfBounds(slide, pptx);
}

// Slide 8
{
  const slide = pptx.addSlide('MASTER');
  addTitle(slide, 'Livrables fournis', 'Ce que tu peux rendre tout de suite et ce qu\'il reste à compléter');
  addPanel(slide, 0.7, 1.45, 5.8, 5.55, C.panel);
  addPanel(slide, 6.75, 1.45, 5.9, 5.55, C.panel2);
  slide.addText('Livrables inclus dans ce pack', { x: 0.96, y: 1.72, w: 2.8, h: 0.2, fontSize: 16.5, bold: true, color: C.text, margin: 0 });
  addBulletList(slide, ['Projet Python complet', 'Modèle sauvegardé + metadata', 'API FastAPI testée', 'Dockerfile', 'Notebook de démonstration', 'Présentation PowerPoint'], 1.0, 2.08, 4.8, 2.3, 16);
  slide.addText('À compléter avant la soutenance', { x: 7.02, y: 1.72, w: 2.9, h: 0.2, fontSize: 16.5, bold: true, color: C.text, margin: 0 });
  addBulletList(slide, ['Nom de l\'équipe et des étudiants', 'Lien GitHub', 'URL publique après déploiement', 'Dernière répétition de la démo live'], 7.06, 2.08, 4.8, 2.0, 16);
  slide.addShape(pptx.ShapeType.roundRect, { x: 1.0, y: 4.95, w: 4.95, h: 1.08, rectRadius:0.05, line:{ color:'133B3A', transparency:100 }, fill:{ color:'133B3A' } });
  slide.addText('Message final: le projet est prêt techniquement; il reste surtout la publication GitHub et le déploiement.', { x: 1.25, y: 5.25, w: 4.45, h: 0.5, fontSize: 17, align:'center', bold:true, color: C.text, margin: 0 });
  slide.addShape(pptx.ShapeType.roundRect, { x: 7.02, y: 4.95, w: 4.95, h: 1.08, rectRadius:0.05, line:{ color:'143B58', transparency:100 }, fill:{ color:'143B58' } });
  slide.addText('Soutenance en 10 minutes: contexte, données, modèle, API, Docker, démonstration, conclusion.', { x: 7.26, y: 5.25, w: 4.45, h: 0.5, fontSize: 17, align:'center', bold:true, color: C.text, margin: 0 });
  slide.addNotes('[Sources]\n- Liste des livrables attendus selon le cahier des charges du module.');
  warnIfSlideHasOverlaps(slide, pptx); warnIfSlideElementsOutOfBounds(slide, pptx);
}

pptx.writeFile({ fileName: '/mnt/data/Presentation_Detection_Fraude_Transactionnelle.pptx' });
