import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TrustSignals = () => {
  const testimonials = [
  {
    id: 1,
    name: "Sarah Mitchell",
    role: "Fashion Enthusiast",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_159d2c8f8-1763294679735.png",
    avatarAlt: "Professional headshot of young woman with long brown hair wearing white blouse smiling warmly at camera",
    rating: 5,
    comment: "This app has completely changed how I shop online! I used to return 60% of my purchases, but now I know exactly what will look good before buying. The AI accuracy is incredible.",
    date: "December 15, 2025"
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Online Shopper",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_18177d561-1763301900808.png",
    avatarAlt: "Professional headshot of Asian man with short black hair wearing navy blue suit and white shirt with confident smile",
    rating: 5,
    comment: "As someone who hates shopping in stores, this is a game-changer. I can try on dozens of outfits in minutes from my couch. The fit predictions are spot-on every time.",
    date: "December 18, 2025"
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Busy Professional",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1a36548bd-1763296665300.png",
    avatarAlt: "Professional headshot of Hispanic woman with curly dark hair wearing elegant black blazer with warm professional smile",
    rating: 5,
    comment: "I save so much time and money now. No more guessing if something will fit or look good. The virtual try-on is so realistic, it's like having a personal fitting room at home.",
    date: "December 20, 2025"
  }];


  const certifications = [
  {
    id: 1,
    icon: "Shield",
    title: "SSL Encrypted",
    description: "Bank-level security"
  },
  {
    id: 2,
    icon: "Lock",
    title: "Privacy Certified",
    description: "GDPR compliant"
  },
  {
    id: 3,
    icon: "Award",
    title: "Industry Leader",
    description: "Top-rated AI fashion tech"
  },
  {
    id: 4,
    icon: "CheckCircle2",
    title: "Verified Results",
    description: "98% accuracy rate"
  }];


  return (
    <section className="bg-background py-12 md:py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-12 lg:mb-16">
          <div className="inline-flex items-center space-x-2 bg-success/10 rounded-full px-4 md:px-6 py-2 md:py-3 mb-4 md:mb-6">
            <Icon name="Heart" size={20} color="var(--color-success)" />
            <span className="text-xs md:text-sm font-medium text-success">
              Trusted by Thousands
            </span>
          </div>

          <h2 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-3 md:mb-4">
            What Our Users Say
          </h2>
          <p className="text-sm md:text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of satisfied shoppers who have transformed their online shopping experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12 md:mb-16 lg:mb-20">
          {testimonials?.map((testimonial) =>
          <div
            key={testimonial?.id}
            className="bg-card rounded-xl p-6 md:p-8 shadow-warm-md hover:shadow-warm-lg transition-all duration-base">

              <div className="flex items-center space-x-3 mb-4 md:mb-6">
                <Image
                src={testimonial?.avatar}
                alt={testimonial?.avatarAlt}
                className="w-12 h-12 md:w-14 md:h-14 rounded-full object-cover" />

                <div className="flex-1 min-w-0">
                  <h4 className="text-sm md:text-base font-heading font-semibold text-foreground truncate">
                    {testimonial?.name}
                  </h4>
                  <p className="text-xs md:text-sm text-muted-foreground truncate">
                    {testimonial?.role}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-1 mb-3 md:mb-4">
                {[...Array(testimonial?.rating)]?.map((_, index) =>
              <Icon
                key={index}
                name="Star"
                size={16}
                color="var(--color-accent)"
                className="fill-current" />

              )}
              </div>

              <p className="text-sm md:text-base text-card-foreground leading-relaxed mb-3 md:mb-4">
                "{testimonial?.comment}"
              </p>

              <p className="text-xs caption text-muted-foreground">
                {testimonial?.date}
              </p>
            </div>
          )}
        </div>

        <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-6 md:p-8 lg:p-12">
          <h3 className="text-xl md:text-2xl font-heading font-bold text-foreground text-center mb-6 md:mb-8 lg:mb-12">
            Your Security & Privacy Matter
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
            {certifications?.map((cert) =>
            <div
              key={cert?.id}
              className="bg-card rounded-lg p-4 md:p-6 text-center hover:shadow-warm-md transition-all duration-base">

                <div className="w-12 h-12 md:w-14 md:h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                  <Icon name={cert?.icon} size={24} color="var(--color-primary)" />
                </div>
                <h4 className="text-sm md:text-base font-heading font-semibold text-foreground mb-1 md:mb-2">
                  {cert?.title}
                </h4>
                <p className="text-xs md:text-sm text-muted-foreground">
                  {cert?.description}
                </p>
              </div>
            )}
          </div>

          <div className="mt-6 md:mt-8 lg:mt-12 text-center">
            <p className="text-xs md:text-sm text-muted-foreground max-w-3xl mx-auto">
              Your photos are processed securely using end-to-end encryption and are never stored on our servers. We are fully compliant with GDPR, CCPA, and international data protection regulations.
            </p>
          </div>
        </div>
      </div>
    </section>);

};

export default TrustSignals;