import { Link } from "react-router";
import { motion } from "motion/react";
import {
  Key,
  Clock,
  Shield,
  Wrench,
  CheckCircle,
  Car,
  Smartphone,
  AlertCircle,
  ArrowRight,
} from "lucide-react";
import { MultiStepForm } from "../components/MultiStepForm";
import { Button } from "../components/ui/button";

const heroImage = "https://images.unsplash.com/photo-1761264889404-a194af20ae90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjYXIlMjBrZXklMjBmb2J8ZW58MXx8fHwxNzcwODIzNTY4fDA&ixlib=rb-4.1.0&q=80&w=1080";
const workshopImage = "https://images.unsplash.com/photo-1608754194294-aea8a730d84f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBrZXklMjBjdXR0aW5nJTIwbG9ja3NtaXRofGVufDF8fHx8MTc3MDgyMzU2N3ww&ixlib=rb-4.1.0&q=80&w=1080";
const luxuryKeysImage = "https://images.unsplash.com/photo-1718564427849-0bba176a63ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjYXIlMjBrZXlzfGVufDF8fHx8MTc3MDgyMzU2OHww&ixlib=rb-4.1.0&q=80&w=1080";

const services = [
  {
    icon: Key,
    title: "Key Replacement",
    description: "Lost your car keys? We create new keys for all makes and models, including smart keys and key fobs.",
  },
  {
    icon: Smartphone,
    title: "Key Programming",
    description: "Advanced programming services for transponder keys, smart keys, and remote key fobs.",
  },
  {
    icon: Car,
    title: "Lockout Service",
    description: "Locked out of your vehicle? Our emergency lockout service is available 24/7.",
  },
  {
    icon: Wrench,
    title: "Key Repair",
    description: "Broken key or malfunctioning fob? We repair and restore your existing car keys.",
  },
];

const features = [
  { icon: Clock, title: "Fast Service", description: "Quick turnaround on all key services" },
  { icon: Shield, title: "Licensed & Insured", description: "Fully certified automotive locksmiths" },
  { icon: CheckCircle, title: "Guaranteed Work", description: "100% satisfaction guarantee" },
  { icon: AlertCircle, title: "24/7 Emergency", description: "Available when you need us most" },
];

const brands = [
  "BMW", "Mercedes-Benz", "Audi", "Toyota", "Honda", "Ford",
  "Chevrolet", "Nissan", "Volkswagen", "Lexus", "Kia", "Hyundai"
];

export function Home() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src={heroImage}
            alt="Car keys"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-900/50"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Professional Automotive Key Services
            </h1>
            <p className="text-xl sm:text-2xl text-gray-300 mb-8">
              Fast, reliable car key replacement and programming for all makes and models.
              Emergency services available 24/7.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#get-quote"
                className="bg-yellow-500 text-black px-8 py-4 rounded-lg font-semibold hover:bg-yellow-600 transition-colors text-center inline-flex items-center justify-center gap-2"
              >
                Get Free Quote
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="tel:8603333800"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition-colors text-center"
              >
                Call (860) 333-3800
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-yellow-500 rounded-full mb-3">
                  <feature.icon className="w-6 h-6 text-black" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 sm:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our Services
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive automotive locksmith solutions for every situation
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-yellow-500 rounded-lg mb-4">
                  <service.icon className="w-7 h-7 text-black" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <Link
                  to="/services"
                  className="text-yellow-600 hover:text-yellow-700 font-medium inline-flex items-center gap-1"
                >
                  Learn more
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/services">
              <Button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-6 text-base">
                View All Services
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Why Choose Locksmith Express Key?
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                With over 15 years of experience in automotive locksmith services, we specialize
                exclusively in car key replacement, programming, and emergency lockout assistance.
                Our team of certified technicians uses state-of-the-art equipment to ensure precision
                and reliability.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-gray-900">Expert Technicians</div>
                    <div className="text-gray-600">Certified professionals with extensive training</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-gray-900">Latest Technology</div>
                    <div className="text-gray-600">Advanced key programming and cutting equipment</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-gray-900">Competitive Pricing</div>
                    <div className="text-gray-600">Fair, transparent pricing with no hidden fees</div>
                  </div>
                </li>
              </ul>
              <Link to="/about">
                <Button variant="outline" className="px-6 py-6 text-base">
                  Learn More About Us
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src={workshopImage}
                alt="Locksmith workshop"
                className="rounded-lg shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-yellow-500 text-black p-6 rounded-lg shadow-xl">
                <div className="text-4xl font-bold">15+</div>
                <div className="text-sm font-semibold">Years Experience</div>
              </div>
            </motion.div>
          </div>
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
              We Work With All Major Brands
            </h2>
            <p className="text-lg text-gray-600">
              Professional key services for every car make and model
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {brands.map((brand, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg p-6 shadow hover:shadow-lg transition-shadow text-center"
              >
                <div className="font-semibold text-gray-900">{brand}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Preview */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Quality Products
            </h2>
            <p className="text-xl text-gray-600">
              High-quality keys and accessories for your vehicle
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                image: luxuryKeysImage,
                title: "Transponder Keys",
                description: "Advanced security chip keys for modern vehicles",
              },
              {
                image: heroImage,
                title: "Smart Key Fobs",
                description: "Keyless entry and push-button start systems",
              },
              {
                image: workshopImage,
                title: "Key Shells",
                description: "Replacement cases for worn or damaged keys",
              },
            ].map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {product.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/products">
              <Button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-6 text-base">
                View All Products
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="get-quote" className="py-16 sm:py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Get Your Free Quote
            </h2>
            <p className="text-xl text-gray-600">
              Fill out the form below and we'll get back to you with a customized quote
            </p>
          </motion.div>

          <MultiStepForm />
        </div>
      </section>

      {/* Emergency CTA */}
      <section className="bg-gradient-to-r from-yellow-500 to-yellow-600 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-black mb-4">
              Need Emergency Assistance?
            </h2>
            <p className="text-xl text-gray-900 mb-6">
              We're available 24/7 for lockout emergencies
            </p>
            <a
              href="tel:8603333800"
              className="inline-block bg-black text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-900 transition-colors"
            >
              Call Now: (860) 333-3800
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
