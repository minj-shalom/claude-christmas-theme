import { expect, test } from 'claude-code/testing'

test('the backdrop draws the scene on desktop', async $ => {
  const ui = await $.ui.mount({
    plugin: 'christmas',
    component: 'Backdrop',
    requestId: 'theme',
    surface: 'desktop',
    props: { scene: 'christmas-snow', plugin: 'christmas', glass: false },
  } as never)

  expect(await ui.find({ type: 'Svg' })).toBeTruthy()
  await ui.unmount()
})

test('the backdrop leaves the terminal alone', async ($, on) => {
  on('ui.render', ($, e) => {
    const { Text } = $.ui.resolve(e)

    return <Text>engine</Text>
  })

  const ui = await $.ui.mount({
    plugin: 'christmas',
    component: 'Backdrop',
    requestId: 'theme',
    surface: 'terminal',
    props: { scene: 'christmas-snow', plugin: 'christmas', glass: false },
  } as never)

  expect(await ui.find({ type: 'Svg' })).toBeFalsy()
  await ui.unmount()
})
