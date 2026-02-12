import { useState } from "react";
import { motion } from "motion/react";
import { ChevronRight, ChevronLeft, Check, User, Mail, Phone, Car, Key } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

type FormData = {
  name: string;
  email: string;
  phone: string;
  carMake: string;
  keyStatus: string;
  message: string;
};

const carMakes = [
  "Audi", "BMW", "Chevrolet", "Dodge", "Ford", "Honda", "Hyundai",
  "Infiniti", "Jeep", "Kia", "Lexus", "Mazda", "Mercedes-Benz",
  "Nissan", "Ram", "Subaru", "Tesla", "Toyota", "Volkswagen", "Volvo", "Other"
];

export function MultiStepForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    carMake: "",
    keyStatus: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const updateFormData = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const isStep1Valid = formData.name && formData.email && formData.phone;
  const isStep2Valid = formData.carMake && formData.keyStatus;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    console.log("Form submitted:", formData);
    setSubmitted(true);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      carMake: "",
      keyStatus: "",
      message: "",
    });
    setStep(1);
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-lg shadow-xl p-8 text-center"
      >
        <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <Check className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-2xl font-semibold mb-2">Thank You!</h3>
        <p className="text-gray-600 mb-6">
          We've received your request. Our team will contact you shortly to discuss your car key needs.
        </p>
        <Button onClick={resetForm} variant="outline">
          Submit Another Request
        </Button>
      </motion.div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-xl p-6 sm:p-8">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">Step {step} of 2</span>
          <span className="text-sm text-gray-500">{step === 1 ? "Contact Info" : "Vehicle Details"}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <motion.div
            className="bg-yellow-500 h-2 rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: step === 1 ? "50%" : "100%" }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Step 1: Contact Information */}
        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-2xl font-semibold mb-2">Let's Get Started</h3>
              <p className="text-gray-600">First, we need your contact information</p>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="name" className="flex items-center gap-2 mb-2">
                  <User className="w-4 h-4 text-gray-500" />
                  Full Name
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => updateFormData("name", e.target.value)}
                  required
                  className="text-base"
                />
              </div>

              <div>
                <Label htmlFor="email" className="flex items-center gap-2 mb-2">
                  <Mail className="w-4 h-4 text-gray-500" />
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => updateFormData("email", e.target.value)}
                  required
                  className="text-base"
                />
              </div>

              <div>
                <Label htmlFor="phone" className="flex items-center gap-2 mb-2">
                  <Phone className="w-4 h-4 text-gray-500" />
                  Phone Number
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="(860) 123-4567"
                  value={formData.phone}
                  onChange={(e) => updateFormData("phone", e.target.value)}
                  required
                  className="text-base"
                />
              </div>
            </div>

            <Button
              type="button"
              onClick={() => setStep(2)}
              disabled={!isStep1Valid}
              className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-6 text-base"
            >
              Continue to Vehicle Details
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </motion.div>
        )}

        {/* Step 2: Vehicle Details */}
        {step === 2 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-2xl font-semibold mb-2">Vehicle Information</h3>
              <p className="text-gray-600">Tell us about your car and key situation</p>
            </div>

            <div className="space-y-6">
              <div>
                <Label htmlFor="carMake" className="flex items-center gap-2 mb-2">
                  <Car className="w-4 h-4 text-gray-500" />
                  Car Make/Brand
                </Label>
                <Select value={formData.carMake} onValueChange={(value) => updateFormData("carMake", value)}>
                  <SelectTrigger className="text-base">
                    <SelectValue placeholder="Select your car brand" />
                  </SelectTrigger>
                  <SelectContent>
                    {carMakes.map((make) => (
                      <SelectItem key={make} value={make}>
                        {make}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="flex items-center gap-2 mb-3">
                  <Key className="w-4 h-4 text-gray-500" />
                  Key Status
                </Label>
                <RadioGroup
                  value={formData.keyStatus}
                  onValueChange={(value) => updateFormData("keyStatus", value)}
                  className="space-y-3"
                >
                  <div className="flex items-center space-x-3 border rounded-lg p-4 cursor-pointer hover:bg-gray-50 transition-colors">
                    <RadioGroupItem value="all-lost" id="all-lost" />
                    <Label htmlFor="all-lost" className="cursor-pointer flex-1">
                      <div className="font-medium">All Keys Lost</div>
                      <div className="text-sm text-gray-500">I don't have any working keys</div>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 border rounded-lg p-4 cursor-pointer hover:bg-gray-50 transition-colors">
                    <RadioGroupItem value="have-key" id="have-key" />
                    <Label htmlFor="have-key" className="cursor-pointer flex-1">
                      <div className="font-medium">Have a Key</div>
                      <div className="text-sm text-gray-500">I have at least one working key</div>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 border rounded-lg p-4 cursor-pointer hover:bg-gray-50 transition-colors">
                    <RadioGroupItem value="need-spare" id="need-spare" />
                    <Label htmlFor="need-spare" className="cursor-pointer flex-1">
                      <div className="font-medium">Need Spare Key</div>
                      <div className="text-sm text-gray-500">I want an additional key</div>
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div>
                <Label htmlFor="message">Additional Information (Optional)</Label>
                <textarea
                  id="message"
                  rows={3}
                  placeholder="Any specific details about your situation..."
                  value={formData.message}
                  onChange={(e) => updateFormData("message", e.target.value)}
                  className="w-full mt-2 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 text-base"
                />
              </div>
            </div>

            <div className="flex gap-4">
              <Button
                type="button"
                onClick={() => setStep(1)}
                variant="outline"
                className="flex-1 py-6 text-base"
              >
                <ChevronLeft className="w-5 h-5 mr-2" />
                Back
              </Button>
              <Button
                type="submit"
                disabled={!isStep2Valid}
                className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-6 text-base"
              >
                Submit Request
                <Check className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </motion.div>
        )}
      </form>
    </div>
  );
}
