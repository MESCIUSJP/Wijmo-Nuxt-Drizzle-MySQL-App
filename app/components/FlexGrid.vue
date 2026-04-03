<script setup lang="ts">
import { ref, onMounted } from 'vue'
import '@mescius/wijmo.styles/wijmo.css'
import '@mescius/wijmo.cultures/wijmo.culture.ja'

import * as wjCore from '@mescius/wijmo'
import { WjFlexGrid, WjFlexGridColumn } from '@mescius/wijmo.vue2.grid'
import { WjFlexGridFilter } from '@mescius/wijmo.vue2.grid.filter'

type OrderItem = {
  id: number
  product: string
  price: number
  quantity: number
  orderdate: Date
}

const config = useRuntimeConfig()

//wjCore.setLicenseKey('ここにWijmoのライセンスキーを設定します')
// Wijmoライセンスキーの設定
wjCore.setLicenseKey(config.public.wijmoLicenseKey || '');

const cv = ref<wjCore.CollectionView<OrderItem> | null>(null)
const loading = ref(true)

async function load() {
  loading.value = true
  const response = await fetch('/api/orderdata')
  const text = await response.text()
  const rows = JSON.parse(text, reviver) as OrderItem[]
  cv.value = new wjCore.CollectionView(rows, { trackChanges: true, pageSize: 15 })
  loading.value = false
}

onMounted(load)

async function saveChanges() {
  if (!cv.value) return

  const view = cv.value
  const url = '/api/orderdata'

  // orderdateをISO 文字列へ正規化する
  const normalizeOrderdate = (v: any): string => {
    if (v instanceof Date) return v.toISOString()

    if (typeof v === 'string') {
      const s = v.trim()
      const normalized = s.replace(/\//g, '-')
      const d = new Date(normalized)
      if (!isNaN(d.getTime())) return d.toISOString()
    }

    const d = new Date(v)
    if (!isNaN(d.getTime())) return d.toISOString()

    throw new Error('受注日が未入力、または日付形式が不正です。')
  }

  // 追加
  await Promise.all(
    view.itemsAdded.map((x: any) =>
      fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...x, orderdate: normalizeOrderdate(x.orderdate) }),
      })
    )
  )

  // 更新
  await Promise.all(
    view.itemsEdited.map((x: any) =>
      fetch(`${url}/${x.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...x, orderdate: normalizeOrderdate(x.orderdate) }),
      })
    )
  )

  // 削除
  await Promise.all(
    view.itemsRemoved.map((x: any) =>
      fetch(`${url}/${x.id}`, { method: 'DELETE' })
    )
  )

  await load()
  if (view.itemsEdited.length > 0)
    alert(view.itemsEdited.length + "件のデータを更新しました。");
  if (view.itemsAdded.length > 0)
    alert(view.itemsAdded.length + "件のデータを登録しました。");
  if (view.itemsRemoved.length > 0)
    alert(view.itemsRemoved.length + "件のデータを削除しました。");
}

// 日付文字列をDate型に変換するreviver関数
function reviver(key: string, val: any) {
  if (
    typeof val === "string" &&
    /^\d{4}-\d{2}-\d{2}T.*/.test(val)
  ) {
    return new Date(Date.parse(val));
  }
  return val;
}
</script>

<template>
  <div class="space-y-3">
    <div class="flex gap-2 items-center">
      <button
        class="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        :disabled="loading || !cv" @click="saveChanges">
        更新
      </button>
      <span v-if="loading">Loading...</span>
    </div>

    <wj-flex-grid v-if="cv" :itemsSource="cv" :allowAddNew="true" :allowDelete="true" style="width: 785px">
      <wj-flex-grid-filter />
      <wj-flex-grid-column header="ID" binding="id" :isReadOnly="true" :width="80" />
      <wj-flex-grid-column header="製品名" binding="product" :width="240" />
      <wj-flex-grid-column header="単価" binding="price" :width="120" />
      <wj-flex-grid-column header="数量" binding="quantity" :width="120" />
      <wj-flex-grid-column header="受注日" binding="orderdate" :width="180" />
    </wj-flex-grid>
  </div>
</template>