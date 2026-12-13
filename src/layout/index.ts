import type { Scene } from '../config/content'
import { compactLayout } from './compact'
import { desktopLayout } from './desktop'
import type { SceneLayout } from './types'

export function getSceneLayout(scene: Scene, previousScene: Scene, width: number, height: number): SceneLayout {
  const isDesktop = width >= 1024 && width / height >= 1.25
  const layout = isDesktop ? desktopLayout(scene, width, height) : compactLayout(scene, width, height)

  // The buttons are not part of scene 3, so coming back from it they only fade in, in place
  if (scene === 0 && previousScene === 2) layout.actions.jump = 'y'

  return layout
}
