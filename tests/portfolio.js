import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { setTimeout as wait } from 'node:timers/promises'
import { JSDOM } from 'jsdom'
import { projects, experience, skills } from '../src/data.js'

const page = new JSDOM(readFileSync('dist/index.html', 'utf8'), {
  url: 'https://jahh-p.github.io/my-dev-space/',
  pretendToBeVisual: true,
})
const { window } = page
const { document, localStorage, MutationObserver } = window
Object.assign(globalThis, { window, document, localStorage, MutationObserver })

const get = selector => document.querySelector(selector)
const all = selector => Array.from(document.querySelectorAll(selector))

// Load the same React bundle that gets published to GitHub Pages.
for (const element of all('[src^="/"], [href^="/"]')) {
  const path = element.getAttribute('src') || element.getAttribute('href')
  assert.ok(path.startsWith('/my-dev-space/'))
  assert.ok(existsSync(path.replace('/my-dev-space/', 'dist/')), path)
}
const script = get('script[type="module"]').getAttribute('src')
await import(script.replace('/my-dev-space/', '../dist/'))
await wait(100)

for (const link of all('a[href^="#"]')) assert.ok(get(link.hash), link.hash)
assert.equal(all('#projects article').length, projects.length)
assert.equal(all('#experience article').length, experience.length)
assert.equal(all('#skills dt').length, skills.length)
assert.equal(all('#education article').length, 2)
assert.ok(!get('a[href^="mailto:"], a[href^="tel:"], a[href$=".pdf"]'))
assert.match(get('h1').textContent, /Joseph Paolo L\.\s*De La Pena/)
assert.equal(get('.portrait').src, 'https://avatars.githubusercontent.com/u/233375919?v=4')

get('.menu').click()
await wait(20)
assert.equal(document.activeElement, get('nav a'))
document.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape' }))
await wait(20)
assert.equal(get('.menu').getAttribute('aria-expanded'), 'false')
assert.equal(document.activeElement, get('.menu'))

assert.equal(document.documentElement.dataset.theme, 'dark')
get('.theme').click()
await wait(20)
assert.equal(localStorage.getItem('portfolio-theme'), 'light')
get('.theme').click()
assert.equal(document.documentElement.dataset.theme, 'dark')

let printed = false
window.print = () => { printed = true }
get('.print').click()
assert.ok(printed)
window.close()
console.log('Portfolio content, links, menu, theme and print checks passed.')
