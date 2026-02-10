
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import emailjs from '@emailjs/browser';
import { Mail, Phone, Linkedin, Github, Send, MessageSquare, ExternalLink } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Send email using EmailJS
      const result = await emailjs.send(
        'service_0jllw3e', // Service ID
        'template_i8gd2ao', // Template ID
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_name: 'Mohamed Himi',
        },
        '7OGH_wml88Ad5cFMm' // Public Key
      );

      console.log('Email sent successfully:', result);
      
      toast({
        title: "Message Sent Successfully! ✨",
        description: "Thank you for your message. I'll get back to you soon!",
      });
      
      // Reset form
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Failed to send email:', error);
      
      toast({
        title: "Failed to send message",
        description: "Something went wrong. Please try again or contact me directly.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      label: "Email",
      value: "mhimi1337@gmail.com",
      link: "mailto:mhimi1337@gmail.com",
      color: "tech-blue",
      icon: Mail
    },
    {
      label: "Phone",
      value: "0619991511",
      link: "tel:0619991511",
      color: "tech-green",
      icon: Phone
    },
    {
      label: "LinkedIn",
      value: "mohamed-himi1",
      link: "https://linkedin.com/in/mohamed-himi1",
      color: "tech-purple",
      icon: Linkedin
    },
    {
      label: "GitHub",
      value: "mohimi-coder",
      link: "https://github.com/mohimi-coder",
      color: "tech-blue",
      icon: Github
    }
  ];

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-background via-secondary/10 to-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-tech-green/5 via-transparent to-transparent"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-block mb-4">
            <Badge variant="outline" className="text-tech-blue border-tech-blue/30 bg-tech-blue/10 px-4 py-1.5 text-sm font-semibold">
              <MessageSquare className="w-3 h-3 mr-2 inline" />
              Let's Connect
            </Badge>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-4 max-w-3xl mx-auto leading-relaxed">
            Ready to start your next project? Let's discuss how we can work together to bring your ideas to life.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <Card className="tech-glow bg-card/50 backdrop-blur-sm border-border/50 hover:border-tech-blue/30 transition-all duration-500 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <CardHeader className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-tech-blue/10 rounded-xl">
                  <Send className="w-6 h-6 text-tech-blue" />
                </div>
                <CardTitle className="text-2xl font-bold">Send me a message</CardTitle>
              </div>
              <CardDescription className="text-base">
                Fill out the form below and I'll get back to you as soon as possible.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground">Your Name</label>
                  <Input
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    disabled={isLoading}
                    className="bg-background/50 border-border/50 focus:border-tech-blue h-12 text-base"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground">Your Email</label>
                  <Input
                    name="email"
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    disabled={isLoading}
                    className="bg-background/50 border-border/50 focus:border-tech-blue h-12 text-base"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground">Your Message</label>
                  <Textarea
                    name="message"
                    placeholder="Tell me about your project..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                    disabled={isLoading}
                    rows={6}
                    className="bg-background/50 border-border/50 focus:border-tech-blue resize-none text-base"
                  />
                </div>
                <Button 
                  type="submit" 
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-tech-blue to-tech-purple hover:from-tech-blue/90 hover:to-tech-purple/90 text-white font-bold py-6 text-base shadow-xl hover:shadow-tech-blue/50 transition-all duration-500 hover:scale-105"
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-6 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <Card className="tech-glow bg-card/50 backdrop-blur-sm border-border/50 hover:border-tech-green/30 transition-all duration-500">
              <CardHeader className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-tech-green/10 rounded-xl">
                    <MessageSquare className="w-6 h-6 text-tech-green" />
                  </div>
                  <CardTitle className="text-2xl font-bold">Contact Information</CardTitle>
                </div>
                <CardDescription className="text-base">
                  Feel free to reach out through any of these channels.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {contactInfo.map((info) => (
                  <div 
                    key={info.label} 
                    className="group flex items-center justify-between p-4 rounded-xl border border-border/30 hover:border-tech-blue/30 bg-secondary/20 hover:bg-secondary/40 transition-all duration-300 hover:scale-105"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-3 bg-${info.color}/10 rounded-lg group-hover:bg-${info.color}/20 transition-colors duration-300`}>
                        <info.icon className={`w-5 h-5 text-${info.color}`} />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{info.label}</div>
                        <div className={`text-sm font-bold text-${info.color} mt-1`}>{info.value}</div>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => window.open(info.link, '_blank')}
                      className={`text-${info.color} hover:bg-${info.color}/10 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="tech-glow bg-card/50 backdrop-blur-sm border-border/50 hover:border-tech-purple/30 transition-all duration-500">
              <CardHeader>
                <CardTitle className="text-xl font-bold flex items-center gap-2">
                  <div className="p-2 bg-tech-purple/10 rounded-lg">
                    <MessageSquare className="w-5 h-5 text-tech-purple" />
                  </div>
                  Let's Build Something Amazing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Whether you have a project in mind or just want to chat about technology, 
                  I'm always excited to connect with fellow developers and potential collaborators.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Button 
                    variant="outline" 
                    className="border-2 border-tech-green text-tech-green hover:bg-tech-green hover:text-background font-semibold transition-all duration-300 hover:scale-105"
                    onClick={() => window.open('https://linkedin.com/in/mohamed-himi1', '_blank')}
                  >
                    <Linkedin className="w-4 h-4 mr-2" />
                    LinkedIn
                  </Button>
                  <Button 
                    variant="outline" 
                    className="border-2 border-tech-blue text-tech-blue hover:bg-tech-blue hover:text-background font-semibold transition-all duration-300 hover:scale-105"
                    onClick={() => window.open('https://github.com/mohimi-coder', '_blank')}
                  >
                    <Github className="w-4 h-4 mr-2" />
                    GitHub
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
