import Link from "next/link"
import { Button } from "@/components/shared/common/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/shared/common/card"
import { Input } from "@/components/shared/common/input"
import { Label } from "@/components/shared/common/label"
import { Textarea } from "@/components/shared/common/textarea"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/shared/common/accordion"
import { MessageCircle, Mail, Phone, Clock, HelpCircle, Package, CreditCard, Wrench } from "lucide-react"

export const metadata = {
  title: "Customer Support | BuildTech",
  description: "Get help with your order, technical questions, or PC building advice from our expert team.",
}

export default function SupportPage() {
  const faqs = [
    {
      question: "What is your shipping policy?",
      answer:
        "We offer free standard shipping on orders over $100. Standard shipping takes 3-5 business days, while express shipping (2-3 days) is available for an additional fee. All orders placed before 3 PM are dispatched the same day.",
    },
    {
      question: "Do you offer warranty on components?",
      answer:
        "Yes! All components come with manufacturer warranty ranging from 1-5 years depending on the product. We also offer extended warranty options at checkout. If you experience any issues, our support team will help process warranty claims.",
    },
    {
      question: "Can you help me build a custom PC?",
      answer:
        "Use our PC Builder tool to configure your system, and our compatibility checker will ensure all parts work together. You can also chat with our expert team for personalized recommendations based on your budget and use case.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept all major credit cards (Visa, Mastercard, American Express), PayPal, and financing options through Affirm. All payments are processed securely with SSL encryption.",
    },
    {
      question: "How do I track my order?",
      answer:
        "Once your order ships, you'll receive a tracking number via email. You can also log into your account and view order status in the 'My Orders' section. Track your package in real-time through our shipping partners.",
    },
    {
      question: "What is your return policy?",
      answer:
        "We offer a 30-day return policy on most items. Products must be in original condition with all packaging and accessories. Some items like opened software or custom-built PCs may have different return conditions. Contact us for specific details.",
    },
  ]

  const supportChannels = [
    {
      icon: MessageCircle,
      title: "Live Chat",
      description: "Chat with our support team in real-time",
      availability: "24/7",
      action: "Start Chat",
      href: "#chat",
    },
    {
      icon: Mail,
      title: "Email Support",
      description: "Send us a detailed message",
      availability: "Response within 24 hours",
      action: "Send Email",
      href: "#contact-form",
    },
    {
      icon: Phone,
      title: "Phone Support",
      description: "Speak with a specialist",
      availability: "Mon-Fri, 9 AM - 6 PM EST",
      action: "Call: 1-800-PC-BUILD",
      href: "tel:1-800-722-8453",
    },
  ]

  const helpTopics = [
    {
      icon: Package,
      title: "Order & Shipping",
      description: "Track orders, shipping info, delivery issues",
    },
    {
      icon: CreditCard,
      title: "Payment & Billing",
      description: "Payment methods, invoices, refunds",
    },
    {
      icon: Wrench,
      title: "Technical Support",
      description: "Installation help, compatibility, troubleshooting",
    },
    {
      icon: HelpCircle,
      title: "Product Questions",
      description: "Specifications, recommendations, availability",
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-background py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">How Can We Help?</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Our expert team is here to assist you with orders, technical questions, or PC building advice
          </p>
        </div>
      </section>

      {/* Support Channels */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Get In Touch</h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {supportChannels.map((channel) => {
              const Icon = channel.icon
              return (
                <Card key={channel.title} className="hover:shadow-lg transition-all">
                  <CardHeader>
                    <div className="flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-4 mx-auto">
                      <Icon className="h-7 w-7 text-primary" />
                    </div>
                    <CardTitle className="text-center">{channel.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center space-y-4">
                    <p className="text-muted-foreground">{channel.description}</p>
                    <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      {channel.availability}
                    </div>
                    <Button asChild className="w-full">
                      <Link href={channel.href}>{channel.action}</Link>
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Help Topics */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Browse Help Topics</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {helpTopics.map((topic) => {
              const Icon = topic.icon
              return (
                <Card key={topic.title} className="hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer">
                  <CardContent className="p-6">
                    <Icon className="h-10 w-10 text-primary mb-4" />
                    <h3 className="text-xl font-bold mb-2">{topic.title}</h3>
                    <p className="text-sm text-muted-foreground">{topic.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-lg font-semibold">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact-form" className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Send Us a Message</h2>
            <p className="text-muted-foreground">
              Can't find what you're looking for? Fill out the form below and we'll get back to you within 24 hours.
            </p>
          </div>

          <Card>
            <CardContent className="p-8">
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" placeholder="John Doe" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" placeholder="john@example.com" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="order">Order Number (Optional)</Label>
                  <Input id="order" placeholder="#12345" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" placeholder="How can we help you?" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" placeholder="Please describe your question or issue..." rows={6} required />
                </div>
                <Button type="submit" size="lg" className="w-full">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
