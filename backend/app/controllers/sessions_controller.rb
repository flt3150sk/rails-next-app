class SessionsController < ApplicationController
  # POST /login
  def create
    user = User.find_by(email: params[:email])

    if user&.authenticate(params[:password])
      session[:user_id] = user.id
      render json: {
        message: 'Logged in successfully',
        user: {
          id: user.id,
          name: user.name,
          email: user.email
        }
      }, status: :ok
    else
      render json: { error: 'Invalid email or password' }, status: :unauthorized
    end
  end

  # DELETE /logout
  def destroy
    session.delete(:user_id)
    render json: { message: 'Logged out successfully' }, status: :ok
  end
end
