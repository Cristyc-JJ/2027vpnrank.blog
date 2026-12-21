<script setup lang="ts">
import { onMounted, ref } from 'vue';

const devHint = ref(false);

onMounted(() => {
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = '/pagefind/pagefind-ui.css';
  document.head.appendChild(link);

  const script = document.createElement('script');
  script.src = '/pagefind/pagefind-ui.js';
  script.onload = () => {
    const win = window as any;
    if (win.PagefindUI) {
      new win.PagefindUI({
        element: '#ri-pagefind-search',
        showSubResults: true,
        translations: {
          placeholder: '搜索 12 家机场品牌、套餐价格、AI 工具、客户端与教程...',
          zero_results: '未找到与 “[SEARCH_TERM]” 相关的内容',
        },
      });
    }
  };
  script.onerror = () => {
    devHint.value = true;
  };
  document.head.appendChild(script);
});
</script>

<template>
  <div class="ri-search-wrap">
    <div id="ri-pagefind-search"></div>
    <div v-if="devHint" class="ri-disclosure" style="margin-top:16px;">
      当前为开发预览模式（尚未生成 <code>/pagefind/</code> 静态索引）。执行 <code>npm run build</code> 后即可启用完整 Pagefind 全文搜索。
    </div>
  </div>
</template>
