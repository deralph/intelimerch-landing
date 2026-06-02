/* ── GOOGLE SHEETS INTEGRATION ──
   Steps to connect:
   1. Create a Google Sheet and add headers:
      First Name | Last Name | Email | Creator Type | Instagram Handle | Timestamp
   2. Go to Extensions > Apps Script
   3. Paste the Apps Script code below, deploy as Web App (Anyone can access)
   4. Replace GOOGLE_SCRIPT_URL below with your deployment URL
*/
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwazzZQZLcjzzyxocCVIQiteqHajRVqGbD_grDMbVMyIUwkSP-Ek5vaSVFdMqBbYc3PZg/exec'
// deployment id = AKfycbwazzZ%ZLcjzzyxocCV%ite%20HajRV%GbD_grDMbVMyIUwkSP-Ek5va%FdM%BbYc3PZg
/*
── APPS SCRIPT TO PASTE IN GOOGLE SHEETS ──
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = JSON.parse(e.postData.contents);
  sheet.appendRow([
    data.firstName,
    data.lastName,
    data.email,
    data.creatorType,
    data.instagram,
    new Date().toISOString()
  ]);
  return ContentService
    .createTextOutput(JSON.stringify({ result: 'success' }))
    .setMimeType(ContentService.MimeType.JSON);
}
*/

async function submitForm(e) {
  e.preventDefault()

  const firstName = document.getElementById('firstName').value.trim()
  const lastName = document.getElementById('lastName').value.trim()
  const email = document.getElementById('email').value.trim()
  const creatorType = document.getElementById('creatorType').value
  const instagram = document.getElementById('instagram').value.trim()

  if (!firstName || !lastName || !email || !creatorType) {
    // Shake invalid fields
    ;[firstName, lastName, email, creatorType].forEach((val, i) => {
      const ids = ['firstName', 'lastName', 'email', 'creatorType']
      if (!val) {
        const el = document.getElementById(ids[i])
        el.style.borderColor = 'rgba(239,68,68,0.6)'
        el.style.boxShadow = '0 0 0 3px rgba(239,68,68,0.1)'
        setTimeout(() => {
          el.style.borderColor = ''
          el.style.boxShadow = ''
        }, 2500)
      }
    })
    return
  }

  const submitBtn = document.getElementById('submitBtn')
  const loadingEl = document.getElementById('formLoading')

  submitBtn.style.display = 'none'
  loadingEl.classList.add('show')

  const payload = { firstName, lastName, email, creatorType, instagram }

  try {
    if (GOOGLE_SCRIPT_URL === 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE') {
      // Demo mode: simulate submission
      await new Promise(r => setTimeout(r, 1500))
    } else {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
    }

    loadingEl.classList.remove('show')
    document.getElementById('formWrapper').style.display = 'none'
    document.getElementById('formSuccess').classList.add('show')

  } catch (err) {
    console.log(err)
    loadingEl.classList.remove('show')
    submitBtn.style.display = 'flex'
    submitBtn.textContent = 'Something went wrong — try again'
    console.error('Form submission error:', err)
  }
}

/* ── NAV SCROLL ── */
const nav = document.getElementById('nav')
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40)
})

/* ── HAMBURGER MENU ── */
const hamburger = document.getElementById('hamburger')
const navLinks = document.getElementById('navLinks')
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('mobile-open')
})
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('mobile-open'))
})

/* ── SCROLL REVEAL ── */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible')
      observer.unobserve(entry.target)
    }
  })
}, { threshold: 0.12 })
document.querySelectorAll('.reveal').forEach(el => observer.observe(el))

/* ── HOW IT WORKS STEPS ── */
const steps = document.querySelectorAll('.step')
const phoneScreenData = [
  { icon: '📲', title: 'Tap your merch', text: 'Hold your phone near the NFC tag to activate', btn: 'Activate Now' },
  { icon: '⚙️', title: 'Program your experience', text: 'Choose what fans unlock — music, tickets, anything', btn: 'Set It Up' },
  { icon: '🎉', title: 'Fans tap. You win.', text: 'Track who your biggest fans are and reward them', btn: 'View Insights' },
]

steps.forEach(step => {
  step.addEventListener('click', () => {
    steps.forEach(s => s.classList.remove('active'))
    step.classList.add('active')
    const i = parseInt(step.dataset.step)
    const d = phoneScreenData[i]
    document.getElementById('phoneIcon').textContent = d.icon
    document.getElementById('phoneTitle').textContent = d.title
    document.getElementById('phoneText').textContent = d.text
    document.getElementById('phoneBtn').textContent = d.btn
  })
})

/* ── CURSOR GLOW ── */
const cursorGlow = document.getElementById('cursorGlow')
if (window.matchMedia('(hover: hover)').matches) {
  document.addEventListener('mousemove', e => {
    cursorGlow.style.left = e.clientX + 'px'
    cursorGlow.style.top = e.clientY + 'px'
  })
}

/* ── SMOOTH ANCHOR SCROLL ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'))
    if (target) {
      e.preventDefault()
      target.scrollIntoView({ behavior: 'smooth' })
    }
  })
})
