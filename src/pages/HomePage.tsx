import HeroArchPoster from "@/components/sections/hero/HeroArchPoster";
import AboutArchCurve from "@/components/sections/about/AboutArchCurve";
import ServicesNightList from "@/components/sections/features/ServicesNightList";
import PricingFramedSlider from "@/components/sections/pricing/PricingFramedSlider";
import TestimonialPhotoQuote from "@/components/sections/testimonial/TestimonialPhotoQuote";
import FaqPlusAccordion from "@/components/sections/faq/FaqPlusAccordion";
import ContactPlumForm from "@/components/sections/contact/ContactPlumForm";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroArchPoster" data-webild-section-id="HeroArchPoster-1" data-section="hero" className="contents" data-scene>
        <HeroArchPoster
          title="Review Eats"
          script="Guide"
          labelLeft="Expert Dining"
          labelRight="Honest Ratings"
          marquee={[
            "Fine Dining",
            "Local Cafes",
            "Chef Tables",
            "Street Eats"
          ]}
          imageSrc="https://storage.googleapis.com/webild/users/user_3Nrgy9ICTuFv0EfbFn5kAm3PXPd/uploaded-1798017101238-3t1hckwf.jpg?_wi=1"
          imageAlt="Sesame-crusted tuna steak and side dishes at a seaside table in Malta"
          cta={{
            text: "Discover Eats",
            href: "#pricing"
          }}
          trailImages={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/sizzling-steak-dinner-presentation_23-2151950817.jpg?_wi=1",
              imageAlt: "sizzling steak"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/assortment-gourmet-mini-tarts-with-various-toppings_84443-87326.jpg?_wi=1",
              imageAlt: "gourmet mini tarts"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/baking-delicious-pizza-with-wood-fired-oven_23-2150134253.jpg?_wi=1",
              imageAlt: "wood-fired pizza"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-delicious-tacos-with-avocado_23-2152026865.jpg?_wi=1",
              imageAlt: "delicious tacos"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/fettuccine-pasta-with-black-truffle-slices-dark-marble-background_84443-94449.jpg?_wi=1",
              imageAlt: "truffle pasta"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/salmon-sushi_74190-2646.jpg?_wi=1",
              imageAlt: "salmon sushi"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/fried-meatball-with-topped-with-white-cheese-with-herbs_141793-1185.jpg?_wi=1",
              imageAlt: "gourmet meatball"
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutArchCurve" data-webild-section-id="AboutArchCurve-1" data-section="about">
        <AboutArchCurve
          title="Culinary Excellence"
          label="About Our Mission"
          placeTitle="REVIEW EATS"
          description="At ReviewEats, we believe every meal tells a story. Our team of food enthusiasts visits hidden gems and favorites, providing honest reviews so you dine with confidence."
          note="Honest expert reviews"
          italicText={
            <>
              In view that restaurants/cafeterias are mushrooming around Malta, this website provides a platform to objectively review websites on the basis of objective criteria and when applied, a score out of 100 is assigned. Thus, while providing a fair review, it also provides an opportunity to restaurant/cafeteria to improve on specific criteria where it scores low, in order to enhance its dining experience in a very competitive environment. So go ahead and send us an e-mail to{" "}
              <a href="mailto:audrintanti@live.com" className="underline hover:opacity-80">
                audrintanti@live.com
              </a>
              , indicating your interest to be reviewed by this mathematical and objective review!
            </>
          }
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/fried-meatball-with-topped-with-white-cheese-with-herbs_141793-1185.jpg?_wi=2",
              imageAlt: "fried meatball with topped with white cheese with herbs"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/sushi-set-philadelphia-california-hot-roll-with-ginger-cucumber-soy-sauce-plate_140725-11011.jpg",
              imageAlt: "sushi set philadelphia california and hot roll with ginger cucumber and soy sauce on plate"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="ServicesNightList" data-webild-section-id="ServicesNightList-1" data-section="services" data-scene>
        <ServicesNightList
          items={[
            {
              title: "Panoramic Fusion",
              description: "Panoramic culinary creations evaluated by expert food critics.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3Nrgy9ICTuFv0EfbFn5kAm3PXPd/uploaded-1798017101238-3t1hckwf.jpg?_wi=2",
              imageAlt: "Sesame-crusted tuna steak at a seaside restaurant in Malta"
            },
            {
              title: "Classic Steakhouse",
              description: "Prime cuts and aged steaks reviewed for tenderness and flavor.",
              imageSrc: "https://img.b2bpic.net/free-photo/sizzling-steak-dinner-presentation_23-2151950817.jpg?_wi=2",
              imageAlt: "sizzling steak on white plate"
            },
            {
              title: "French Patisserie",
              description: "Artisanal pastries and delicate tarts scored on texture and taste.",
              imageSrc: "https://img.b2bpic.net/free-photo/assortment-gourmet-mini-tarts-with-various-toppings_84443-87326.jpg?_wi=2",
              imageAlt: "gourmet mini tarts with toppings"
            },
            {
              title: "Artisan Pizzeria",
              description: "Wood-fired sourdough pizzas judged on crust and topping balance.",
              imageSrc: "https://img.b2bpic.net/free-photo/baking-delicious-pizza-with-wood-fired-oven_23-2150134253.jpg?_wi=2",
              imageAlt: "pizza baking in wood oven"
            },
            {
              title: "Authentic Tacos",
              description: "Street-style tacos assessed for salsa freshness and handmade tortillas.",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-delicious-tacos-with-avocado_23-2152026865.jpg?_wi=2",
              imageAlt: "beef tacos with avocado slices"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/close-up-male-chef-s-hand-holding-roasted-beef-dish-hand_23-2147863780.jpg"
          imageAlt="Close-up of male chef's hand holding roasted beef dish in hand"
          cta={{
            text: "View Top Places",
            href: "#pricing"
          }}
        />
      </div>

      <div id="pricing" data-webild-section="PricingFramedSlider" data-webild-section-id="PricingFramedSlider-1" data-section="pricing">
        <PricingFramedSlider
          title="Top Rated Spots"
          script="picks"
          items={[
            {
              name: "Gourmet Haven",
              price: "€€€",
              period: "per person",
              description: "A blend of rich flavors and modern style.",
              specs: [
                {
                  label: "Cuisine",
                  value: "Fine Dining"
                },
                {
                  label: "Rating",
                  value: "4.9 / 5.0"
                },
                {
                  label: "Atmosphere",
                  value: "Elegant"
                }
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/grilled-beef-steak-with-asparagus-roasted-vegetables_84443-94484.jpg",
              imageAlt: "Grilled Beef Steak with Asparagus and Roasted Vegetables",
              cta: {
                text: "Read review",
                href: "#testimonial"
              }
            },
            {
              name: "Pasta Dreams",
              price: "€€",
              period: "per person",
              description: "Authentic handmade pasta crafted with herbs.",
              specs: [
                {
                  label: "Cuisine",
                  value: "Italian"
                },
                {
                  label: "Rating",
                  value: "4.8 / 5.0"
                },
                {
                  label: "Atmosphere",
                  value: "Cozy Bistro"
                }
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/fettuccine-pasta-with-black-truffle-slices-dark-marble-background_84443-94449.jpg?_wi=2",
              imageAlt: "Fettuccine pasta with black truffle slices on a dark marble background",
              cta: {
                text: "Read review",
                href: "#testimonial"
              }
            },
            {
              name: "Sushi Artistry",
              price: "€€€",
              period: "per person",
              description: "Fresh sushi and raw seafood made by top chefs.",
              specs: [
                {
                  label: "Cuisine",
                  value: "Japanese"
                },
                {
                  label: "Rating",
                  value: "4.9 / 5.0"
                },
                {
                  label: "Atmosphere",
                  value: "Modern Bar"
                }
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/salmon-sushi_74190-2646.jpg?_wi=2",
              imageAlt: "Salmon sushi",
              cta: {
                text: "Read review",
                href: "#testimonial"
              }
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPhotoQuote" data-webild-section-id="TestimonialPhotoQuote-1" data-section="testimonial" data-scene>
        <TestimonialPhotoQuote
          items={[
            {
              quote: "ReviewEats transformed how I choose where to dine.",
              name: "Lauren Shaw",
              role: "Local Diner"
            },
            {
              quote: "The most honest reviews I've found online.",
              name: "Ethan Fletcher",
              role: "Food Enthusiast"
            },
            {
              quote: "I trust their ratings implicitly. Always spot-on.",
              name: "Olivia Carter",
              role: "Regular Customer"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/side-view-friends-eating-restaurant_23-2150491778.jpg"
          imageAlt="Side view friends eating at restaurant"
          ariaLabel="Loved by Food Lovers"
        />
      </div>

      <div id="faq-plus-accordion" data-webild-section="FaqPlusAccordion" data-webild-section-id="FaqPlusAccordion-1" data-section="faq-plus-accordion">
        <FaqPlusAccordion
          title="Frequently Asked Questions"
          script="Help Center"
          items={[
            {
              title: "How do you rate restaurants?",
              description: "We evaluate based on quality, service, ambiance, and price-to-value."
            },
            {
              title: "Can I suggest a place to review?",
              description: "Yes! Use our contact form to submit recommendations."
            },
            {
              title: "Are your reviews unbiased?",
              description: "Absolutely. We pay for our meals and maintain full independence."
            }
          ]}
          cta={{
            text: "Have More Questions?",
            href: "#contact-plum-form"
          }}
        />
      </div>

      <div id="contact-plum-form" data-webild-section="ContactPlumForm" data-webild-section-id="ContactPlumForm-1" data-section="contact-plum-form">
        <ContactPlumForm
          title="Get in Touch"
          script="Contact"
          options={[
            "Submit Recommendation",
            "Partner with Us",
            "General Inquiry"
          ]}
          submitText="Send Message"
          labels={{
            name: "Full Name",
            email: "Email Address",
            enquiry: "Topic",
            message: "Message",
            sending: "Sending...",
            sent: "Message Sent",
            error: "Error sending message, retry",
            thanks: "Thank you for contacting ReviewEats."
          }}
        />
      </div>
    </>
  );
}
