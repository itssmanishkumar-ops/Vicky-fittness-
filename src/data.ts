import { Program, Coach, Testimonial, FAQItem, Milestone, MembershipPlan } from './types';

export const HERO_BG = "https://lh3.googleusercontent.com/aida-public/AB6AXuAGiSnDPLZdr_6LUkZlq5-2BNtCF_5rqg8DvmTxzqe2PRw2hP2WFEZNC601e-ig09nE80C3jGVUW552dMSZI8ESD2NEeg29-QqOGfqSZLtwc-OVhswk7w7gR4u1rpbo0CYxHRSuieaq7f6xGB6nhLaO9D5udYt4nHIX1PVG1WLIi3gv3WHycE665alsemYB4VoB2wDWrUJcKIxfIsTwHvq_uj26qoDdR4gWikVSbn5xT_-R3rSYj3UTEX2eCJypDpSxU_zvMx7LGx84";
export const GENESIS_IMAGE = "https://lh3.googleusercontent.com/aida-public/AB6AXuDKhISlz1EVXIB7xdR5_Le6Qix-lJQB6KO8_qVBKPudVZferKJ3vzXVMSJkY_uMQYeJYQcXCDbfaWuKu1U_K-CIcplhuZqE48kZnm22UDvGU3TQQuRzZ9RVqhbez2uEjOGDv9SKhxn_yGCeqR3iQiuF7htx2oecJXvmLf8U-DZvabDB75UWD8s6phCUHlczsqaCJCPqD1NAP_JoggEXZVBGtvZdDIflE73E_qT61w2MJWnoH30afHRnflgTERh6B4nyX7ntIjdXVqW4";
export const FOUNDER_IMAGE = "https://lh3.googleusercontent.com/aida-public/AB6AXuDIzrK7SpRpP-pe4bZYUNWxCpCDHyM4J1RoAaI2FBRhjDZtuO1JxYVQe8BmCgO8GHvKYRQ0ng2j99OfiWgWv-EMCu0-O9JDhs7LpqEfp2IHRFSn9rdY41VllT46WJjd2mik9b9nUm1teA95bfPMYX5yd1Njey_hwIzW3ihbBQovIuXCdKlffzjOl0070SZU0CcRwdHCMBprZn4eubiLUyPWXzhisIKX_8MltPuuURIBTszX9VAB5Zg400evfU1jiinEJmNcxjqi_6Uj";
export const MAP_IMAGE = "https://lh3.googleusercontent.com/aida-public/AB6AXuDYuk9hyf5DZohPYCCr3pGpz-Yp4-XmE_lRtA9vQDX6juSL4jY7nipI_5bHAA48aA-Z8kCEIcn099TfS-stRG_FVQmcKAQglUyeizxP5fSiXCG4Uax4esPMcJChdfaapyfFrALI9oSSbTvP7zSvxk_891C6ICG_wVd6sP2islrP7O4JlUO6EVjkNSMGpH4QPbg3zIyggB_nkxcGyQjAI98PRhUFSMFm1gpZ_whKGddLXKS7Nx3kRmrS9k2NSk03DcgOi81ephoLdoht";
export const PROTOCOL_COACH_IMAGE = "https://lh3.googleusercontent.com/aida-public/AB6AXuBhGC9JGaw4aBJYprZJu70zE9rPvu7FAFiPP0ngrNYXwxGC5kQ-__CNO2WtusEyyS3MmsXuHkgG-uscE-0WUkFWb4ivYmBxVXSEmjxdoh3KSt6ClgDIixKfIsJ6hz0NJPWOLfeUFu4Ta4FpS1aw_j2yW7TC2URg3ll0_jlfOl4wy_n9rPVKp-9VugfxLlIlglpqAt1j7t_khTROHULm1aGKWIRpNA2lhW84Bepi7ym4UAaTl8RHuvvPyfzKscBfLZK4-kTBi5y4u07u";
export const PROTOCOL_SCIENCE_BG = "https://lh3.googleusercontent.com/aida-public/AB6AXuCPpK-uC6TV3P1uoeAgwjccPq6o9_jzh1us3TO7yci7bpPp-PQ7Q8M6IFObptJ2nAazOMq-kIJVmhtFPN7URuUgSkWV7o0fvpkX4avg-TvYPCB2dtyhcKbStd-A9eowQEqm4Vj8gKf3h8l0z_vK-kI7-7yvXWoC34Ka08LMOITcSMPggwkwmUrP5Ue44cnwTeDi9iprzuG_pxY9ao580TLnIztfVcMe0XgEh8ZgPlkOEJNsZWekycFNT8jBsywlwdrIZRbNp1liBfIA";
export const GALLERY_MAIN_BG = "https://lh3.googleusercontent.com/aida-public/AB6AXuCtMzrkQUqQrASGlp9wA5QkS-0gZA4zo8xyJy5g2QrSLC2gIwlY6M2EOlR5vHsDOpnRhvvFyN9Ph9Uj4VloOwWv1Jgqi50vzle8Is1qJsvSDY1dJDcEbQpFf9Qjh5X6Ebkntntu8UehCjZeiipr0LJEil1ClTZiQO6BOXff-fhvuEb0T9OlreYvyWLtOeAruSAwYgtkFPbQco1LOKJODPD2OSKjKeAfhY5lGQ2X-zuQg1Z4yb_4yo7Mp7AIAXgdWz6oLQ7u5H7PVkst";

