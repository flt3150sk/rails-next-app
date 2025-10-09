Rails.application.routes.draw do
  # Define your application routes per the DSL in https://guides.rubyonrails.org/routing.html

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  get "up" => "rails/health#show", as: :rails_health_check

  # 認証
  post '/login', to: 'sessions#create'
  delete '/logout', to: 'sessions#destroy'

  # 企業
  get '/companies', to: 'companies#index'
  get '/companies/:id/follow', to: 'companies_follow#show'
  post '/companies/:id/follow', to: 'companies_follow#create'

  # Defines the root path route ("/")
  # root "posts#index"
end
