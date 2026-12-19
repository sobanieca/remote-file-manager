import { button } from 'imp/std'
import { emptyState } from 'imp/std/display'
import { luTriangleExclamationPoint } from 'imp/icons'
import { errorMessage } from '../lib/server.js'

export const loadFailure = (title, error, retry) =>
  emptyState(
    { icon: luTriangleExclamationPoint, kind: 'error', title, description: errorMessage(error) },
    retry ? button({ events: { click: retry } }, 'Try again') : null,
  )
