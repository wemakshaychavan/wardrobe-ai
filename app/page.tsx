import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      {/* Header */}
      <header className="container mx-auto px-4 py-6 flex justify-between items-center">
        <div className="text-2xl font-bold text-slate-900">Outfit AI</div>
        <nav className="space-x-6">
          <Link href="#features" className="text-slate-600 hover:text-slate-900">
            Features
          </Link>
          <Link href="#pricing" className="text-slate-600 hover:text-slate-900">
            Pricing
          </Link>
          <Link href="/login" className="text-slate-600 hover:text-slate-900">
            Login
          </Link>
          <Link
            href="/register"
            className="bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-800"
          >
            Get Started
          </Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
          Your AI Fashion Adviser
        </h1>
        <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
          Get personalized outfit recommendations based on your wardrobe, weather,
          and occasions. Look your best every day with AI-powered styling.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/register"
            className="bg-slate-900 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-slate-800"
          >
            Start Free Trial
          </Link>
          <Link
            href="#how-it-works"
            className="bg-white text-slate-900 px-8 py-3 rounded-lg text-lg font-semibold border-2 border-slate-200 hover:border-slate-300"
          >
            See How It Works
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold text-center text-slate-900 mb-12">
          Everything You Need to Look Your Best
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-xl shadow-sm">
            <div className="text-4xl mb-4">👔</div>
            <h3 className="text-xl font-semibold mb-2">Digital Wardrobe</h3>
            <p className="text-slate-600">
              Upload your clothing items and let AI automatically categorize and
              organize them for you.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-sm">
            <div className="text-4xl mb-4">🌤️</div>
            <h3 className="text-xl font-semibold mb-2">Weather-Based</h3>
            <p className="text-slate-600">
              Get outfit recommendations that match the weather conditions in your
              location.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-sm">
            <div className="text-4xl mb-4">✨</div>
            <h3 className="text-xl font-semibold mb-2">AI Styling</h3>
            <p className="text-slate-600">
              Receive expert styling tips and suggestions powered by advanced AI
              technology.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-sm">
            <div className="text-4xl mb-4">📸</div>
            <h3 className="text-xl font-semibold mb-2">Virtual Try-On</h3>
            <p className="text-slate-600">
              See how outfits look on you with AI-powered virtual try-on
              technology.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-sm">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-semibold mb-2">Style Analytics</h3>
            <p className="text-slate-600">
              Track your style evolution and get insights into your wardrobe usage.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-sm">
            <div className="text-4xl mb-4">🛍️</div>
            <h3 className="text-xl font-semibold mb-2">Smart Shopping</h3>
            <p className="text-slate-600">
              Get recommendations for items to complete your wardrobe and style.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="container mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold text-center text-slate-900 mb-12">
          Simple, Transparent Pricing
        </h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="bg-white p-8 rounded-xl shadow-sm border-2 border-slate-200">
            <h3 className="text-2xl font-bold mb-2">Free</h3>
            <div className="text-4xl font-bold mb-6">
              $0<span className="text-lg text-slate-600">/month</span>
            </div>
            <ul className="space-y-3 mb-8">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>3 outfit suggestions per day</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Basic wardrobe management</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Weather-based recommendations</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Daily notifications</span>
              </li>
            </ul>
            <Link
              href="/register"
              className="block w-full text-center bg-slate-200 text-slate-900 px-6 py-3 rounded-lg font-semibold hover:bg-slate-300"
            >
              Get Started
            </Link>
          </div>
          <div className="bg-slate-900 text-white p-8 rounded-xl shadow-lg border-2 border-slate-700">
            <div className="inline-block bg-yellow-400 text-slate-900 px-3 py-1 rounded-full text-sm font-semibold mb-2">
              POPULAR
            </div>
            <h3 className="text-2xl font-bold mb-2">Premium</h3>
            <div className="text-4xl font-bold mb-6">
              $7.99<span className="text-lg text-slate-400">/month</span>
            </div>
            <ul className="space-y-3 mb-8">
              <li className="flex items-start">
                <span className="text-green-400 mr-2">✓</span>
                <span>Unlimited outfit suggestions</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-400 mr-2">✓</span>
                <span>Virtual try-on feature</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-400 mr-2">✓</span>
                <span>Trend alerts & insights</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-400 mr-2">✓</span>
                <span>Wardrobe analytics</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-400 mr-2">✓</span>
                <span>Priority support</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-400 mr-2">✓</span>
                <span>Ad-free experience</span>
              </li>
            </ul>
            <Link
              href="/register?plan=premium"
              className="block w-full text-center bg-white text-slate-900 px-6 py-3 rounded-lg font-semibold hover:bg-slate-100"
            >
              Start Free Trial
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h4 className="font-bold text-lg mb-4">Outfit AI</h4>
              <p className="text-slate-400">
                Your personal AI fashion adviser for every occasion.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-slate-400">
                <li>
                  <Link href="#features">Features</Link>
                </li>
                <li>
                  <Link href="#pricing">Pricing</Link>
                </li>
                <li>
                  <Link href="#">How It Works</Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-slate-400">
                <li>
                  <Link href="#">About</Link>
                </li>
                <li>
                  <Link href="#">Blog</Link>
                </li>
                <li>
                  <Link href="#">Contact</Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-slate-400">
                <li>
                  <Link href="#">Privacy Policy</Link>
                </li>
                <li>
                  <Link href="#">Terms of Service</Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-slate-800 text-center text-slate-400">
            <p>&copy; 2025 Outfit AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
