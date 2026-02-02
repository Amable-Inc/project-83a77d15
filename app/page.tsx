'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, Leaf, Truck, Award, Star } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-white">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-yellow-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <span className="text-4xl">🍌</span>
              <span className="text-2xl font-bold text-yellow-600">BananaBay</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#products" className="text-gray-700 hover:text-yellow-600 transition">Products</a>
              <a href="#about" className="text-gray-700 hover:text-yellow-600 transition">About</a>
              <a href="#reviews" className="text-gray-700 hover:text-yellow-600 transition">Reviews</a>
            </div>
            <Button className="bg-yellow-500 hover:bg-yellow-600">
              <ShoppingCart className="mr-2 h-4 w-4" />
              Cart (0)
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-yellow-100 text-yellow-800 hover:bg-yellow-200">
                Fresh from the Farm
              </Badge>
              <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6">
                Premium Bananas
                <span className="block text-yellow-600">Delivered Fresh</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Experience the finest, hand-picked bananas delivered straight to your door. 
                Naturally ripened, perfectly yellow, and absolutely delicious.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-lg">
                  Shop Now
                  <ShoppingCart className="ml-2 h-5 w-5" />
                </Button>
                <Button size="lg" variant="outline" className="border-yellow-500 text-yellow-600 hover:bg-yellow-50 text-lg">
                  Learn More
                </Button>
              </div>
              <div className="mt-8 flex items-center space-x-6">
                <div className="flex -space-x-2">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-10 h-10 rounded-full bg-yellow-200 border-2 border-white flex items-center justify-center text-xl">
                      🍌
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex text-yellow-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-600">10,000+ Happy Customers</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative w-full h-[500px] rounded-3xl overflow-hidden bg-gradient-to-br from-yellow-200 to-yellow-400 p-8 shadow-2xl">
                <div className="text-9xl absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  🍌
                </div>
                <div className="absolute bottom-4 right-4 bg-white rounded-2xl p-4 shadow-lg">
                  <p className="text-sm text-gray-600">Starting at</p>
                  <p className="text-3xl font-bold text-yellow-600">$2.99/lb</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-100 rounded-full mb-4">
                <Leaf className="h-8 w-8 text-yellow-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">100% Organic</h3>
              <p className="text-gray-600">
                Grown without pesticides or harmful chemicals. Pure, natural bananas.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-100 rounded-full mb-4">
                <Truck className="h-8 w-8 text-yellow-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-gray-600">
                Same-day delivery available. Get your bananas fresh within hours.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-100 rounded-full mb-4">
                <Award className="h-8 w-8 text-yellow-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Quality Guaranteed</h3>
              <p className="text-gray-600">
                Every banana is hand-selected for perfect ripeness and quality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 bg-gradient-to-b from-white to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Banana Selection</h2>
            <p className="text-xl text-gray-600">Choose from our premium varieties</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Product Card 1 */}
            <Card className="overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-64 bg-gradient-to-br from-yellow-300 to-yellow-500 flex items-center justify-center text-8xl">
                🍌
              </div>
              <CardHeader>
                <CardTitle>Cavendish Bananas</CardTitle>
                <CardDescription>Classic yellow bananas, perfect for everyday snacking</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center text-yellow-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                    <span className="ml-2 text-gray-600 text-sm">(523 reviews)</span>
                  </div>
                  <p className="text-3xl font-bold text-yellow-600">$2.99<span className="text-lg text-gray-500">/lb</span></p>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-yellow-500 hover:bg-yellow-600">
                  Add to Cart
                </Button>
              </CardFooter>
            </Card>

            {/* Product Card 2 */}
            <Card className="overflow-hidden hover:shadow-xl transition-shadow border-2 border-yellow-500 relative">
              <Badge className="absolute top-4 right-4 z-10 bg-red-500">Most Popular</Badge>
              <div className="h-64 bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center text-8xl">
                🍌
              </div>
              <CardHeader>
                <CardTitle>Organic Bananas</CardTitle>
                <CardDescription>Certified organic, grown with sustainable practices</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center text-yellow-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                    <span className="ml-2 text-gray-600 text-sm">(891 reviews)</span>
                  </div>
                  <p className="text-3xl font-bold text-yellow-600">$4.99<span className="text-lg text-gray-500">/lb</span></p>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-yellow-500 hover:bg-yellow-600">
                  Add to Cart
                </Button>
              </CardFooter>
            </Card>

            {/* Product Card 3 */}
            <Card className="overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-64 bg-gradient-to-br from-yellow-200 to-yellow-400 flex items-center justify-center text-8xl">
                🍌
              </div>
              <CardHeader>
                <CardTitle>Baby Bananas</CardTitle>
                <CardDescription>Sweet, bite-sized bananas perfect for snacks</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center text-yellow-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                    <span className="ml-2 text-gray-600 text-sm">(347 reviews)</span>
                  </div>
                  <p className="text-3xl font-bold text-yellow-600">$3.99<span className="text-lg text-gray-500">/lb</span></p>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-yellow-500 hover:bg-yellow-600">
                  Add to Cart
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
            <p className="text-xl text-gray-600">Join thousands of satisfied banana lovers</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Sarah Johnson", review: "Best bananas I've ever had! Always fresh and perfectly ripe.", rating: 5 },
              { name: "Mike Chen", review: "The organic bananas are amazing. Worth every penny!", rating: 5 },
              { name: "Emma Davis", review: "Fast delivery and excellent quality. My family loves them!", rating: 5 }
            ].map((testimonial, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-center space-x-2 mb-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-500 fill-current" />
                    ))}
                  </div>
                  <CardTitle>{testimonial.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">"{testimonial.review}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-yellow-400 to-yellow-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Go Bananas?</h2>
          <p className="text-xl text-yellow-100 mb-8">
            Get 15% off your first order when you sign up today!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-6 py-3 rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-yellow-600 flex-grow max-w-md"
            />
            <Button size="lg" className="bg-white text-yellow-600 hover:bg-gray-100 text-lg">
              Get 15% Off
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <span className="text-4xl">🍌</span>
                <span className="text-2xl font-bold">BananaBay</span>
              </div>
              <p className="text-gray-400">
                Your premium source for the freshest, most delicious bananas.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Shop</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-yellow-500">All Bananas</a></li>
                <li><a href="#" className="hover:text-yellow-500">Organic</a></li>
                <li><a href="#" className="hover:text-yellow-500">Special Deals</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-yellow-500">About Us</a></li>
                <li><a href="#" className="hover:text-yellow-500">Contact</a></li>
                <li><a href="#" className="hover:text-yellow-500">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-yellow-500">FAQ</a></li>
                <li><a href="#" className="hover:text-yellow-500">Shipping</a></li>
                <li><a href="#" className="hover:text-yellow-500">Returns</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 BananaBay. All rights reserved. Made with 🍌 and ❤️</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
