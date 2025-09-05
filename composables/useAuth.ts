/**
 * Google OAuth2ログイン/ログアウトを処理する認証コンポーザブル
 * 認証フローの開始とユーザーセッション管理のメソッドを提供
 * @returns 認証メソッドを含むオブジェクト
 */
export const useAuth = () => {
  const config = useRuntimeConfig()
  
  /**
   * 必要なパラメータを含むCognito OAuth2ログインURLを構築
   * CognitoによるGoogle認証へのユーザーリダイレクト用URLを構築
   * @returns 完全なOAuth2認証URL
   */
  const buildCognitoLoginUrl = () => {
    const params = new URLSearchParams({
      client_id: config.public.cognitoUserPoolClientId,
      response_type: 'code',
      scope: 'email openid phone',
      redirect_uri: `${config.public.domain}/api/auth/google/callback`
    })
    
    return `https://${config.public.cognitoDomain}/login?${params.toString()}`
  }
  
  /**
   * CognitoへのリダイレクトによりOAuth2ログインフローを開始
   * 現在のウィンドウをGoogle認証ページにリダイレクト
   */
  const login = () => {
    const loginUrl = buildCognitoLoginUrl()
    window.location.href = loginUrl
  }
  
  /**
   * 認証状態をクリアして現在のユーザーをログアウト
   * Piniaストアから保存されたすべての認証データをクリア
   */
  const logout = () => {
    const authStore = useAuthStore()
    authStore.logout()
  }
  
  /**
   * OAuthコールバックからの認証データを処理
   * URLパラメータからの認証データの解析と保存を処理
   * @param authDataString - OAuthコールバックからの認証データを含むJSON文字列
   * @returns 
   */
  const processAuthCallback = async (authDataString: string) => {
    if (!authDataString) return
    
    try {
      const authData = JSON.parse(authDataString)
      const authStore = useAuthStore()
      authStore.setAuthData(authData)
      await navigateTo('/', { replace: true })
    } catch (error) {
      console.error('Failed to parse auth data:', error)
      throw error
    }
  }
  
  return { login, logout, buildCognitoLoginUrl, processAuthCallback }
}
