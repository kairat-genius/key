import { motion } from "motion/react";
import { CheckCircle, Shield, Zap, Star } from "lucide-react";
import { Button } from "../components/ui/button";

const products = [
  {
    category: "Transponder Keys",
    description: "Advanced security chip keys that communicate with your vehicle's immobilizer system",
    items: [
      {
        name: "Basic Transponder Key",
        price: "From $120",
        features: [
          "Chip-enabled security",
          "Precision cut blade",
          "Programmed to your vehicle",
          "Tested before delivery",
        ],
        image: "https://images.unsplash.com/photo-1608754194294-aea8a730d84f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBrZXklMjBjdXR0aW5nJTIwbG9ja3NtaXRofGVufDF8fHx8MTc3MDgyMzU2N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      },
      {
        name: "High-Security Transponder",
        price: "From $180",
        features: [
          "Enhanced encryption",
          "Laser-cut blade",
          "Premium chip technology",
          "Anti-theft protection",
        ],
        image: "https://images.unsplash.com/photo-1718564427849-0bba176a63ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjYXIlMjBrZXlzfGVufDF8fHx8MTc3MDgyMzU2OHww&ixlib=rb-4.1.0&q=80&w=1080",
      },
    ],
  },
  {
    category: "Smart Key Fobs",
    description: "Keyless entry and push-button start systems for modern vehicles",
    items: [
      {
        name: "Standard Key Fob",
        price: "From $150",
        features: [
          "Remote lock/unlock",
          "Panic button",
          "Trunk release",
          "Full programming included",
        ],
        image: "https://images.unsplash.com/photo-1761264889404-a194af20ae90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjYXIlMjBrZXklMjBmb2J8ZW58MXx8fHwxNzcwODIzNTY4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      },
      {
        name: "Smart Key System",
        price: "From $250",
        features: [
          "Proximity unlock",
          "Push-button start",
          "Remote start capable",
          "Premium features",
        ],
        image: "https://images.unsplash.com/photo-1718564427849-0bba176a63ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjYXIlMjBrZXlzfGVufDF8fHx8MTc3MDgyMzU2OHww&ixlib=rb-4.1.0&q=80&w=1080",
      },
    ],
  },
  {
    category: "Key Accessories",
    description: "Replacement parts and accessories for your car keys",
    items: [
      {
        name: "Key Fob Shells",
        price: "From $25",
        features: [
          "Replace worn cases",
          "Multiple colors available",
          "OEM quality",
          "Easy installation",
        ],
        image: "https://images.unsplash.com/photo-1669024458127-a1c5f738fee6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdXRvbW90aXZlJTIwbG9ja3NtaXRoJTIwd29ya3Nob3B8ZW58MXx8fHwxNzcwODIzNTY4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      },
      {
        name: "Key Fob Batteries",
        price: "$10",
        features: [
          "All major brands",
          "Long-lasting power",
          "Professional installation",
          "Quick replacement",
        ],
        image: "https://images.unsplash.com/photo-1608754194294-aea8a730d84f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBrZXklMjBjdXR0aW5nJTIwbG9ja3NtaXRofGVufDF8fHx8MTc3MDgyMzU2N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      },
    ],
  },
];

const benefits = [
  {
    icon: Shield,
    title: "OEM Quality",
    description: "Original equipment manufacturer standards",
  },
  {
    icon: Zap,
    title: "Quick Service",
    description: "Same-day availability for most products",
  },
  {
    icon: CheckCircle,
    title: "Warranty",
    description: "All products backed by warranty",
  },
  {
    icon: Star,
    title: "Expert Install",
    description: "Professional programming and setup",
  },
];

export function Products() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">Our Products</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              High-quality car keys, key fobs, and accessories for all makes and models.
              All products include professional programming and installation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits Bar */}
      <section className="bg-yellow-500 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-black rounded-full mb-3">
                  <benefit.icon className="w-6 h-6 text-yellow-500" />
                </div>
                <h3 className="font-semibold text-black mb-1">{benefit.title}</h3>
                <p className="text-sm text-gray-900">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {products.map((category, categoryIndex) => (
            <div key={categoryIndex} className="mb-20 last:mb-0">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                  {category.category}
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  {category.description}
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {category.items.map((product, productIndex) => (
                  <motion.div
                    key={productIndex}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: productIndex * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                  >
                    <div className="h-64 overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="text-2xl font-semibold text-gray-900">
                          {product.name}
                        </h3>
                        <span className="text-2xl font-bold text-yellow-600">
                          {product.price}
                        </span>
                      </div>
                      <ul className="space-y-3 mb-6">
                        {product.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-start gap-3">
                            <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                            <span className="text-gray-700">{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Button className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-6">
                        Request Quote
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Brands Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Compatible With All Major Brands
            </h2>
            <p className="text-lg text-gray-600">
              We stock products for every car make and model
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              "Audi", "BMW", "Chevrolet", "Dodge", "Ford", "Honda",
              "Hyundai", "Infiniti", "Jeep", "Kia", "Lexus", "Mazda",
              "Mercedes-Benz", "Nissan", "Ram", "Subaru", "Tesla", "Toyota",
              "Volkswagen", "Volvo", "Acura", "Buick", "Cadillac", "GMC",
            ].map((brand, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: (index % 6) * 0.05 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg p-4 shadow hover:shadow-lg transition-shadow text-center"
              >
                <div className="font-semibold text-gray-900">{brand}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our Products?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gray-50 rounded-lg p-6"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                OEM Quality Standards
              </h3>
              <p className="text-gray-600">
                All our products meet or exceed original equipment manufacturer specifications.
                We use only high-quality materials and components that are designed to last.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-50 rounded-lg p-6"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Professional Programming
              </h3>
              <p className="text-gray-600">
                Every key and fob includes professional programming and testing. We ensure
                perfect compatibility with your vehicle's security system.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-gray-50 rounded-lg p-6"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Warranty Protection
              </h3>
              <p className="text-gray-600">
                All products are backed by our comprehensive warranty. If you experience any
                issues, we'll repair or replace at no charge.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
              className="bg-gray-50 rounded-lg p-6"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Competitive Pricing
              </h3>
              <p className="text-gray-600">
                We offer fair, transparent pricing without the dealership markup. Get the same
                quality for less with our direct service.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Custom Orders Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Don't See What You Need?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              We can source and program keys for virtually any vehicle. Contact us with your
              specific requirements, and we'll provide a custom quote.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:8603333800"
                className="bg-yellow-500 text-black px-8 py-4 rounded-lg font-semibold hover:bg-yellow-600 transition-colors"
              >
                Call (860) 333-3800
              </a>
              <a
                href="/#get-quote"
                className="bg-white text-black border-2 border-gray-300 px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
              >
                Get Custom Quote
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-yellow-500 to-yellow-600 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-black mb-4">
            Ready to Order?
          </h2>
          <p className="text-xl text-gray-900 mb-8">
            Contact us today to discuss your car key needs and get a quote
          </p>
          <a
            href="/#get-quote"
            className="inline-block bg-black text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-900 transition-colors"
          >
            Request a Quote
          </a>
        </div>
      </section>
    </div>
  );
}
