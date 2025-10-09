class CompaniesController < ApplicationController
  # GET /companies
  def index
    companies = Company.all
    render json: companies, status: :ok
  end
end
