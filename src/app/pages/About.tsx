import { motion } from "motion/react";
import { CheckCircle, Award, Users, Clock, Target, Heart } from "lucide-react";

const teamImage = "https://images.unsplash.com/photo-1770656506122-99bc73ac9d66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0ZWNobmljaWFuJTIwYXV0b21vdGl2ZXxlbnwxfHx8fDE3NzA4MjM1Njl8MA&ixlib=rb-4.1.0&q=80&w=1080";
const workshopImage = "https://images.unsplash.com/photo-1669024458127-a1c5f738fee6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdXRvbW90aXZlJTIwbG9ja3NtaXRoJTIwd29ya3Nob3B8ZW58MXx8fHwxNzcwODIzNTY4fDA&ixlib=rb-4.1.0&q=80&w=1080";

const values = [
  {
    icon: Target,
    title: "Precision",
    description: "Every key is cut and programmed with meticulous attention to detail using the latest technology.",
  },
  {
    icon: Clock,
    title: "Reliability",
    description: "We're here when you need us most, with fast response times and dependable service.",
  },
  {
    icon: Heart,
    title: "Customer Care",
    description: "Your satisfaction is our priority. We treat every customer like family.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "Continuous training and certification ensure we deliver the highest quality service.",
  },
];

const achievements = [
  { number: "15+", label: "Years Experience" },
  { number: "50,000+", label: "Keys Created" },
  { number: "98%", label: "Customer Satisfaction" },
  { number: "24/7", label: "Emergency Support" },
];

export function About() {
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
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">About Us</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Your trusted partner for professional automotive locksmith services since 2009
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Locksmith Express Key was founded in 2009 with a simple mission: to provide fast,
                  reliable, and professional automotive locksmith services to our community. What started
                  as a small operation has grown into one of the most trusted names in car key services
                  throughout West Hartford and surrounding areas.
                </p>
                <p>
                  Our founder recognized a gap in the market for specialized automotive key services.
                  While traditional locksmiths offered basic services, the automotive industry was rapidly
                  evolving with transponder keys, smart key fobs, and advanced security systems. We
                  invested heavily in training, equipment, and technology to become true specialists in
                  this field.
                </p>
                <p>
                  Today, we're proud to serve thousands of satisfied customers every year. Our team of
                  certified technicians has the expertise to handle everything from basic key cutting to
                  complex transponder programming for the latest vehicle models. We continue to invest in
                  ongoing training and cutting-edge equipment to stay ahead of automotive technology.
                </p>
                <p>
                  Our commitment to excellence has earned us a reputation for reliability, quality, and
                  customer service that goes above and beyond. When you choose Locksmith Express Key,
                  you're choosing a partner who truly cares about getting you back on the road quickly
                  and safely.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <img
                src={teamImage}
                alt="Our team"
                className="rounded-lg shadow-xl w-full"
              />
              <img
                src={workshopImage}
                alt="Our workshop"
                className="rounded-lg shadow-xl w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 bg-yellow-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl sm:text-5xl font-bold text-black mb-2">
                  {achievement.number}
                </div>
                <div className="text-gray-900 font-semibold">{achievement.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 sm:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg p-6 shadow-lg"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-yellow-500 rounded-lg mb-4">
                  <value.icon className="w-7 h-7 text-black" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Us
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Experience the difference of working with true automotive key specialists
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              "Exclusive focus on automotive locksmith services",
              "State-of-the-art key cutting and programming equipment",
              "Certified and continuously trained technicians",
              "Mobile service - we come to you",
              "Transparent pricing with no hidden fees",
              "100% satisfaction guarantee on all work",
              "Emergency 24/7 availability for lockouts",
              "Works with all major car insurance companies",
              "Support for the latest vehicle models and technology",
              "Fast turnaround times without compromising quality",
              "Local, family-owned business",
              "Thousands of satisfied customers",
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="flex items-start gap-3"
              >
                <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 sm:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our Expert Team
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Meet the certified professionals behind our exceptional service
            </p>
          </motion.div>

          <div className="bg-white rounded-lg p-8 shadow-lg">
            <div className="flex items-start gap-4 mb-6">
              <Users className="w-12 h-12 text-yellow-500 flex-shrink-0" />
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                  Certified Automotive Locksmith Specialists
                </h3>
                <p className="text-gray-600">
                  Our team consists of highly trained and certified automotive locksmith technicians
                  with extensive experience across all major vehicle brands. Each team member undergoes
                  rigorous training and continuous education to stay current with the latest automotive
                  security technology.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="text-center p-4">
                <Award className="w-10 h-10 text-yellow-500 mx-auto mb-3" />
                <h4 className="font-semibold text-gray-900 mb-1">Certified Professionals</h4>
                <p className="text-sm text-gray-600">
                  Industry-recognized certifications and licenses
                </p>
              </div>
              <div className="text-center p-4">
                <Target className="w-10 h-10 text-yellow-500 mx-auto mb-3" />
                <h4 className="font-semibold text-gray-900 mb-1">Ongoing Training</h4>
                <p className="text-sm text-gray-600">
                  Regular updates on new vehicle technologies
                </p>
              </div>
              <div className="text-center p-4">
                <CheckCircle className="w-10 h-10 text-yellow-500 mx-auto mb-3" />
                <h4 className="font-semibold text-gray-900 mb-1">Background Checked</h4>
                <p className="text-sm text-gray-600">
                  Fully vetted and insured for your peace of mind
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-yellow-500 to-yellow-600 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-black mb-4">
            Ready to Experience the Difference?
          </h2>
          <p className="text-xl text-gray-900 mb-8">
            Contact us today for professional automotive locksmith services
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:8603333800"
              className="bg-black text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-900 transition-colors"
            >
              Call (860) 333-3800
            </a>
            <a
              href="#get-quote"
              className="bg-white text-black px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Get Free Quote
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
