// shortcut:
// down: j or C-n
// up:   k or C-p
// prev page: h or C-b
// next page: l or C-f
// slash: search this site

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    e.srcElement.blur()
    hideKeyboardShortcut()
    return
  }

  if (e.srcElement.id === 'search') {
    if (e.key === 'Enter') {
      search(e.srcElement.value.trim())
      e.srcElement.value = ''
    }
    return
  }

  if (e.key === 'j' || (e.ctrlKey && e.key.toLowerCase() === 'n' /* C-n */)) {
    window.scrollBy(0, 100)
  } else if (e.key === 'k' || (e.ctrlKey && e.key.toLowerCase() === 'p' /* C-p */)) {
    window.scrollBy(0, -100)
  } else if (e.key === 'h' && !(e.ctrlKey || e.metaKey) || (e.ctrlKey && e.key.toLowerCase() === 'b')) {
    nextPage()
  } else if (e.key === 'l' && !(e.ctrlKey || e.metaKey) /* l */ || (e.ctrlKey && e.key.toLowerCase() === 'f')) {
    prevPage()
  } else if (e.key === '/') {
    window.scrollTo(0,0)
    e.preventDefault()
    document.getElementById('search').focus();
  } else if (e.key === '?') {
    showKeyboardShortcut()
  }
})

document.querySelector('.shortcuts .close a').addEventListener('click', e => {
  hideKeyboardShortcut()
})

function isPostPage(path) {
  return /^\/\d{4}\//.test(path)
}

function prevPage() {
  if (isPostPage(window.location.pathname)) {
    let a = document.querySelector('.article-nav .prev')
    if (!!a) window.location = a.href
  } else {
    let a = document.querySelector('.page-item+.active')
        .nextElementSibling
        .firstElementChild
    if (!!a.href) window.location = a.href
  }
}

function nextPage() {
  if (isPostPage(window.location.pathname)) {
    let a = document.querySelector('.article-nav .next')
    if (!!a) window.location = a.href
  } else {
    let a = document.querySelector('.page-item+.active')
        .previousElementSibling
        .firstElementChild
    if (!!a.href) window.location = a.href
  }
}

function search(keyword) {
  if (keyword === '') {
    return
  }
  window.open(`https://www.google.com/search?q=${keyword}+site%3Antalbs.github.io`, '_blank')
}

function showKeyboardShortcut() {
  document.querySelector('.shortcuts').style = 'display:block'
}

function hideKeyboardShortcut() {
  document.querySelector('.shortcuts').style = 'display:none'
}
