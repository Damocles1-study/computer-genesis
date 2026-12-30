const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const root = (process.env.DEMO_ROOT || 'http://127.0.0.1:8080/').replace(/\/?$/, '/')

async function main() {
  const browser = await chromium.launch({ channel:'chrome' })
  try {
    const page = await browser.newPage({ viewport:{width:1280,height:900} })
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    const go = async url => {
      const res = await page.goto(root+url, {waitUntil:'domcontentloaded'})
      if (res) assert.equal(res.status(), 200, url)
      else assert.equal(page.url(), new URL(url,root).href)
    }
    await page.emulateMedia({reducedMotion:'reduce'})
    await go('#fig-adder')
    const count = await page.evaluate(async () => {
      let a=6,b=7,n=0
      function set(which, before, next) {
        for (let bit=0;bit<4;bit++)
          if (((before ^ next)>>bit)&1) document.querySelector('#adder [data-'+which+'="'+bit+'"]').click()
      }
      for(let x=0;x<16;x++) for(let y=0;y<16;y++) {
        set('a',a,x); set('b',b,y); a=x; b=y
        for(let i=0; i<120 && document.getElementById('s4').classList.contains('wait'); i++)
          await new Promise(resolve=>setTimeout(resolve,5))
        const lamps = [4,3,2,1,0].map(i=>document.getElementById('s'+i).textContent.trim()).join('')
        const line=document.getElementById('addRead').textContent
        const want=(x+y).toString(2).padStart(5,'0')
        if (lamps!==want || !line.includes('= '+want+' ') || !line.endsWith(x+' + '+y+' = '+(x+y))) throw Error(line)
        n++
      }
      return n
    })
    assert.equal(count,256)
    await go('second.html#d2')
    await page.click('#xor1')
    await page.click('#xor2')
    await page.waitForFunction(()=>document.querySelector('#xorRead').innerText.includes('四个点全对'))
    await page.click('#atB')
    assert.equal(await page.getAttribute('#atB','aria-pressed'),'true')
    console.log('通过 · 256 组四位整数加法、双层异或和指代切换')
    assert.deepEqual(errors, [])
  } finally {
    await browser.close()
  }
}
main().catch(error => { console.error(error); process.exitCode = 1 })
