class ApplicationController < ActionController::API
  include ActionController::Cookies

  private

  # 現在ログインしているユーザーを取得
  def current_user
    @current_user ||= User.find_by(id: session[:user_id]) if session[:user_id]
  end

  # ログイン状態を確認
  def logged_in?
    current_user.present?
  end

  # 認証が必要なアクションで使用
  def authorize
    unless logged_in?
      render json: { error: 'Please log in' }, status: :unauthorized
    end
  end
end
