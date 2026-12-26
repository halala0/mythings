let initPromise = null

async function getEngine() {
  if (!initPromise) {
    initPromise = (async () => {
      const mod = await TesseractCore()
      for (const [lang, encoded] of Object.entries(languages)) {
        const raw = atob(encoded)
        const buf = new Uint8Array(raw.length)
        for (let i = 0; i < raw.length; i++) buf[i] = raw.charCodeAt(i)
        mod.FS.writeFile('/' + lang + '.traineddata', buf)
        languages[lang] = null
      }
      const api = new mod.TessBaseAPI()
      if (api.Init(null, 'chi_sim+eng', 1, null) < 0) {
        throw Error('Language initialization failed')
      }
      return { mod, api }
    })().catch(err => {
      initPromise = null
      throw err
    })
  }
  return initPromise
}

self.onmessage = async ({ data }) => {
  const isWrapped = data && typeof data === 'object' && 'buffer' in data
  const id = isWrapped ? data.id : 0
  const buffer = isWrapped ? data.buffer : data
  const psm = isWrapped && data.psm ? String(data.psm) : '6'
  try {
    const { mod, api } = await getEngine()
    mod.FS.writeFile('/input', new Uint8Array(buffer))
    api.SetVariable('tessedit_pageseg_mode', psm)
    if (api.SetImageFile(1, 0) === 1) throw Error('Image read failed')
    const text = api.GetUTF8Text()
    if (typeof api.Clear === 'function') api.Clear()
    self.postMessage({ id, text })
  } catch (error) {
    self.postMessage({ id, error: String(error) })
  }
}
