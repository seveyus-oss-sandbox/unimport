import { defineUnimportPreset } from '../utils'

export const nanostores = () => defineUnimportPreset({
  from: 'nanostores',
  imports: [
    'atom',
    'map',
    'computed',
    'onMount',
    'task',
  ],
})
