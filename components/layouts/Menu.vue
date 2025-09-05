<template>
  <v-navigation-drawer
    v-model="drawerModel"
    :location="drawerLocation"
    :style="drawerStyle"
    color="#ffffff"
    theme="dark"
    :elevation="8"
  >
    <v-list nav density="compact">
      <!-- テスト環境マーク -->
      <v-list-item v-if="config.public.systemMode === 'T'">
        <v-btn
          color="red"
          class="text-white w-100"
          size="small"
          height="32"
          style="word-break: break-all; white-space: normal;"
        >
          <v-spacer />
          <v-icon size="small" icon="mdi-hammer-wrench" />
          &nbsp;Test Mode
          <v-spacer />
        </v-btn>
      </v-list-item>
  
      <!-- ステージング環境マーク -->
      <v-list-item v-if="config.public.systemMode === 'S'">
        <v-btn
          color="amber"
          class="text-black w-100"
          size="small"
          height="32"
          style="word-break: break-all; white-space: normal;"
        >
          <v-spacer />
          <v-icon icon="mdi-aws" />
          &nbsp;Staging Mode
          <v-spacer />
        </v-btn>
      </v-list-item>
  
      <!-- トップ -->
      <v-list-item
        :to="{ path: '/' }"
        prepend-icon="mdi-apps"
        title="Top"
        style="word-break: break-all; white-space: normal;"
      />
  
      <!-- システム -->
      <v-list-group>
        <template #activator="{ props }">
          <v-list-item
            v-bind="props"
            v-if="isConnected === true"
            prepend-icon="mdi-cogs"
            title="システム"
            style="word-break: break-all; white-space: normal;"
          />
        </template>
  
        <v-list-item
          :to="{ path: '/versionManager' }"
          title="バージョン管理"
          style="word-break: break-all; white-space: normal;"
        />
        <v-list-item
          :to="{ path: '/maintenances' }"
          title="SMM設定"
          style="word-break: break-all; white-space: normal;"
        />
        <v-list-item
          :to="{ path: '/notices' }"
          title="お知らせ登録"
          style="word-break: break-all; white-space: normal;"
        />
        <v-list-item
          :to="{ path: '/dictionary' }"
          title="辞書登録"
          style="word-break: break-all; white-space: normal;"
        />
        <v-list-item
          :to="{ path: '/faq' }"
          title="FAQ登録"
          style="word-break: break-all; white-space: normal;"
        />
      </v-list-group>
  
      <!-- 入出金消込 -->
      <v-list-group>
        <template #activator="{ props }">
          <v-list-item
            v-bind="props"
            v-if="isConnected === true"
            prepend-icon="mdi-account-credit-card-outline"
            :title="`入出金消込`"
            style="word-break: break-all; white-space: normal;"
          >
            <template #append>
              <v-badge color="green" :content="dataBadge[5].badge" :model-value="!!dataBadge[5].badge" />
            </template>
          </v-list-item>
        </template>
  
        <v-list-item
          :to="{ path: '/unsettledOrder' }"
          style="word-break: break-all; white-space: normal;"
        >
          <template #title>
            注文&nbsp;&nbsp;
            <v-badge color="green" :content="dataBadge[0].badge" :model-value="!!dataBadge[0].badge" />
          </template>
        </v-list-item>
  
        <v-list-item
          :to="{ path: '/affiliatePayments' }"
          style="word-break: break-all; white-space: normal;"
        >
          <template #title>
            アフィリエイト報酬&nbsp;&nbsp;
            <v-badge color="green" :content="dataBadge[1].badge" :model-value="!!dataBadge[1].badge" />
          </template>
        </v-list-item>
  
        <v-list-item
          :to="{ path: '/partialPayout' }"
          style="word-break: break-all; white-space: normal;"
        >
          <template #title>
            部分ペイアウト&nbsp;&nbsp;
            <v-badge color="green" :content="dataBadge[6].badge" :model-value="!!dataBadge[6].badge" />
          </template>
        </v-list-item>
      </v-list-group>
  
      <!-- 顧客 -->
      <v-list-group>
        <template #activator="{ props }">
          <v-list-item
            v-bind="props"
            v-if="isConnected === true"
            prepend-icon="mdi-account"
            title="顧客"
            style="word-break: break-all; white-space: normal;"
          />
        </template>
  
        <v-list-item :to="{ path: '/customers' }" title="顧客一覧" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/leads' }" title="見込み顧客一覧" style="word-break: break-all; white-space: normal;" />
  
        <v-list-item
          v-if="isAdmin"
          :to="{ path: '/documentConsentReset' }"
          title="重要文章類 リセット"
          style="word-break: break-all; white-space: normal;"
        />
        <v-list-item
          :to="{ path: '/termsAgreementHistory' }"
          title="重要文章類同意状況"
          style="word-break: break-all; white-space: normal;"
        />
      </v-list-group>
  
      <!-- セールス -->
      <v-list-group>
        <template #activator="{ props }">
          <v-list-item
            v-bind="props"
            v-if="isConnected === true"
            prepend-icon="mdi-account-details"
            title="セールス"
            style="word-break: break-all; white-space: normal;"
          />
        </template>
  
        <v-list-item :to="{ path: '/lpInfomation' }" title="LP情報" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/media' }" title="メディア一覧" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/accessLog' }" title="アクセス解析" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/campaign' }" title="キャンペーン一覧" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/campaignEntries' }" title="キャンペーンエントリー" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/affiliateLog' }" title="アフィリエイト検索" style="word-break: break-all; white-space: normal;" />
      </v-list-group>
  
      <!-- トレーディング -->
      <v-list-group>
        <template #activator="{ props }">
          <v-list-item
            v-bind="props"
            v-if="isConnected === true"
            prepend-icon="mdi-finance"
            title="トレーディング"
            style="word-break: break-all; white-space: normal;"
          />
        </template>
  
        <v-list-item :to="{ path: '/marketMakingSetting' }" title="マーケットメイキング設定" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/limitSetting' }" title="指値設定" />
        <v-list-item :to="{ path: '/marketingLog' }" title="ログ" />
      </v-list-group>
  
      <!-- マイニングブースト -->
      <v-list-group>
        <template #activator="{ props }">
          <v-list-item
            v-bind="props"
            v-if="isConnected === true"
            prepend-icon="mdi-rocket-launch"
            title="マイニングブースト"
            style="word-break: break-all; white-space: normal;"
          />
        </template>
  
        <v-list-item :to="{ path: '/miningBoostBalance' }" title="確定運用残高" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/miningBoostBalanceDiff' }" title="確定運用残高差分" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/miningBoostBalanceDetails' }" title="確定運用残高詳細" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/miningBoostRewards' }" title="月次マイニングブースト報酬登録" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/miningBoostRewardsTotal' }" title="マイニングブースト報酬付与合計" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/miningPoolBalance' }" title="マイニングプール残高" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/coinChangeHistory' }" title="コイン変更履歴" style="word-break: break-all; white-space: normal;" />
      </v-list-group>
  
      <!-- 代理店 -->
      <v-list-group>
        <template #activator="{ props }">
          <v-list-item
            v-bind="props"
            v-if="isConnected === true"
            prepend-icon="mdi-charity"
            title="代理店"
            style="word-break: break-all; white-space: normal;"
          />
        </template>
  
        <v-list-item :to="{ path: '/partnerList' }" title="代理店一覧" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/partnerRewardsPattern' }" title="報酬パターン" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/partnerRewardsSummary' }" title="リワードサマリー" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/partnerRewardsDetails' }" title="リワード詳細" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/partnerSalesRewardsDetails' }" title="販売報酬詳細" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/partnersMaintenanceFeeDetails' }" title="保守報酬詳細" style="word-break: break-all; white-space: normal;" />
      </v-list-group>
  
      <!-- 生産 -->
      <v-list-group>
        <template #activator="{ props }">
          <v-list-item
            v-bind="props"
            v-if="isConnected === true"
            prepend-icon="mdi-package-variant-closed-check"
            title="生産"
            style="word-break: break-all; white-space: normal;"
          >
            <template #append>
              <v-badge color="red" :content="dataBadge[3].badge" :model-value="dataBadge[3].badge >= 1" />
            </template>
          </v-list-item>
        </template>
  
        <v-list-item :to="{ path: '/noShipped' }" style="word-break: break-all; white-space: normal;">
          <template #title>
            未出荷ワーカー一覧 &nbsp;<br />&nbsp;
            <v-badge color="red" :content="dataBadge[3].badge" :model-value="!!dataBadge[3].badge" />
          </template>
        </v-list-item>
  
        <v-list-item :to="{ path: '/location' }" title="ロケーション一覧" style="word-break: break-all; white-space: normal;" />
      </v-list-group>
  
      <!-- ワーカー -->
      <v-list-group>
        <template #activator="{ props }">
          <v-list-item
            v-bind="props"
            v-if="isConnected === true"
            prepend-icon="mdi-desktop-classic"
            title="ワーカー"
            style="word-break: break-all; white-space: normal;"
          >
            <template #append>
              <v-badge color="red" :content="dataBadge[2].badge" :model-value="dataBadge[2].badge >= 1" />
            </template>
          </v-list-item>
        </template>
  
        <v-list-item :to="{ path: '/workersList' }" title="ワーカー一覧" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/shirushiWorks' }" title="非稼働ワーカー一覧" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/shirushiMining' }" title="ワーカー通信状況" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/miningSearch' }" title="通信状況 検索" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/changesOwner' }" title="オーナー変更" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/workersDuplicate' }" style="word-break: break-all; white-space: normal;">
          <template #title>
            重複通信ワーカー&nbsp;&nbsp;
            <v-badge color="red" :content="dataBadge[2].badge" :model-value="!!dataBadge[2].badge" />
          </template>
        </v-list-item>
        <v-list-item :to="{ path: '/licenceDaysRemaining' }" title="ワーカー残日数" style="word-break: break-all; white-space: normal;" />
      </v-list-group>
  
      <!-- セキュリティ -->
      <v-list-group>
        <template #activator="{ props }">
          <v-list-item
            v-bind="props"
            v-if="isConnected === true"
            prepend-icon="mdi-security"
            title="セキュリティ"
            style="word-break: break-all; white-space: normal;"
          />
        </template>
  
        <v-list-item :to="{ path: '/blockIpPermanent' }" title="IP永久ブロック" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/blockIpTemporary' }" title="IP一時ブロック" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/customerActions' }" title="顧客アクション" style="word-break: break-all; white-space: normal;" />
      </v-list-group>
  
      <!-- ショップ -->
      <v-list-group>
        <template #activator="{ props }">
          <v-list-item
            v-bind="props"
            v-if="isConnected === true"
            prepend-icon="mdi-cart"
            title="ショップ"
            style="word-break: break-all; white-space: normal;"
          />
        </template>
  
        <v-list-item :to="{ path: '/productList' }" title="製品一覧" style="word-break: break-all; white-space: normal;" />
      </v-list-group>
  
      <!-- コイン -->
      <v-list-group>
        <template #activator="{ props }">
          <v-list-item
            v-bind="props"
            v-if="isConnected === true"
            prepend-icon="mdi-circle-multiple"
            title="コイン"
            style="word-break: break-all; white-space: normal;"
          />
        </template>
  
        <v-list-item :to="{ path: '/pricesDaily1d' }" title="ヒストリカルプライス1d" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/pricesHourly' }" title="ヒストリカルプライス1h" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/pricesTick' }" title="ヒストリカルプライスtick" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/coinList' }" title="コイン一覧" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/coinPairList' }" title="コインペア一覧" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/updatePrice' }" title="価格更新ページ" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/createPrice' }" title="前日価格挿入ページ" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/priceSource' }" title="価格ソース" style="word-break: break-all; white-space: normal;" />
      </v-list-group>
  
      <!-- リワード -->
      <v-list-group>
        <template #activator="{ props }">
          <v-list-item
            v-bind="props"
            v-if="isConnected === true"
            prepend-icon="mdi-hand-coin"
            title="リワード"
            style="word-break: break-all; white-space: normal;"
          />
        </template>
  
        <v-list-item :to="{ path: '/allBalance' }" title="残高一覧" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/allRewards' }" title="リワード一覧" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/rewardsPer' }" title="一台あたりリワード一覧" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/rewardsSummary' }" title="リワードサマリー" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/payoutPredict' }" title="ペイアウト予測" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/procurementCoin' }" title="調達コイン" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/historicalPerformance3.0' }" title="過去利回り" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/rewardAdjustment' }" title="リワード調整" style="word-break: break-all; white-space: normal;" />
      </v-list-group>
  
      <!-- 注文 -->
      <v-list-group>
        <template #activator="{ props }">
          <v-list-item
            v-bind="props"
            v-if="isConnected === true"
            prepend-icon="mdi-order-bool-ascending"
            title="注文"
            style="word-break: break-all; white-space: normal;"
          >
            <template #append>
              <v-badge color="red" :content="dataBadge[0].badge" :model-value="!!dataBadge[0].badge" />
            </template>
          </v-list-item>
        </template>
  
        <v-list-item :to="{ path: '/orderList' }" title="注文一覧" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/unsettledOrder' }" style="word-break: break-all; white-space: normal;">
          <template #title>
            未決済注文&nbsp;&nbsp;
            <v-badge color="red" :content="dataBadge[0].badge" :model-value="!!dataBadge[0].badge" />
          </template>
        </v-list-item>
        <v-list-item :to="{ path: '/orderDelete' }" title="注文取り消し" style="word-break: break-all; white-space: normal;" />
      </v-list-group>
  
      <!-- エアドロップ -->
      <v-list-group>
        <template #activator="{ props }">
          <v-list-item
            v-bind="props"
            v-if="isConnected === true"
            prepend-icon="mdi-send"
            title="エアドロップ"
            style="word-break: break-all; white-space: normal;"
          />
        </template>
  
        <v-list-item :to="{ path: '/prices' }" title="キャンペーン" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/prices' }" title="対象者一覧" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/prices' }" title="送付" style="word-break: break-all; white-space: normal;" />
      </v-list-group>
  
      <!-- 管理者 -->
      <v-list-group>
        <template #activator="{ props }">
          <v-list-item
            v-bind="props"
            v-if="isConnected === true"
            prepend-icon="mdi-key-alert-outline"
            title="管理者"
            style="word-break: break-all; white-space: normal;"
          />
        </template>
  
        <v-list-item :to="{ path: '/administrators' }" title="管理者一覧" style="word-break: break-all; white-space: normal;" />
      </v-list-group>
  
      <!-- お問い合わせ -->
      <v-list-item
        v-if="isConnected === true"
        :to="{ path: '/inquiries' }"
        prepend-icon="mdi-contacts"
        style="word-break: break-all; white-space: normal;"
      >
        <template #title>
          お問い合わせ&nbsp;
          <v-badge color="red" :content="dataBadge[4].badge" :model-value="!!dataBadge[4].badge" />
        </template>
      </v-list-item>
  
      <!-- ウォレット -->
      <v-list-group>
        <template #activator="{ props }">
          <v-list-item
            v-bind="props"
            v-if="isConnected === true"
            prepend-icon="mdi-bank"
            title="ウォレット"
            style="word-break: break-all; white-space: normal;"
          />
        </template>
  
        <v-list-item :to="{ path: '/wallets' }" title="ウォレット" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/walletsBalance' }" title="ウォレット残高一覧" style="word-break: break-all; white-space: normal;" />
        <v-list-item :to="{ path: '/mints' }" title="トータルサプライ" style="word-break: break-all; white-space: normal;" />
      </v-list-group>
  
      <!-- アカウント -->
      <v-list-item
        v-if="isConnected === true"
        :to="{ path: '/account' }"
        prepend-icon="mdi-card-account-details"
        title="Account"
        style="word-break: break-all; white-space: normal;"
      />
  
      <!-- セッティング -->
      <v-list-item
        :to="{ path: '/setting' }"
        prepend-icon="mdi-cog"
        title="Setting"
        style="word-break: break-all; white-space: normal;"
      />
    </v-list>
  </v-navigation-drawer>
