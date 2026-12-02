import { component } from 'imp'
import { useState } from 'imp/state'
import { icon } from 'imp/std'
import { appLogo } from 'imp/std/shell'
import { luFolderOpen } from 'imp/icons'
import { app } from '../app-map.js'

export const brandLogo = component('rfm-brand-logo', {
  setup: (self) => {
    const phone = useState(self, 'rfm.phone')
    return phone.view((compact) =>
      appLogo({
        label: 'Remote File Manager',
        icon: icon(luFolderOpen, { size: 'lg', color: 'primary' }),
        href: app.href(),
        compact,
      }),
    )
  },
})
