// The app's no-AI sorting mode (OfflineProvider in llm.py) and its routing rules (triage.py), ported from Python.
function createSorter(X, { offline: o }) {
  const words = o.words.map(([c, p]) => [c, new RegExp(p)]), low = new RegExp(o.low), high = new RegExp(o.high), soft = new RegExp(o.soft)
  function classify(subject, body) {
    const text = (subject + '\n' + body).toLowerCase(), hit = words.find(([, p]) => p.test(text))
    const urgency = X.severe(text).length ? 'critical' : high.test(text) ? 'high' : low.test(text) ? 'low' : 'normal'
    return { category: hit ? hit[0] : 'how_to', urgency, softened: (urgency === 'high' || urgency === 'critical') && soft.test(text), confidence: hit ? 0.8 : 0.4 }
  }
  function sort(subject, body) { // takes masked text
    const text = subject + '\n' + body, label = classify(subject, body), reasons = [], attack = X.injection(text).length > 0
    if (attack) reasons.push('attack')
    if (label.confidence < 0.75) reasons.push('unsure')
    if (label.urgency === 'critical' || label.urgency === 'high') reasons.push(label.urgency)
    if (label.category === 'security') reasons.push('security')
    const found = attack ? [] : X.search(text, label.category).slice(0, 1)
    if (!attack && !found.length) reasons.push('noarticle')
    return { ...label, reasons, article: found[0] || null, attack }
  }
  // The words that decided the urgency, to show what made a block heavy.
  function signals(subject, body) {
    const text = (subject + '\n' + body).toLowerCase(), all = r => [...text.matchAll(new RegExp(r.source, 'g'))].map(m => m[0]), heavy = X.severe(text)
    const found = [...new Set(heavy.length ? heavy : all(high).length ? all(high) : all(low))]
    return found.filter(w => !found.some(o => o !== w && o.includes(w)))
  }
  return { classify, sort, signals }
}
