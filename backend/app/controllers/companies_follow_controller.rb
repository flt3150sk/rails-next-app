class CompaniesFollowController < ApplicationController
  before_action :authorize

  # GET /companies/:id/follow
  def show
    company = Company.find(params[:id])
    follow = Follow.find_by(user_id: current_user.id, company_id: company.id)

    render json: {
      is_following: follow.present?,
      company: {
        id: company.id,
        name: company.name
      }
    }, status: :ok
  end

  # POST /companies/:id/follow
  def create
    company = Company.find(params[:id])
    follow = Follow.find_by(user_id: current_user.id, company_id: company.id)

    if follow
      # フォロー済みの場合は削除（アンフォロー）
      follow.destroy
      render json: {
        message: 'Unfollowed successfully',
        is_following: false
      }, status: :ok
    else
      # フォローしていない場合は作成（フォロー）
      follow = Follow.create!(user_id: current_user.id, company_id: company.id)
      render json: {
        message: 'Followed successfully',
        is_following: true
      }, status: :created
    end
  end
end
