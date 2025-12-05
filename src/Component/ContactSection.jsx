// import { Code, Code2Icon, Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
// import { cn } from "../lib/utils";

// export const ContactSection =()=>{
//     return <section id="contact" className="py-24 px-4 relative bg-secondary/30">
//             <div className="container mx-auto max-w-5xl">
//                 <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
//                     Get In <span className="text-primary"> Touch</span>
//                 </h2>
//                 <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
//                     Have a projecct in mind or want to collaborate ? Feel free to reach out. 
//                     I'm always open to discussing new opportunities.
//                 </p>

//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
//                     <div className="space-y-8">
//                         <h3 className="text-2xl font--semibold mg-6">Contact Information</h3>
//                         <div className="space-y-6 justify-center">
//                             <div className="flex items-start space-x-4">
//                                 <div className="p-3 rounded-full bg-primary/10">
//                                     <Mail className="h-6 w-6 text-primary"/>
//                                 </div>
//                                 <div>
//                                     <h4 className="font-medium">Email</h4>
//                                     <a href="mailto:pavankumarpc14@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
//                                         pavankumarpc14@gmail.com
//                                     </a>
//                                 </div>
//                             </div>
//                             <div className="flex items-start space-x-4">
//                                 <div className="p-3 rounded-full bg-primary/10">
//                                     <Phone className="h-6 w-6 text-primary"/>
//                                 </div>
//                                 <div>
//                                     <h4 className="font-medium">Phone</h4>
//                                     <a href="tel:+918431758599" className="text-muted-foreground hover:text-primary transition-colors">
//                                         +91 8431758599
//                                     </a>
//                                 </div>
//                             </div>
//                             <div className="flex items-start space-x-4">
//                                 <div className="p-3 rounded-full bg-primary/10">
//                                     <MapPin className="h-6 w-6 text-primary"/>
//                                 </div>
//                                 <div>
//                                     <h4 className="font-medium">Location</h4>
//                                     <a href="https://www.google.com/maps/place/Bommanahalli/" className="text-muted-foreground hover:text-primary transition-colors">
//                                         Silk Board , Bengaluru
//                                     </a>
//                                 </div>
//                             </div>
//                         </div>
//                         <div className="pt-8">
//                             <h4 className="font-medium mb-4">Connect With Me</h4>
//                             <div className="flex space-x-4 justify-center">
//                                 <a href="https://www.linkedin.com/in/pavankumarpc14/" target="_blank">
//                                     <Linkedin />
//                                 </a>
//                                 <a href="#" target="_blank">
//                                     <Instagram />
//                                 </a>
//                                 <a href="https://www.facebook.com/profile.php?id=100024905206336" target="_blank">
//                                     <Facebook />
//                                 </a>
//                                 <a href="https://leetcode.com/u/pavansait/" target="_blank">
//                                     <Code2Icon />
//                                 </a>
//                             </div>
//                         </div>
//                     </div>
//                     <div className="bg-card p-8 rounded-lg shadow-x5">
//                         <h3 className="text-2xl font-semibold mb-6">Send a Message</h3>

//                         <form>
//                             <div>
//                                 <label htmlFor="name" className="block text-sm font-medium mb-2">Your Name</label>
//                                 <input 
//                                 type="text" 
//                                 id="name" 
//                                 required 
//                                 className="w-full px-4 py-2 rounded-md border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary" 
//                                 placeholder="Pavan Kumar ..." 
//                                 />
//                             </div>
                            
//                             <div>
//                                 <label htmlFor="email" className="block text-sm font-medium mb-2">Your Email</label>
//                                 <input 
//                                 type="email" 
//                                 id="email" 
//                                 required 
//                                 className="w-full px-4 py-2 rounded-md border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary" 
//                                 placeholder="pavan@gmail.com" 
//                                 />
//                             </div>
                            
//                             <div>
//                                 <label htmlFor="message" className="block text-sm font-medium mb-2">Your Message</label>
//                                 <textarea 
//                                 id="message" 
//                                 required 
//                                 rows={4}
//                                 className="w-full px-4 py-2 rounded-md border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary resize-vertical min-h-[100px]" 
//                                 placeholder="Hello, I'd like to talk about..."
//                                 />
//                             </div>
                            
//                             <button type="submit" className={cn("cosmic-button w-full flex items-center justify-center gap-2")}>
//                                 Send Message
//                                 <Send size={16} />
//                             </button>
//                         </form>
//                     </div>
//                 </div>

//             </div>      
//     </section>
// };

