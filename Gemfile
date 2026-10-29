source "https://rubygems.org"

gem "jekyll", "~> 4.4"

# Needed to run `jekyll serve` on Ruby 3+
gem "webrick", "~> 1.8"

# Windows does not ship timezone data
platforms :windows, :jruby do
  gem "tzinfo", ">= 1", "< 3"
  gem "tzinfo-data"
end
