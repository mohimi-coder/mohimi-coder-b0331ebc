
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import emailjs from '@emailjs/browser';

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
        title: "Message Sent Successfully!",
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
      color: "tech-blue"
    },
    {
      label: "Phone",
      value: "0619991511",
      link: "tel:0619991511",
      color: "tech-green"
    },
    {
      label: "LinkedIn",
      value: "mohamed-himi1",
      link: "https://linkedin.com/in/mohamed-himi1",
      color: "tech-purple"
    },
    {
      label: "GitHub",
      value: "mohimi-coder",
      link: "https://github.com/mohimi-coder",
      color: "tech-blue"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Get In <span className="gradient-text">Touch</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Ready to start your next project? Let's discuss how we can work together to bring your ideas to life.
        </p>
        
        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <Card className="tech-glow bg-card/50 backdrop-blur-sm border-border/50">
            <CardHeader>
              <CardTitle className="text-tech-blue">Send me a message</CardTitle>
              <CardDescription>
                Fill out the form below and I'll get back to you as soon as possible.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Input
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    disabled={isLoading}
                    className="bg-background/50 border-border/50 focus:border-tech-blue"
                  />
                </div>
                <div>
                  <Input
                    name="email"
                    type="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    disabled={isLoading}
                    className="bg-background/50 border-border/50 focus:border-tech-blue"
                  />
                </div>
                <div>
                  <Textarea
                    name="message"
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    disabled={isLoading}
                    rows={5}
                    className="bg-background/50 border-border/50 focus:border-tech-blue resize-none"
                  />
                </div>
                <Button 
                  type="submit" 
                  disabled={isLoading}
                  className="w-full bg-tech-blue hover:bg-tech-blue/80 text-background font-semibold py-3"
                >
                  {isLoading ? 'Sending...' : 'Send Message'}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-6">
            <Card className="tech-glow bg-card/50 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle className="text-tech-green">Contact Information</CardTitle>
                <CardDescription>
                  Feel free to reach out through any of these channels.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {contactInfo.map((info) => (
                  <div key={info.label} className="flex items-center justify-between p-3 rounded-lg border border-border/30 hover:border-border/60 transition-colors">
                    <div>
                      <div className="text-sm text-muted-foreground">{info.label}</div>
                      <div className={`text-${info.color} font-medium`}>{info.value}</div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => window.open(info.link, '_blank')}
                      className={`text-${info.color} hover:bg-${info.color}/10`}
                    >
                      Connect
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="tech-glow bg-card/50 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle className="text-tech-purple">Let's Build Something Amazing</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Whether you have a project in mind or just want to chat about technology, 
                  I'm always excited to connect with fellow developers and potential collaborators.
                </p>
                <div className="flex space-x-4">
                  <Button 
                    variant="outline" 
                    className="border-tech-green text-tech-green hover:bg-tech-green hover:text-background"
                    onClick={() => window.open('https://linkedin.com/in/mohamed-himi1', '_blank')}
                  >
                    LinkedIn
                  </Button>
                  <Button 
                    variant="outline" 
                    className="border-tech-blue text-tech-blue hover:bg-tech-blue hover:text-background"
                    onClick={() => window.open('https://github.com/mohimi-coder', '_blank')}
                  >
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