// src/Component/ContactSection.jsx
import React, { useState } from "react";
import { 
  Code2Icon, 
  Facebook, 
  Instagram, 
  Linkedin, 
  Mail, 
  MapPin, 
  Phone, 
  Send, 
  Loader2, 
  CheckCircle 
} from "lucide-react";
import { cn } from "../lib/utils";

export const ContactSection = () => {
  // 1. State for form inputs
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  // 2. State for Loading and Success Notification
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showToast, setShowToast] = useState(false);

  // Handle Input Changes
  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  // Handle Form Submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Stop page reload
    setIsSubmitting(true);

    // SIMULATION: Simulate sending data to a server (Wait 2 seconds)
    setTimeout(() => {
      console.log("Form Submitted:", formData); // In real app, send this to EmailJS/Backend
      
      setIsSubmitting(false);
      setShowToast(true);
      setFormData({ name: "", email: "", message: "" }); // Reset Form

      // Hide the Toast after 4 seconds
      setTimeout(() => setShowToast(false), 4000);
    }, 2000);
  };

  return (
    <section id="contact" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Get In <span className="text-primary"> Touch</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Have a project in mind or want to collaborate? Feel free to reach out.
          I'm always open to discussing new opportunities.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* --- LEFT SIDE: Contact Info --- */}
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
            <div className="space-y-6 justify-center">
              {/* Email */}
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium">Email</h4>
                  <a href="mailto:pavankumarpc14@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                    pavankumarpc14@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium">Phone</h4>
                  <a href="tel:+918431758599" className="text-muted-foreground hover:text-primary transition-colors">
                    +91 8431758599
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium">Location</h4>
                  <p className="text-muted-foreground">
                    Silk Board, Bengaluru
                  </p>
                </div>
              </div>
            </div>

            {/* Social Icons */}
            <div className="pt-8">
              <h4 className="font-medium mb-4">Connect With Me</h4>
              <div className="flex space-x-4">
                <a href="https://www.linkedin.com/in/pavankumarpc14/" target="_blank" rel="noreferrer" className="hover:text-primary transition-transform hover:-translate-y-1">
                  <Linkedin />
                </a>
                <a href="#" target="_blank" rel="noreferrer" className="hover:text-primary transition-transform hover:-translate-y-1">
                  <Instagram />
                </a>
                <a href="https://www.facebook.com/profile.php?id=100024905206336" target="_blank" rel="noreferrer" className="hover:text-primary transition-transform hover:-translate-y-1">
                  <Facebook />
                </a>
                <a href="https://leetcode.com/u/pavansait/" target="_blank" rel="noreferrer" className="hover:text-primary transition-transform hover:-translate-y-1">
                  <Code2Icon />
                </a>
              </div>
            </div>
          </div>

          {/* --- RIGHT SIDE: Contact Form --- */}
          <div className="bg-card p-8 rounded-lg shadow-xl border border-border">
            <h3 className="text-2xl font-semibold mb-6">Send a Message</h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">Your Name</label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                  placeholder="Pavan Kumar"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">Your Email</label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                  placeholder="pavan@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">Your Message</label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-2 rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary resize-y min-h-[100px] transition-all"
                  placeholder="Hello, I'd like to talk about..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={cn(
                  "cosmic-button w-full flex items-center justify-center gap-2",
                  isSubmitting && "opacity-70 cursor-not-allowed"
                )}
              >
                {isSubmitting ? (
                  <>
                    Sending... <Loader2 className="animate-spin" size={16} />
                  </>
                ) : (
                  <>
                    Send Message <Send size={16} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* --- SUCCESS NOTIFICATION (TOAST) --- */}
      {/* Fixed to bottom right */}
      <div 
        className={cn(
          "fixed bottom-5 right-5 z-50 transform transition-all duration-500 ease-in-out",
          showToast ? "translate-x-0 opacity-100" : "translate-x-20 opacity-0 pointer-events-none"
        )}
      >
        <div className="bg-background border border-primary/50 text-foreground px-6 py-4 rounded-lg shadow-2xl flex items-center gap-4">
          <div className="bg-green-500/10 p-2 rounded-full">
            <CheckCircle className="text-green-500 h-6 w-6" />
          </div>
          <div>
            <h4 className="font-bold text-sm">Message Sent!</h4>
            <p className="text-xs text-muted-foreground">I will get back to you soon.</p>
          </div>
          {/* Close button X */}
          <button onClick={() => setShowToast(false)} className="ml-2 text-muted-foreground hover:text-foreground">
             &times;
          </button>
        </div>
      </div>

    </section>
  );
};