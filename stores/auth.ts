import { defineStore } from 'pinia'

/**
 * 認証されたユーザーを表すインターフェース
 * @interface AuthUser
 */
export interface AuthUser {
  /** CognitoからのユーザーのユニークID */
  sub?: string
  /** ユーザーのメールアドレス */
  email?: string
  /** ユーザーの表示名 */
  name?: string
  /** Cognitoからの追加ユーザープロパティ */
  [key: string]: any
}

/**
 * 認証状態とユーザーデータを管理するPiniaストア
 * ログイン/ログアウト状態、アクセストークン、ユーザー情報を処理
 * データはブラウザセッション間で永続化される
 */
export const useAuthStore = defineStore('auth', {
  state: () => ({
    /** ユーザーが現在認証されているかどうか */
    isAuthenticated: false,
    /** 現在の認証済みユーザーデータ */
    user: null as AuthUser | null,
    /** CognitoからのOAuth2アクセストークン */
    accessToken: null as string | null,
    /** 表示用のユーザーのメールアドレス */
    email: null as string | null
  }),
  
  actions: {
    /**
     * ログイン成功後に認証データを設定
     * ユーザー状態、トークン、認証ステータスを更新
     * @param authData - OAuth2フローからの認証データ
     * @param authData.access_token - OAuth2アクセストークン
     * @param authData.email - ユーザーのメールアドレス
     * @param authData.sub - ユーザーのユニークID
     */
    setAuthData(authData: Record<string, any>) {
      this.accessToken = authData.access_token
      this.email = authData.email
      this.isAuthenticated = true
      this.user = { 
        email: authData.email,
        sub: authData.sub 
      }
    },
    
    /**
     * すべての認証データをクリアしてユーザーをログアウト
     * すべての状態プロパティを初期値にリセット
     */
    logout() {
      this.isAuthenticated = false
      this.user = null
      this.accessToken = null
      this.email = null
    }
  },
  
  /** ブラウザセッション間での状態永続化を有効化 */
  persist: true
})
