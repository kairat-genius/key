import { motion } from "motion/react";
import {
  Key,
  Smartphone,
  Car,
  Wrench,
  Copy,
  Shield,
  Zap,
  Clock,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import { Button } from "../components/ui/button";

const services = [
  {
    icon: Key,
    title: "Car Key Replacement",
    description: "Lost or stolen car keys? We create brand new keys for all vehicle makes and models.",
    features: [
      "Traditional metal keys",
      "Transponder chip keys",
      "Smart keys and key fobs",
      "Emergency key blade replacement",
      "Same-day service available",
    ],
    image: "https://images.unsplash.com/photo-1608754194294-aea8a730d84f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBrZXklMjBjdXR0aW5nJTIwbG9ja3NtaXRofGVufDF8fHx8MTc3MDgyMzU2N3ww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    icon: Smartphone,
    title: "Key Programming",
    description: "Advanced programming services for transponder keys, smart keys, and remote entry systems.",
    features: [
      "Transponder key programming",
      "Remote key fob programming",
      "Smart key system setup",
      "Push-button start programming",
      "All major brands supported",
    ],
    image: "https://images.unsplash.com/photo-1761264889404-a194af20ae90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjYXIlMjBrZXklMjBmb2J8ZW58MXx8fHwxNzcwODIzNTY4fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    icon: Car,
    title: "Emergency Lockout Service",
    description: "Locked out of your vehicle? Our 24/7 emergency service gets you back in quickly and safely.",
    features: [
      "24/7 emergency availability",
      "Fast response time",
      "Non-destructive entry methods",
      "On-site key creation if needed",
      "Insurance accepted",
    ],
    image: "https://images.unsplash.com/photo-1669024458127-a1c5f738fee6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdXRvbW90aXZlJTIwbG9ja3NtaXRoJTIwd29ya3Nob3B8ZW58MXx8fHwxNzcwODIzNTY4fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    icon: Wrench,
    title: "Key Repair & Maintenance",
    description: "Broken or malfunctioning keys? We repair and restore your existing car keys to perfect condition.",
    features: [
      "Broken key extraction",
      "Key fob button repair",
      "Battery replacement",
      "Shell replacement",
      "Circuit board repair",
    ],
    image: "https://images.unsplash.com/photo-1718564427849-0bba176a63ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjYXIlMjBrZXlzfGVufDF8fHx8MTc3MDgyMzU2OHww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    icon: Copy,
    title: "Spare Key Creation",
    description: "Don't wait until you lose your only key. Get a spare key made before it's an emergency.",
    features: [
      "Duplicate any type of key",
      "Full programming included",
      "Test before you leave",
      "Affordable pricing",
      "Quick turnaround",
    ],
    image: "https://images.unsplash.com/photo-1770656506122-99bc73ac9d66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0ZWNobmljaWFuJTIwYXV0b21vdGl2ZXxlbnwxfHx8fDE3NzA4MjM1Njl8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    icon: Shield,
    title: "Ignition Repair",
    description: "Ignition switch problems? We diagnose and repair ignition issues to get you back on the road.",
    features: [
      "Ignition cylinder replacement",
      "Key stuck in ignition",
      "Ignition won't turn",
      "Complete ignition systems",
      "Re-keying service",
    ],
    image: "https://images.unsplash.com/photo-1608754194294-aea8a730d84f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBrZXklMjBjdXR0aW5nJTIwbG9ja3NtaXRofGVufDF8fHx8MTc3MDgyMzU2N3ww&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

const benefits = [
  {
    icon: Clock,
    title: "Fast Service",
    description: "Most services completed within 30-60 minutes",
  },
  {
    icon: Zap,
    title: "Mobile Service",
    description: "We come to your location - home, office, or roadside",
  },
  {
    icon: Shield,
    title: "Warranty",
    description: "All work backed by our satisfaction guarantee",
  },
  {
    icon: CheckCircle,
    title: "Expert Team",
    description: "Certified technicians with years of experience",
  },
];

export function Services() {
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
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">Our Services</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Comprehensive automotive locksmith solutions for every situation. We specialize in
              car key replacement, programming, and emergency services.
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

      {/* Services Grid */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-yellow-500 rounded-lg mb-4">
                    <service.icon className="w-7 h-7 text-black" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    {service.title}
                  </h2>
                  <p className="text-lg text-gray-600 mb-6">{service.description}</p>
                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <a href="#contact">
                    <Button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold">
                      Request This Service
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </a>
                </div>
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <img
                    src={service.image}
                    alt={service.title}
                    className="rounded-lg shadow-xl w-full"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 sm:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Simple, straightforward process from start to finish
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Contact Us",
                description: "Call or fill out our online form with your vehicle and key information",
              },
              {
                step: "2",
                title: "Get Quote",
                description: "Receive a transparent, upfront quote with no hidden fees",
              },
              {
                step: "3",
                title: "We Come To You",
                description: "Our mobile technician arrives at your location with all necessary equipment",
              },
              {
                step: "4",
                title: "Complete Service",
                description: "Key is created, programmed, and tested - usually within an hour",
              },
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-500 rounded-full text-2xl font-bold text-black mb-4">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Common questions about our automotive locksmith services
            </p>
          </motion.div>

          <div className="space-y-6">
            {[
              {
                question: "How long does it take to make a new car key?",
                answer: "Most car keys can be created and programmed within 30-60 minutes. Complex smart key systems may take up to 90 minutes. We'll give you an accurate time estimate when you contact us.",
              },
              {
                question: "Do you have keys for all car makes and models?",
                answer: "Yes! We service all major automotive brands including luxury and import vehicles. Our equipment and key blanks inventory covers virtually all makes and models from 1995 to current year.",
              },
              {
                question: "What if I lost all my keys?",
                answer: "No problem! We specialize in situations where all keys are lost. We can create new keys from scratch using your vehicle's VIN and our specialized programming equipment.",
              },
              {
                question: "How much does car key replacement cost?",
                answer: "Costs vary based on your vehicle make, model, and key type. Basic keys start around $75, while complex smart keys can range from $150-$400. We provide transparent quotes upfront with no hidden fees.",
              },
              {
                question: "Do you offer mobile service?",
                answer: "Yes! We come to your location whether you're at home, work, or stranded on the roadside. Mobile service is included at no extra charge within our service area.",
              },
              {
                question: "Is there a warranty on your work?",
                answer: "Absolutely! All our work is backed by a satisfaction guarantee. If you experience any issues with a key we've created or programmed, we'll make it right at no additional cost.",
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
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
      <section id="contact" className="bg-gradient-to-r from-yellow-500 to-yellow-600 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-black mb-4">
            Need Our Services?
          </h2>
          <p className="text-xl text-gray-900 mb-8">
            Contact us today for fast, professional automotive locksmith service
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:8603333800"
              className="bg-black text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-900 transition-colors"
            >
              Call (860) 333-3800
            </a>
            <a
              href="/#get-quote"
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
