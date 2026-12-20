import type { Theme } from 'vitepress'
import AppLayout from './layouts/AppLayout.vue'
import './styles/tokens.css'
import './styles/base.css'
import './styles/layout.css'
import './styles/podium.css'
import './styles/components.css'
import './styles/templates.css'
import './styles/responsive.css'

const theme: Theme = {
  Layout: AppLayout
}

export default theme
