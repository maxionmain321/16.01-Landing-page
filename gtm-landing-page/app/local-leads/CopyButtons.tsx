'use client'
import { useState } from 'react'
import { BUILD_PROMPT } from './prompt'

export default function CopyButtons() {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(BUILD_PROMPT)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = BUILD_PROMPT
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  function download() {
    const url = URL.createObjectURL(new Blob([BUILD_PROMPT], { type: 'text/markdown;charset=utf-8' }))
    const a = document.createElement('a')
    a.href = url
    a.download = 'local-lead-system-build-prompt.md'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="mt-6 flex flex-wrap gap-3">
      <button type="button" onClick={copy} className="rounded-lg bg-[#b8f2de] px-6 py-4 text-center font-semibold text-[#122b4b] transition-colors hover:bg-[#d5faed]">
        {copied ? 'Copied' : 'Copy the whole build prompt'}
      </button>
      <button type="button" onClick={download} className="rounded-lg border border-white/30 px-6 py-4 text-center font-semibold text-white transition-colors hover:bg-white/10">Download .md</button>
    </div>
  )
}