export const PROGRAMS: Program[] = [
  {
    id: "weight-loss",
    title: "Weight Loss",
    description: "High-metabolic conditioning and precision nutrition aimed at rapid, sustainable fat oxidation.",
    category: "SESSIONS",
    icon: "mode_fan",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBhGC9JGaw4aBJYprZJu70zE9rPvu7FAFiPP0ngrNYXwxGC5kQ-__CNO2WtusEyyS3MmsXuHkgG-uscE-0WUkFWb4ivYmBxVXSEmjxdoh3KSt6ClgDIixKfIsJ6hz0NJPWOLfeUFu4Ta4FpS1aw_j2yW7TC2URg3ll0_jlfOl4wy_n9rPVKp-9VugfxLlIlglpqAt1j7t_khTROHULm1aGKWIRpNA2lhW84Bepi7ym4UAaTl8RHuvvPyfzKscBfLZK4-kTBi5y4u07u"
  },
  {
    id: "muscle-gain",
    title: "Muscle Gain",
    description: "Hypertrophy-focused training using mechanical tension and metabolic stress for maximum volume.",
    category: "THE STUDIO",
    icon: "fitness_center",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAUDQUJXQywD6nxBdTFI8C2kPSo6-5uIyCu3YKWEnkNkXDftuo7RO4GDCNZev9KaXWb5c_6qO7sNWJjyO9KCnt5jDqJ17Jdrhfw6oYVHfQY1g3C26UIagg0CGY1UhKhzwQEv08XIGFRDvhG1PwLiNRfwbb9PyIC5OI5j9T5aHeb_MaeFTY2XORcvObN7vOR_BYDRIxGFnlPvyzLkb1rVtgb6XqADSsfcA02in12YpgqC2yyy_bwUHsKwPa2W5HFQypDGuULu3Yza_DU"
  },
  {
    id: "strength-training",
    title: "Strength Training",
    description: "Pure power output focusing on the big three: squat, bench, and deadlift with RPE-based scaling.",
    category: "EQUIPMENT",
    icon: "exercise",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDx4mshICGfJl5tS5K_Is2qcund_JgaDw2wHw2XE8ZlcVhOkvf24bAPdrU0zSrYj0AzFtJAJ5tHD5I_4UPrigvYhlFSUtNqwp475SnDweEq9_iAJQ5uQNcBPBbjjYnGB0v5lgt3Qu8JNGieTEbNEfj-FGM5d4FHAGw_ZLZeIqLFVYt-tE0Kop__oORECMzgSwNGlyTUBch1rIXPOjhYLrKaP-wjGZX2V98-NVIE31R7vMRg7_ya0qHaHlcVUPxzzOzJBvcPTAKc-w-B"
  },
  {
    id: "functional-training",
    title: "Functional Training",
    description: "Mobility and explosive multi-planar movements designed for real-world athletic performance.",
    category: "SESSIONS",
    icon: "sprint",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDK1RfimHT8BKSv1g8UbFk_HF-CFDgQWVG618FibUT4KSdFNfrC7-8GqHbAVJwjOi6S8fDabHTA3CueUEUghWaz-WzSJ392LSYFDxlFk_USt9iSZA0IdUGaPBTw00VQEMN01GTlgf74mLblXC0kl4P2eePwZv002T4UBNzLU2LiSE4Bb2KClXok4wzzdzy2YxOsR2Mhu1WLRGjI6KDFbxOhC2AtgGCdNBnU1DHnZBeU0GOEtMsx6DSZ0GfW_OSNMFZs07hyL7Cx42yZ"
  },
  {
    id: "womens-fitness",
    title: "Women's Fitness",
    description: "Specialized biomechanical training focused on toning, core strength, and hormone-optimized programming.",
    category: "SESSIONS",
    icon: "self_improvement",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBGsTCSnYHHXbNR0ws1gY4aunW5rtCgo-XMfFT1lCf5DnhWat2ZBb1j5tjND2rWaHSiOqlLY17BoyY3XUA3RJ5H6LU4FC-n5tmcDpkfQid542nQAUDPzJnXSoRJLcJnSP_-yCsy9Y36wbZ7EDLtBh-qG1d1UGU3luIjvgpzP4Ev06lB681qb-HZpL0HS9aFwxUneChuvIHujjRe5zxXD-D086RO1ZzLMtuN0rFm2G8A1srUlj4TKvvHTL_MbLrNbuffoBlWKmNun8zr"
  },
  {
    id: "personal-training",
    title: "Personal Training",
    description: "Dedicated 1-on-1 coaching with customized periodization and daily accountability check-ins.",
    category: "SESSIONS",
    icon: "person",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDnfoIFuAZfrmmKtT5xldvrAsgBRycZqHZw-1tJR_EafjF87Wt7K0iA9RVThYhcUxYkC3ScLhGYD4vWs10Y5_I-CsjlyjLAZSB7PsSE7xrWwdxTlkcwQ0A8Y4W6XqQZS8JA1q0GJMiFPwkdETC-SC9RBLndERuWRz11iX-ap4-rxgXd8uwBZL_SA5BvOpQPqEmoA36aCePF1f0Lwjnw6odvL5CUxdL4mOGUOBj3brXXIwcKiipNQhSzVEprBrTN_czYv927kieCIPcF"
  }
];

