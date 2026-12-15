global.window={atlas:[],guides:[],sources:[]}
for (const f of ['data/cranial','data/shoulder','data/torso','data/arms','data/hip','data/legs','data/guide','summaries','model','readings','speech']) require('../'+f)
const {book,spoken}=window
const rows = [...new Set(book.all.flatMap(m=>[...spoken.script(m,'full',true),...spoken.script(m,'simple')].map(c=>c.text)))]
process.stdout.write(JSON.stringify(rows))
