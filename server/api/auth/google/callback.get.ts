/**
 * Cognito OAuth2トークンレスポンスのインターフェース
 * Cognitoの/oauth2/tokenエンドポイントから返されるトークンの構造を表す
 */
interface CognitoTokenResponse {
  /** API呼び出し用のOAuth2アクセストークン */
  access_token: string
  /** ユーザークレームを含むJWT IDトークン */
  id_token: string
  /** トークンの種類（通常は"Bearer"） */
  token_type: string
  /** トークンの有効期限（秒） */
  expires_in: number
  /** トークン更新用のオプションのリフレッシュトークン */
  refresh_token?: string
}

/**
 * デコードされたJWT IDトークンペイロードのインターフェース
 * IDトークンから抽出されたユーザー情報を含む
 */
interface IdTokenPayload {
  /** ユーザーのメールアドレス */
  email?: string
  /** ユーザーのユニークID（subject） */
  sub?: string
  /** 追加のJWTクレーム */
  [key: string]: any
}

/**
 * Google OAuth2コールバックエンドポイントハンドラー
 * Google/Cognitoリダイレクトからの認証コードを処理し、アクセストークンと交換
 * 
 * フロー:
 * 1. OAuth2リダイレクトから認証コードを受信
 * 2. Cognitoのトークンエンドポイント経由でコードをアクセストークンと交換
 * 3. IDトークンをデコードしてユーザー情報を抽出
 * 4. 認証データと共にフロントエンドにリダイレクト
 * 
 * @param event - Nuxtイベントハンドラーコンテキスト
 * @returns 認証データと共にフロントエンドへのリダイレクトレスポンス
 * @throws {400} 認証コードが不足している場合
 * @throws {500} トークン交換が失敗した場合
 */
export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const config = useRuntimeConfig()
  
  if (!query.code) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Authorization code is required'
    })
  }

  try {
    const tokenEndpoint = `https://${config.public.cognitoDomain}/oauth2/token`
    
    const tokenParams = new URLSearchParams({
      grant_type: 'authorization_code',
      client_id: config.public.cognitoUserPoolClientId,
      code: query.code as string,
      redirect_uri: `${config.public.domain}/api/auth/google/callback`
    })

    const credentials = `${config.public.cognitoUserPoolClientId}:${config.cognitoUserPoolClientSecret}`
    const basicAuth = Buffer.from(credentials).toString('base64')

    const tokenResponse = await $fetch<CognitoTokenResponse>(tokenEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Authorization': `Basic ${basicAuth}`
      },
      body: tokenParams.toString()
    })

    let userEmail = 'user@example.com'
    
    if (tokenResponse.id_token) {
      try {
        const idTokenPayload: IdTokenPayload = JSON.parse(atob(tokenResponse.id_token.split('.')[1]))
        userEmail = idTokenPayload.email || userEmail
      } catch (e) {
        console.warn('Failed to decode id_token:', e)
      }
    }

    const authData = {
      access_token: tokenResponse.access_token,
      email: userEmail,
      id_token: tokenResponse.id_token,
      token_type: tokenResponse.token_type,
      expires_in: tokenResponse.expires_in
    }
    
    const redirectUrl = new URL('/', config.public.domain)
    redirectUrl.searchParams.set('auth_data', JSON.stringify(authData) as string)
  
  return sendRedirect(event, redirectUrl.toString())
    
  } catch (error) {
    console.error('Token exchange failed:', error)
    throw createError({
      statusCode: 500,
      statusMessage: 'Authentication failed'
    })
  }
})