export const COACHES: Coach[] = [
  {
    name: "Vicky 'The Engine'",
    role: "Founder & Head Coach",
    tagline: "Discipline is the only way to achieve elite status.",
    experience: "12+ Years Exp.",
    specialties: ["HYPERTROPHY", "ELITE PREP", "BIOMECHANICS"],
    bio: "IFBB Pro and biomechanics specialist dedicated to metabolic conditioning and elite performance architecture. Vicky brings years of specialized experience in strength conditioning.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAyVOOSNUF2eVrIDAMWdiZuwcLErm5bIpSmJ4e6JNAw5d23WWALNl5Gt11ikD_GexMlIoI4lJBHO-6j9VATHHsDEYt3rNTqAdknyU1rGgXs50Ybmv_3Ogfqp0tzz9Ng_MPnKap1o3BsU5tb0babAXTOKHqtcHylzcfFqZUTL5gtuaXOJtxL63bXb4Y0eZCWoe5_H0AXexfhyqFJ7AXeG1j1zR3TdhlseYU8x0jCoBix9zat2E6lqhKJpwudZhkPmCxNeobGVYVQr0Fl",
    iconSet: ["workspace_premium", "fitness_center"]
  },
  {
    name: "Marcus V.",
    role: "Strength Specialist",
    tagline: "Find the breaking point and push past it.",
    experience: "8+ Years Exp.",
    specialties: ["POWERLIFTING", "REHAB", "STRENGTH"],
    bio: "Expert in kinetic energy transfer and functional strength training for professional athletes and powerlifters. Specializes in barbell mechanics and compound scaling.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA0Tw_1bU6VdAaC6ErpIGkCEu1T-rkqvzQxhLbMGWDM1e0W05ngSazmR3wpD0palVxOJc4HGqsomEoKcicsHvL4enj6OrVh2bMr7Fn8ahYuHlbbxyX_CjJ41wIEVepDDh0c7IUOOKz4ISvwMkN1poNNwZ2KBqe_DVoxSxOSXZxvZfb6SIid74OuRErPPiZAwK_d7VRtYC3jfYF4niouLHj6d9f-pDy3K64qDup5KoW4qzS5M4TL7Ts63FS2yzsEdoYYX9yIJpZbSNRc",
    iconSet: ["military_tech"]
  },
  {
    name: "Sarah K. / Elena S.",
    role: "Nutrition Specialist",
    tagline: "Fuel the machine correctly for optimal performance.",
    experience: "6+ Years Exp.",
    specialties: ["FAT LOSS", "LIFESTYLE", "NUTRITION"],
    bio: "NASM certified nutrition coach specializing in body recomposition and sustainable lifestyle optimization. Aligns nutrition macros specifically to training cycles.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBvrJzAlfDDCOh_MeEVb1IarPJn5nkFx_xeZpJz6eywWPeEgVQAQ-OPXbpTd9VShTEtxWIUgV_PIq8XgE9BedQ3zWXGL3PcgIQ3E_n98Oi8UCwQKi3hh4EipyUSnlaXLf3W-BfUDamw008tQFcYtvvI2LPtJO87DKs4FOsVqnEZONSl75yCmPrvDK2vWBZkljSoqaqbST362p26xYCdm052mq34Rjr78lxTZdxzaWE0U0oud8xZWT6brRqy2txvJuGHpOOLBYOP4J60",
    iconSet: ["restaurant"]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Aryan Singh",
    role: "Legacy Member (2 Years)",
    quote: "Vicky Fitness isn't just a gym; it's a crucible. I came here looking for a change, but I found a whole new version of myself. The environment is unmatched in Motihari.",
    duration: "2 Years",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBPWE4Kpsz9khZ8xEgA9b4dzMTbCUg-IxqF0td_C5_dWcwGwHjRlwiTLBdus-6X4UkAP5bcRYmlHuQa5RulOeGJLT4BgJhT7pcL1IO_5lL13tqkQoPJzxacPSHjgDZp-fakePYvdNrlUOlutyQEg7uGpdRs39JD2p6wQONjQM4KU4ZIk8wkgCP3VK9OHob75FjEkRfU0pEM87K6Tqtk5Y50REsAbbwAO2q2wkJsqaedXVvjLrvwy489AJRpelvKSb2H4VpFEx4wCQB7"
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Do you offer personal training?",
    answer: "Yes, we specialize in elite 1-on-1 coaching designed to accelerate your results safely and effectively, customized specifically to your biomechanics."
  },
  {
    question: "How do I claim my free trial session?",
    answer: "Simply fill out the inquiry form inside our Memberships tab. Our team will contact you within 2 hours to schedule your complimentary assessment & trial session."
  },
  {
    question: "What are the personal training rates?",
    answer: "Personal training rates vary based on the frequency and expertise level of your assigned elite coach. Packages start from ₹5,000 per month."
  },
  {
    question: "Is there parking available?",
    answer: "Yes, we have dedicated secure parking for vehicles and motorcycles right in front of the Vicky Fitness Motihari headquarters."
  },
  {
    question: "What are the gym timings?",
    answer: "We open daily from 6:00 AM to 10:00 PM, giving you maximum flexibility to balance intense workouts with your busy modern schedule."
  },
  {
    question: "Do you offer couple or group discounts?",
    answer: "Yes, we offer exclusive Power Duo couples packages and special institutional/corporate discounts. Ask at the help desk."
  }
];

