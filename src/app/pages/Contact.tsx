import { motion } from "motion/react";
import { Phone, Mail, MapPin, Clock, MessageSquare } from "lucide-react";
import { MultiStepForm } from "../components/MultiStepForm";

export function Contact() {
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
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">Contact Us</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Get in touch with us for professional automotive locksmith services.
              We're here to help 24/7.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg p-6 shadow-lg text-center"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 bg-yellow-500 rounded-full mb-4">
                <Phone className="w-7 h-7 text-black" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Phone</h3>
              <a
                href="tel:8603333800"
                className="text-yellow-600 hover:text-yellow-700 font-medium"
              >
                (860) 333-3800
              </a>
              <p className="text-sm text-gray-600 mt-2">Available 24/7</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg p-6 shadow-lg text-center"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 bg-yellow-500 rounded-full mb-4">
                <Mail className="w-7 h-7 text-black" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Email</h3>
              <a
                href="mailto:info@locksmithexpresskey.com"
                className="text-yellow-600 hover:text-yellow-700 font-medium text-sm"
              >
                info@locksmithexpresskey.com
              </a>
              <p className="text-sm text-gray-600 mt-2">We respond within 1 hour</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg p-6 shadow-lg text-center"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 bg-yellow-500 rounded-full mb-4">
                <MapPin className="w-7 h-7 text-black" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Location</h3>
              <p className="text-gray-700 text-sm">
                123 Main Street
                <br />
                West Hartford, CT 06117
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg p-6 shadow-lg text-center"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 bg-yellow-500 rounded-full mb-4">
                <Clock className="w-7 h-7 text-black" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Hours</h3>
              <p className="text-sm text-gray-700">
                Mon-Fri: 8am - 6pm
                <br />
                Sat: 9am - 5pm
                <br />
                Sun: 10am - 4pm
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <MessageSquare className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Request a Free Quote
            </h2>
            <p className="text-xl text-gray-600">
              Fill out the form below and we'll get back to you with a customized quote
            </p>
          </motion.div>

          <MultiStepForm />
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Service Areas
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We proudly serve West Hartford and surrounding communities
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 max-w-5xl mx-auto">
            {[
              "West Hartford",
              "Hartford",
              "Bloomfield",
              "Newington",
              "Wethersfield",
              "Farmington",
              "Avon",
              "Simsbury",
              "Canton",
              "Burlington",
              "Bristol",
              "New Britain",
              "Berlin",
              "Glastonbury",
              "Manchester",
              "Vernon",
              "Tolland",
              "Windsor",
              "East Hartford",
              "South Windsor",
            ].map((area, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: (index % 5) * 0.05 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg p-4 shadow text-center hover:shadow-lg transition-shadow"
              >
                <span className="text-gray-900 font-medium">{area}</span>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center text-gray-600 mt-8"
          >
            Don't see your area listed?{" "}
            <a href="tel:8603333800" className="text-yellow-600 hover:text-yellow-700 font-medium">
              Call us
            </a>{" "}
            - we may still be able to help!
          </motion.p>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-red-600 to-red-700 rounded-lg p-8 text-white text-center"
          >
            <h2 className="text-3xl font-bold mb-4">Emergency Lockout?</h2>
            <p className="text-xl mb-6">
              We understand emergencies happen. Our 24/7 emergency service is available
              for urgent lockout situations.
            </p>
            <a
              href="tel:8603333800"
              className="inline-block bg-white text-red-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Call Emergency Line: (860) 333-3800
            </a>
          </motion.div>
        </div>
      </section>

      {/* Map Section (Placeholder) */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Visit Our Location
            </h2>
            <p className="text-lg text-gray-600">
              Stop by our shop or we can come to you with our mobile service
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-lg shadow-lg overflow-hidden"
          >
            <div className="aspect-video bg-gray-200 flex items-center justify-center">
              <div className="text-center p-8">
                <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 font-medium">
                  123 Main Street, West Hartford, CT 06117
                </p>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-4 text-yellow-600 hover:text-yellow-700 font-medium"
                >
                  Get Directions →
                </a>
              </div>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6 bg-gray-50">
              <div className="text-center">
                <Phone className="w-6 h-6 text-yellow-500 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Call for directions</p>
                <a href="tel:8603333800" className="text-yellow-600 font-medium">
                  (860) 333-3800
                </a>
              </div>
              <div className="text-center">
                <Clock className="w-6 h-6 text-yellow-500 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Open today</p>
                <p className="text-gray-900 font-medium">8:00 AM - 6:00 PM</p>
              </div>
              <div className="text-center">
                <MapPin className="w-6 h-6 text-yellow-500 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Mobile service available</p>
                <p className="text-gray-900 font-medium">We come to you!</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Contact FAQs
            </h2>
          </motion.div>

          <div className="space-y-6">
            {[
              {
                question: "What's the fastest way to reach you in an emergency?",
                answer: "Call our 24/7 emergency line at (860) 333-3800. We answer all emergency calls immediately and can typically reach your location within 30 minutes.",
              },
              {
                question: "Do you offer mobile service?",
                answer: "Yes! We come to your location whether you're at home, work, or stranded on the roadside. Mobile service is included at no extra charge within our service area.",
              },
              {
                question: "How quickly can you respond to a service request?",
                answer: "For emergencies, we typically arrive within 30 minutes. For scheduled appointments, we offer same-day service in most cases.",
              },
              {
                question: "What information should I have ready when I call?",
                answer: "Please have your vehicle's year, make, and model ready, along with your location and a description of the service you need (lost keys, lockout, programming, etc.).",
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 rounded-lg p-6"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {faq.question}
                </h3>
                <p className="text-gray-600">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-yellow-500 to-yellow-600 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-black mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-900 mb-8">
            Contact us today for fast, professional automotive locksmith service
          </p>
          <a
            href="tel:8603333800"
            className="inline-block bg-black text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-900 transition-colors"
          >
            Call Now: (860) 333-3800
          </a>
        </div>
      </section>
    </div>
  );
}