</template>

<script setup lang="ts">

const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true
  },
  drawerLocation: {
    type: String as () => 'left' | 'right' | 'start' | 'end' | 'top' | 'bottom',
    default: 'left'
  },
  drawerStyle: {
    type: Object,
    default: () => ({})
  },
})

const config = useRuntimeConfig()

/* ここから値をとりあえず入れているので
   実際のアプリケーションでは適切な状態管理を行う必要があります */
const isConnected = true // Todo: 接続状態のフラグ（実際のアプリケーションでは適切な状態管理を行う
// Todo: dataBadgeについてはAPIから取得する（実際のアプリケーションでは適切な状態管理を行う
const dataBadge: [
        { badge: number },
        { badge: number },
        { badge: number },
        { badge: number },
        { badge: number },
        { badge: number },
        { badge: number },
      ] = [
        { badge: 1 },
        { badge: 2 },
        { badge: 3 },
        { badge: 4 },
        { badge: 5 },
        { badge: 6 },
        { badge: 7 },
      ]
const isAdmin = true // Todo: 管理者フラグ（実際のアプリケーションでは適切な状態管理を行う
/* ここまで値をとりあえず入れているので
   実際のアプリケーションでは適切な状態管理を行う必要があります */

const emit = defineEmits(['update:modelValue'])

// v-modelと連携するcomputed
const drawerModel = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})
</script>

<style scoped>
/* 必要に応じてスタイルを追加 */
</style>