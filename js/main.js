window.$ = require('jquery')
import { inspect } from 'node-inspect-extracted'
import { globals, ArkTypedId, ArkVoid, ArkVoidTraitType, ArkStringTraitType, NativeFn, toDisplay } from '@ursalang/ursa/lib/ark/data'
import { ArkAnyType } from '@ursalang/ursa/lib/ark/type'
import { arkToWasm, CompilerSession } from '@ursalang/ursa/lib/ark/wasm/compiler'
import { WasmRunner } from '@ursalang/ursa/lib/ark/wasm/run'
import { compile } from '@ursalang/ursa/lib/ursa/compiler'

export function debounce(func, timeout) {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => func.apply(this, args), timeout)
  }
}

const highlightWorker = new Worker("/_static/demo-worker.js")
highlightWorker.onmessage = (msg) => {
  if (msg.data.loaded) {
  } else if (msg.data.html) {
    document.getElementById(msg.data.outputDiv).innerHTML = msg.data.html
  } else if (msg.data.lexer) {
  } else {
    console.warn('unexpected message from highlight worker', msg)
  }
}

export async function highlightElement(id, lexer) {
  const elem = document.getElementById(id)
  highlightWorker.postMessage({ highlight: { code: elem.textContent, lexer, formatter: 'html', outputDiv: id } })
}

// Programs are run by the browser's WebAssembly engine, which must be able to
// suspend a program while it waits.
const canRun = 'Suspending' in WebAssembly

function escapeHtml(text) {
  return $('<div>').text(text).html()
}

export function evaluate(name, getter) {
  const $input = $(`#${name}-input`)
  if (getter === undefined) {
    getter = $input.text.bind($input)
  }
  const $result = $(`#${name}-result`)
  const $output = $(`#${name}-output`)

  let running

  return async function () {
    if (!canRun) {
      $result.html('<span class="ursa-error">Sorry, Ursa needs a newer browser: at least Chrome or Edge 137, Firefox 153, or Safari 27</span>')
      return
    }
    // Stop the previous version of the program, if it is still running.
    running?.abort()
    const { signal } = running = new AbortController()
    let output = ''
    globals.set('print', new NativeFn([new ArkTypedId('obj', ArkAnyType)], ArkVoidTraitType, (obj) => {
      const shown = obj === ArkVoid() ? 'void' : toDisplay(obj)
      // Like the CLI, which uses Node's `console.log', only quote strings inside
      // other values.
      output += (typeof shown === 'string' ? shown : inspect(shown)) + '\n'
      return ArkVoid()
    }))
    globals.set('write', new NativeFn([new ArkTypedId('str', ArkStringTraitType)], ArkVoidTraitType, (str) => {
      output += str.val
      return ArkVoid()
    }))

    try {
      // Like the CLI's interactive mode, allow the type Any (e.g. for
      // JavaScript values such as `document`).
      const compiled = compile(getter(), undefined, undefined, { relaxed: true })
      $output.text('')
      // Compile it like a line entered in interactive mode, as only those can be
      // interrupted.
      const val = await new WasmRunner().run(arkToWasm(compiled, new CompilerSession()), signal)
      $output.html(escapeHtml(output).replace(/\n/g, '<br>'))
      // Like the CLI's interactive mode, don't show a result of void.
      if (val === ArkVoid()) {
        $result.text('')
      } else {
        // Show the value as `print' does, but with quotes around a string, like the
        // CLI's interactive mode.
        $result.html(`<pre>${escapeHtml(inspect(toDisplay(val)))}</pre>`)
        highlightElement($result.attr('id'), "javascript")
      }
    } catch (error) {
      if (signal.aborted) {
        return
      }
      $result.html(`<span class="ursa-error">${escapeHtml(error)}</span>`)
    }
  }
}

export const evaluateUrsa = evaluate("ursa", $('#ursa-input').val.bind($('#ursa-input')))

const highlightShortDebounce = debounce(evaluateUrsa, 50)
const highlightLongDebounce = debounce(evaluateUrsa, 500)

export function respondToVisibility(element, callback) {
  let observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.intersectionRatio > 0) {
        callback()
      }
    })
  }, { root: document.documentElement })

  observer.observe(element)
}

export function debouncedUpdate($elem) {
  return function () {
    if ($elem.text().length < 1000) {
      highlightShortDebounce()
    } else {
      highlightLongDebounce()
    }
  }
}
