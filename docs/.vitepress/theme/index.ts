import type { Theme } from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import Layout from './Layout.vue';
import HomePortal from './components/HomePortal.vue';
import RankingTable from './components/RankingTable.vue';
import BrandsDirectory from './components/BrandsDirectory.vue';
import BrandDetail from './components/BrandDetail.vue';
import PlansMatrix from './components/PlansMatrix.vue';
import CompareTool from './components/CompareTool.vue';
import AiToolsHub from './components/AiToolsHub.vue';
import ClientsHub from './components/ClientsHub.vue';
import FaqCenter from './components/FaqCenter.vue';
import PagefindSearch from './components/PagefindSearch.vue';
import { getRandomEdgeNovaUrl } from '../../data/brands';

import './styles/tokens.css';
import './styles/global.css';
import './styles/home.css';
import './styles/ranking.css';
import './styles/brand.css';
import './styles/article.css';
import './styles/mobile.css';

function setupEdgeNovaRandomRedirect() {
  if (typeof window === 'undefined') return;
  const win = window as Window & { __edgeNovaRandomBound?: boolean };
  if (win.__edgeNovaRandomBound) return;
  win.__edgeNovaRandomBound = true;

  const randomizeAnchor = (event: MouseEvent) => {
    const target = event.target as HTMLElement | null;
    const anchor = target?.closest?.('a[href*="edgenovaaff.cc"]') as HTMLAnchorElement | null;
    if (!anchor) return;
    anchor.href = getRandomEdgeNovaUrl();
  };

  document.addEventListener('click', randomizeAnchor, true);
  document.addEventListener('auxclick', randomizeAnchor, true);
}

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('HomePortal', HomePortal);
    app.component('RankingTable', RankingTable);
    app.component('BrandsDirectory', BrandsDirectory);
    app.component('BrandDetail', BrandDetail);
    app.component('PlansMatrix', PlansMatrix);
    app.component('CompareTool', CompareTool);
    app.component('AiToolsHub', AiToolsHub);
    app.component('ClientsHub', ClientsHub);
    app.component('FaqCenter', FaqCenter);
    app.component('PagefindSearch', PagefindSearch);
    setupEdgeNovaRandomRedirect();
  },
} satisfies Theme;
