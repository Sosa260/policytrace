// BM25 passage ranking over fictional policy excerpts.
const docs=[
  ['R1','Card refunds appear within five business days after approval.'],
  ['R2','Duplicate charges require both transaction references for review.'],
  ['T1','Pending transfers are reviewed after 24 hours. Keep the transfer reference.'],
  ['T2','International transfers require a verified recipient and destination currency.'],
  ['A1','Reset a forgotten password using the link sent to your registered email.'],
  ['A2','A locked account requires identity verification before access is restored.'],
  ['C1','Freeze a lost card immediately in the security settings.'],
  ['C2','Replacement cards are delivered within ten business days.']
]
const terms=s=>[...s.toLowerCase().matchAll(/[a-z0-9]+/g)].map(m=>m[0].replace(/s$/,''))
const index=docs.map(([id,text])=>({id,text,words:terms(text)}))
const avg=index.reduce((n,d)=>n+d.words.length,0)/index.length
export function predict(s){
  const query=[...new Set(terms(s))].filter(w=>w.length>2&&!['the','are','for','how','can','what','when','and','with','after','your','within','from','does'].includes(w))
  const ranked=index.map(d=>{
    let score=0
    for(const w of query){
      const df=index.filter(x=>x.words.includes(w)).length
      const tf=d.words.filter(x=>x===w).length
      score+=Math.log(1+(index.length-df+0.5)/(df+0.5))*tf*2.2/(tf+1.2*(0.25+0.75*d.words.length/avg))
    }
    return {...d,score}
  }).sort((a,b)=>b.score-a.score)
  const [a,b]=ranked
  if(a.score<1) return ['No strong match','Try another term. This index only covers eight sample policies.']
  return ['Policy '+a.id,a.text+' · BM25 score '+a.score.toFixed(2)+(b.score>=1?' · Also relevant: '+b.id+' — '+b.text:'')]
}