export const MILESTONES: Milestone[] = [
  {
    year: "2014",
    title: "The Inception",
    description: "Vicky Fitness opens its first modest location in Motihari with 5 machines and 1 grand vision."
  },
  {
    year: "2018",
    title: "Expansion Phase",
    description: "Moved to a larger facility, introducing international grade strength equipment and specialized coaching modules."
  },
  {
    year: "2024",
    title: "Elite Ecosystem",
    description: "Redefining the regional industry with digital transformation tracking and Motihari's first recovery suite."
  }
];

export const GALLERY_ITEMS = [
  {
    category: "THE STUDIO",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCtMzrkQUqQrASGlp9wA5QkS-0gZA4zo8xyJy5g2QrSLC2gIwlY6M2EOlR5vHsDOpnRhvvFyN9Ph9Uj4VloOwWv1Jgqi50vzle8Is1qJsvSDY1dJDcEbQpFf9Qjh5X6Ebkntntu8UehCjZeiipr0LJEil1ClTZiQO6BOXff-fhvuEb0T9OlreYvyWLtOeAruSAwYgtkFPbQco1LOKJODPD2OSKjKeAfhY5lGQ2X-zuQg1Z4yb_4yo7Mp7AIAXgdWz6oLQ7u5H7PVkst",
    title: "Infinite Training Ground"
  },
  {
    category: "EQUIPMENT",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDBtY-F5Duy13dEHIeP1qmpxqdUhVrAfw5WWvSQkVWz1xK5K5JLuPOH3dw9pNht7gEm1xllXFHKt7QzdqP27OWRzuj9mH9t0HjADjQlIPZBPfi2Kn6fAidGgTL0uuzwmD61v4oKIqKQHGTqXzpYTAzOoqRj_q_NQPZCD7pqa1QSERQX9v_RHLwoyZeFg85bO84_tk02w5FqsrVxU3vslHryqtemJ0XZ_NJMB9-SP9vl_JuM_--TQp9X68vuj72zXacd6o5tEJS71oQ0",
    title: "Power Barbell Station"
  },
  {
    category: "SESSIONS",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBGsTCSnYHHXbNR0ws1gY4aunW5rtCgo-XMfFT1lCf5DnhWat2ZBb1j5tjND2rWaHSiOqlLY17BoyY3XUA3RJ5H6LU4FC-n5tmcDpkfQid542nQAUDPzJnXSoRJLcJnSP_-yCsy9Y36wbZ7EDLtBh-qG1d1UGU3luIjvgpzP4Ev06lB681qb-HZpL0HS9aFwxUneChuvIHujjRe5zxXD-D086RO1ZzLMtuN0rFm2G8A1srUlj4TKvvHTL_MbLrNbuffoBlWKmNun8zr",
    title: "Intense Contours"
  },
  {
    category: "ATMOSPHERE",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD7_JeyH0oEzYVGFBjxfCdOHXUMAhXKss0b7cuLzqPf3VnnpWUGvMhKvz5b-4d9DLNUJxhQs6dCDLjyT8GwgU5xmx7p5YmTSPoFNrNcpSDm1SwQMrsTOyL-SvFI-CF9jvbQyXOpQNjO5AjOqDYY1nkh2PF0DaguXuMv1jo0wzFhljZ3boYG_E69anopPPGj7excVW8jpRkz3q8f4bHD-CLhxT9z8lUt_LRKPpRE9n6zwSK6VjOXePaJEnfn6mDFVAegtBXZhFgPqry7",
    title: "Grit Community cheering"
  },
  {
    category: "EQUIPMENT",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAeBHJOAbgc-yv5ejYcoS4IEJJ-foMOEwRNiMn3O70ZQk2IXcTQrts-R6Zn6BDoHypi3sZBrOAuGsobWIp5i2RZW5Hk3WWUTqGpemYrJtwDUCLZpt_h2j9CuLnOgwqud-Gz_RVdodEJopXJJG3Dj14VvBey3z3JPxnJ_t13BmcSswTnlkS8vRvmthRbsc18VsrkJ-dM1YPs9_yaeeHVnNLAMk22i4UMY6k3Vhk1OwaaX4PeQNvfTKyjYjhRYKIjXNA0uIUlyxXy9try",
    title: "Chalk and knurled steel"
  },
  {
    category: "ATMOSPHERE",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD55d13eQMv8UBC_TCgnsHJDKkNS3ZbNYgjAGnJKTexSIykQihutwgvvaCh25pyN77ReyQNGJcG1DkGmo5TV5UnKY29n10NPQ6u3U9GNGOWeaMr15vZzI51A55aCIIesU3C45bn-bqrrMPEJ0wy4daBYz5LGbNAPTuDgZOWYPyxFOr5FDMnGoBTu3bGuQmEJpH6HSEk0ySCXpoaodAJLP3rJP3y-5MhJZ4BbKMhjJnCAuNj7KtpB2esNlhiVL1HfhpRfLyjFj6Rgz90",
    title: "HIIT Pain barrier break"
  },
  {
    category: "THE STUDIO",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAM_D0MptAf9BXqjNMnCF_042kcHN-lXmRabQVpm7hH3p_vDOn8nk1PDZpvERh1k9PgJpxTOWTLXJHEmDwHeyVx-lhsR3iPDc568gSCMUx1rYHcqaePTXcnXboLiU3k4rhJdpqy4OomL8ZKZAZGXB9MLbJKhgE4bDo_9Mqz6I9u3ViKtHakJsKH9EMadWW6fGbnTmlRSwRAJx4rmED5gnCB-avMKAmvHn3socpgYDxC_M5jBmFQFfSOvW2lcAWyKbhFikxioPXwquSD",
    title: "Silent Night Guardians"
  }
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    name: "STANDARD",
    price: "₹1,499",
    period: "Mo",
    features: [
      "Gym Floor Access",
      "Locker Room Access",
      "Basic Training Plan",
      "No Personal Training",
      "No Nutrition Support"
    ],
    linkText: "Select Plan"
  },
  {
    name: "ELITE PERFORMANCE",
    price: "₹2,999",
    period: "Mo",
    features: [
      "All Gym Access",
      "Personal Locker",
      "Advanced Program Design",
      "2 PT Sessions / Month",
      "Monthly Nutrition Check"
    ],
    isPopular: true,
    linkText: "Start Dominating"
  },
  {
    name: "ANNUAL LEGACY",
    price: "₹14,999",
    period: "Year",
    features: [
      "VIP 24/7 Access",
      "Free Merchandise",
      "Weekly PT Sessions",
      "Unlimited Nutrition Support",
      "Legacy Member Events"
    ],
    linkText: "Select Plan"
  }
];

