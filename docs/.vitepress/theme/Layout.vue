<script setup lang="ts">
import DefaultTheme from 'vitepress/theme';
import { useData } from 'vitepress';
import AsideSponsor from './components/AsideSponsor.vue';
import SiteFooter from './components/SiteFooter.vue';

const { Layout } = DefaultTheme;
const { frontmatter } = useData();
</script>

<template>
  <Layout>
    <template #aside-outline-after>
      <AsideSponsor v-if="frontmatter.layout !== 'home' && frontmatter.hideSponsorRail !== true" />
    </template>
    <template #layout-bottom>
      <SiteFooter />
    </template>
  </Layout>
</template>
