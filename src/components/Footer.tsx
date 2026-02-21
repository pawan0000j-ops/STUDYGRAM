import { BookOpen, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "Topics", href: "#topics" },
    { label: "About", href: "#about" },
    { label: "Resources", href: "#resources" },
  ];

  const topics = [
    "Poultry Breeds",
    "Feeding & Nutrition",
    "Housing & Equipment",
    "Health Management",
  ];

  return (
    <footer id="resources" className="bg-foreground text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#home" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-warm flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-accent-foreground" />
              </div>
              <span className="font-display text-xl font-semibold">
                Study<span className="text-secondary">Gram</span>
              </span>
            </a>
            <p className="text-primary-foreground/70 mb-6 leading-relaxed">
              Your comprehensive resource for poultry farming education. Learn, grow, and succeed with us.
            </p>
            <div className="flex gap-4">
              {["facebook", "twitter", "youtube", "instagram"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-secondary/20 transition-colors"
                  aria-label={social}
                >
                  <span className="text-sm capitalize">{social[0].toUpperCase()}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-secondary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Topics */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Popular Topics</h4>
            <ul className="space-y-3">
              {topics.map((topic) => (
                <li key={topic}>
                  <a
                    href="#topics"
                    className="text-primary-foreground/70 hover:text-secondary transition-colors"
                  >
                    {topic}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                <span className="text-primary-foreground/70">contact@studygram.com</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                <span className="text-primary-foreground/70">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                <span className="text-primary-foreground/70">Agricultural Hub, Farm District</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-primary-foreground/60 text-sm">
            © {currentYear} Study Gram. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <Dialog>
              <DialogTrigger className="text-primary-foreground/60 hover:text-secondary transition-colors text-left hover:underline">
                Privacy Policy
              </DialogTrigger>
              <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold text-primary mb-4">Privacy Policy</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 text-foreground/80 leading-relaxed">
                  <p className="font-medium">
                    Welcome to StudyGram. Your privacy is important to us.
                  </p>
                  <p>
                    This Privacy Policy explains how we collect, use, protect, and manage your information when you use our website and educational services related to poultry farming.
                  </p>
                  <p>
                    By accessing or using StudyGram, you agree to the practices described in this policy.
                  </p>
                </div>
              </DialogContent>
            </Dialog>
            <Dialog>
              <DialogTrigger className="text-primary-foreground/60 hover:text-secondary transition-colors text-left hover:underline">
                Terms of Service
              </DialogTrigger>
              <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold text-primary mb-4">Terms of Service</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 text-foreground/80 leading-relaxed pr-4">
                  <p className="text-sm">
                    Welcome to StudyGram. These Terms of Service ("Terms") govern your access to and use of the StudyGram website and educational services.
                  </p>
                  <p className="text-sm">
                    By accessing or using StudyGram, you agree to comply with these Terms. If you do not agree, please do not use the website.
                  </p>

                  <div className="space-y-1">
                    <h3 className="text-base font-semibold text-primary">1. Use of the Website</h3>
                    <p className="text-sm text-muted-foreground">
                      StudyGram provides educational content related to poultry farming, including articles, modules, and learning materials.
                      <br />
                      By using our platform, you agree to:
                    </p>
                    <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
                      <li>Use the website only for lawful purposes</li>
                      <li>Provide accurate and truthful information during registration</li>
                      <li>Not misuse, copy, or distribute content without permission</li>
                      <li>Not attempt to disrupt or interfere with the website's functionality</li>
                    </ul>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-base font-semibold text-primary">2. User Accounts</h3>
                    <p className="text-sm text-muted-foreground">
                      To access certain features, users may be required to create an account.
                      <br />
                      You are responsible for:
                    </p>
                    <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
                      <li>Maintaining the confidentiality of your login credentials</li>
                      <li>All activities that occur under your account</li>
                      <li>Informing us immediately of any unauthorized access</li>
                    </ul>
                    <p className="text-sm text-muted-foreground">
                      StudyGram reserves the right to suspend or terminate accounts that violate these Terms.
                    </p>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-base font-semibold text-primary">3. Educational Purpose Disclaimer</h3>
                    <p className="text-sm text-muted-foreground">
                      All content provided on StudyGram is for educational and informational purposes only.
                      <br />
                      While we strive to provide accurate and up-to-date information about poultry farming, we do not guarantee:
                    </p>
                    <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
                      <li>Complete accuracy</li>
                      <li>Suitability for specific farming conditions</li>
                      <li>Financial outcomes or business success</li>
                    </ul>
                    <p className="text-sm text-muted-foreground">
                      Users should consult professionals before making commercial or large-scale farming decisions.
                    </p>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-base font-semibold text-primary">4. Intellectual Property</h3>
                    <p className="text-sm text-muted-foreground">
                      All content on StudyGram, including:
                    </p>
                    <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
                      <li>Text</li>
                      <li>Graphics</li>
                      <li>Logos</li>
                      <li>Course materials</li>
                      <li>Website design</li>
                    </ul>
                    <p className="text-sm text-muted-foreground">
                      is the property of StudyGram unless otherwise stated.
                      <br />
                      You may not reproduce, distribute, modify, or republish any content without written permission.
                    </p>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-base font-semibold text-primary">5. Limitation of Liability</h3>
                    <p className="text-sm text-muted-foreground">
                      StudyGram shall not be held liable for:
                    </p>
                    <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
                      <li>Any direct or indirect damages resulting from the use of the website</li>
                      <li>Loss of data or business</li>
                      <li>Errors or omissions in educational content</li>
                    </ul>
                    <p className="text-sm text-muted-foreground">
                      Your use of the website is at your own risk.
                    </p>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-base font-semibold text-primary">6. Third-Party Links</h3>
                    <p className="text-sm text-muted-foreground">
                      StudyGram may contain links to third-party websites for additional resources. We are not responsible for the content, policies, or practices of those external websites.
                    </p>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-base font-semibold text-primary">7. Account Termination</h3>
                    <p className="text-sm text-muted-foreground">
                      We reserve the right to:
                    </p>
                    <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
                      <li>Suspend or terminate accounts that violate these Terms</li>
                      <li>Remove content or restrict access without prior notice if necessary</li>
                    </ul>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-base font-semibold text-primary">8. Changes to the Terms</h3>
                    <p className="text-sm text-muted-foreground">
                      StudyGram may update these Terms of Service at any time. Updated versions will be posted on this page with a revised effective date.
                      <br />
                      Continued use of the website after changes indicates acceptance of the revised Terms.
                    </p>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-base font-semibold text-primary">9. Governing Law</h3>
                    <p className="text-sm text-muted-foreground">
                      These Terms shall be governed by and interpreted in accordance with the laws of [Insert Country/Region].
                    </p>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-base font-semibold text-primary">10. Contact Information</h3>
                    <p className="text-sm text-muted-foreground">
                      If you have any questions about these Terms of Service, please contact:
                      <br />
                      Website: StudyGram
                      <br />
                      Email: contact@studygram.com
                    </p>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
