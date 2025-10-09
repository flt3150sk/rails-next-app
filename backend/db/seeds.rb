# User 2件
User.create!([
  {
    name: "田中太郎",
    email: "tanaka@example.com",
    password: "password123",
    password_confirmation: "password123"
  },
  {
    name: "佐藤花子",
    email: "sato@example.com",
    password: "password123",
    password_confirmation: "password123"
  }
])

puts "Created #{User.count} users"

# Company 30件
companies = [
  "株式会社テクノロジー",
  "株式会社イノベーション",
  "株式会社フューチャー",
  "株式会社デジタル",
  "株式会社クリエイティブ",
  "株式会社ソリューション",
  "株式会社システム",
  "株式会社エンジニアリング",
  "株式会社コンサルティング",
  "株式会社マーケティング",
  "株式会社デザイン",
  "株式会社メディア",
  "株式会社コミュニケーション",
  "株式会社ビジネス",
  "株式会社ストラテジー",
  "株式会社グローバル",
  "株式会社インターナショナル",
  "株式会社アドバンス",
  "株式会社プログレス",
  "株式会社サクセス",
  "株式会社エクセレンス",
  "株式会社プレミアム",
  "株式会社スタンダード",
  "株式会社ベーシック",
  "株式会社プロフェッショナル",
  "株式会社エキスパート",
  "株式会社スペシャリスト",
  "株式会社マスター",
  "株式会社リーダー",
  "株式会社パートナー"
]

companies.each do |name|
  Company.create!(name: name)
end

puts "Created #{Company.count} companies"
