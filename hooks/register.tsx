import type { EngineInterface, Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { SCENE } from './scene.js'

// Warm ivory by day, deep evergreen by night. Burgundy accent, champagne-gold highlights.
const { theme, problems } = makeColors({
  label: 'Christmas',
  roles: { accent: '#8c2236', danger: '#b5452f', success: '#3f7a5a', warning: '#b8963e', pro: '#6b4f7a' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f0ebe0',
        'surface-1': '#f6f2e9',
        'surface-2': '#fbf8f1',
        'text-primary': '#1d2420',
        'text-secondary': '#3e4842',
        'text-muted': '#59635b',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0a1611',
        'surface-1': '#0f1e17',
        'surface-2': '#14261d',
        'surface-3': '#182c22',
        'text-primary': '#f0eadb',
        'text-secondary': '#d3ccba',
        'text-muted': '#a7b0a2',
      },
    },
  },
})

const STYLE: ThemeSetArgs['style'] = {
  Text: { fontFamily: ['serif'], fontSize: 16, lineHeight: 26 },
  Heading: { fontFamily: ['serif'], fontWeight: 'semibold' },
  UserMessage: {
    backgroundColor: '#4a1520',
    color: '#f4ead4',
    borderColor: '#c9a961',
    borderWidth: 1,
    radius: 12,
    paddingX: 16,
    paddingY: 10,
    shadow: { x: 0, y: 2, blur: 10, color: '#0004' },
  },
  AssistantMessage: {
    backgroundColor: 'surface-1',
    borderColor: '#c9a96140',
    borderWidth: 1,
    radius: 10,
    paddingX: 14,
    paddingY: 10,
  },
  ToolUse: {
    backgroundColor: 'surface-1',
    borderColor: '#c9a96133',
    borderWidth: 1,
    radius: 8,
    paddingX: 8,
  },
}

// Hushed: a low pad, faint wind and the odd celesta note.
const SOUND: ThemeSetArgs['sound'] = {
  ambience: {
    reverb: 0.5,
    layers: [
      { wave: 'sine', notes: ['C3', 'G3', 'E4'], drone: true, gain: 0.05, filter: { type: 'lowpass', hz: 600 }, tremolo: { hz: 0.12, depth: 0.35 } },
      { wave: 'pink', drone: true, gain: 0.015, filter: { type: 'lowpass', hz: 320, to: 700 } },
      { wave: 'bell', notes: ['C5', 'E5', 'G5', 'A5', 'C6', 'E6'], scatter: 0.12, gain: 0.06, release: 3.2 },
    ],
  },
  cues: {
    send: { layers: [{ wave: 'bell', notes: ['A6'], gain: 0.07, release: 0.9 }] },
    done: { reverb: 0.35, layers: [{ wave: 'bell', notes: ['G5', 'D6', 'G6'], step: 0.12, gain: 0.11, release: 1.6 }] },
    ask: { layers: [{ wave: 'bell', notes: ['E5', 'B5'], step: 0.14, gain: 0.1, release: 1.2 }] },
    error: { layers: [{ wave: 'bell', notes: ['E4', 'Bb3'], step: 0.18, gain: 0.12, release: 1.2 }] },
    click: { layers: [{ wave: 'bell', notes: ['C5', 'E5', 'G5', 'A5', 'C6'], gain: 0.1, release: 1.4 }] },
  },
}

const BASE: ThemeSetArgs = { colors: theme, backdrop: { scene: 'christmas-snow' } }

const XMAS = ['xmas', 'christmas', '크리스마스']
const OFF = ['off', 'clear', 'default', '끄기']

const DAY = 86400000

async function countdown($: EngineInterface): Promise<string> {
  const now = new Date(await $.clock.now())
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  const days = Math.round((new Date(now.getFullYear(), 11, 25).getTime() - today) / DAY)

  if (days === 0) {
    return '✦ Joyeux Noël'
  }

  if (days > 0) {
    return `✦ Noël · D-${days}`
  }

  const next = Math.round((new Date(now.getFullYear() + 1, 11, 25).getTime() - today) / DAY)

  return `✦ Noël · D-${next}`
}

// Tries the whole look first, then lets go of what this build does not take.
async function applyXmas($: EngineInterface) {
  const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
  if (unpainted !== undefined) {
    $.ui.toast(unpainted)
  }

  const tiers: readonly { args: ThemeSetArgs; used: string }[] = [
    { args: { ...BASE, style: STYLE, sound: SOUND }, used: 'colors, scene, bubbles, sound' },
    { args: { ...BASE, style: STYLE }, used: 'colors, scene, bubbles' },
    { args: { ...BASE, sound: SOUND }, used: 'colors, scene, sound' },
    { args: BASE, used: 'colors, scene' },
  ]

  let set
  let used = ''
  for (const tier of tiers) {
    try {
      set = await $.theme.set(tier.args)
      used = tier.used
      break
    } catch (error) {
      $.ui.log(String(error))
    }
  }

  if (set === undefined) {
    return { isDrawn: false, text: 'The theme could not be set on this build.' }
  }

  $.ui.status(set.isDrawn ? await countdown($) : set.reason)

  return set.isDrawn
    ? { isDrawn: true, text: `Christmas theme applied (${used}).` }
    : { isDrawn: false, text: `Christmas theme set, but nothing draws it here: ${set.reason}` }
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'asap-theme',
      description: 'Switch the look: /asap-theme xmas, or /asap-theme off',
    })
    const applied = await applyXmas($)

    if (applied.isDrawn) {
      $.ui.toast('Merry Christmas ✦  (/asap-theme off 로 끌 수 있어요)')
    }

    return next(e)
  })

  on('command.run', { command: 'asap-theme' }, async ($, e) => {
    const arg = e.args.trim().toLowerCase()

    if (XMAS.includes(arg)) {
      const applied = await applyXmas($)

      return { text: applied.text }
    }

    if (OFF.includes(arg)) {
      await $.theme.clear()
      $.ui.status(undefined)

      return { text: 'Theme cleared. Back to the default look.' }
    }

    return { text: 'Usage: /asap-theme xmas  (Christmas look)  |  /asap-theme off  (default look)' }
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENE} alt="Snow falling past a cabin, a lit Christmas tree and a snowman, with Santa's sleigh in the sky" isInteractive />
  })
}