export const PREMIUM_FACILITIES = [
  {
    title: "Gym Floor",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD2Zi0_o2vnf5Ww96G7PPgF2-faZPOW-e5RBbi-aN494cS28gYuMZed1l_TkwsjSVy6E1aIJ767k_PXWq9zRylObEyM0mfEdwCbo9FCzexU_-kHp1hnhF6Y--AhfUt88X8Yif6OOLZSlCI_FBYWPHNExqW0DmEhgMEOhQtn87VmhJ2gmo6rFdsU6DnQ6-FgoZrHZfwDN7IUsxpThkv7Bzniy5hS5CEILhVA3DuPiSlJpE_stM5eaRwowEhcjBo8V8jJhEd596iVaiON"
  },
  {
    title: "Locker Rooms",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAGJfdKTRMZocrg4OZVYjNgEbBpsuBGRA6zI1W9e-A0k8z4VYxQUe5JlnFR8F9tgD6ZBDLopNpJMaazTiH08sWbQRlBtqzPoMeWZQB5MABOfON59pj8JRFx7vIK2sGx5s0-CGocsogOIJ-T-ex4w8E3hFkNcdGkirrQQ2RurytZxF7PoIlSnlLzIiZnch9xl5eNa8lbmmpZUaDtg9dPaYk_pYiJZMC2cvtjScCdPOw_ouHjQLRM9yIFWmtQXsiMKqO0R94LYvxlLm3g"
  },
  {
    title: "Cardio Zone",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDvgVPY32OAbZUXpL1MqO_Pu4zwO2JypL63-HsPoQI-1OaIafaKhoz4_N63YoCIBRDfiJazyZDZQ1hIw4frGx4_5v6mdIuVbWTcvX0xcgilNOZVANtCIGbopRrBsGnkB3P1FqCwn93yqtCRuHQOfbSKE_AhWajUEZ2hZOlv7-asn4qAeKK3eWA8TaVZUqZOcrAhIP15-8qrR5oi24327lV1Wax05aQx70g7qmgEGABqovMfnWSY4tP-M-xtBlhD4f4nWbtcDYKgaod6"
  },
  {
    title: "Recovery Area",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDvTkkzD5ThhfGKKjOpx0QMmzUQAx16O5vQ150-BfJ8ppamPWeo_6zeh7jYkO8jzHZ5Jmik67Elyz-xu2vpxQupAlVwaBP61L6vBrOq_OcxT17bmS2ftVWyWy9PefOpMGtbgtB_ZEVd6XZ_-rDFdajhNze7wQLNuOip523yRpqvrXRb9Gauc0vafV9JongJJ4IioG5JtIBFEG3o1C9tWgQAsYAKg7Iq3sBnNbZSMS85d_cF3X68P_KSfPZ2HUzYuKQRE9MH5FdpvXqP"
  }
];
