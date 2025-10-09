class User < ApplicationRecord
  has_secure_password

  has_many :follows, dependent: :destroy
  has_many :companies, through: :follows
end
