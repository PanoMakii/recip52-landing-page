import "./HowItWorks.css";
import SectionTitle from "../../ui/SectionTitle/SectionTitle";
import LiquidGlass from "../LiquidGlass/LiquidGlass";
import { motion } from "framer-motion";
import {
    Camera,
    Sparkles,
    Globe,
    ChartColumn,
    Target,
    Watch,
} from "lucide-react";

import PhonePlaceholderTrack from "../../assets/PhonePlaceholder/PhonePlaceholderTrack";
import PhonePlaceholderPlan from "../../assets/PhonePlaceholder/PhonePlaceholderPlan";
import PhonePlaceholderDiscover from "../../assets/PhonePlaceholder/PhonePlaceholderDiscover";
import PhonePlaceholderInsights from "../../assets/PhonePlaceholder/PhonePlaceholderInsights";
import PhonePlaceholderGoals from "../../assets/PhonePlaceholder/PhonePlaceholderGoals";
import PhonePlaceholderWearable from "../../assets/PhonePlaceholder/PhonePlaceholderWearable";

const steps = [
    {
        number: "01",
        icon: Target,
        title: "Tell Recip52 About You",
        description:
            "Start with your goals, dietary preferences, household size, and the way you like to eat. Recip52 learns what works for your life before creating your plan.",
        Phone: PhonePlaceholderGoals,
    },
    {
        number: "02",
        icon: Sparkles,
        title: "Get Your Personal Plan",
        description:
            "Let Recip52 turn your preferences into a balanced meal plan built around your goals, schedule, and the people you cook for.",
        Phone: PhonePlaceholderPlan,
    },
    {
        number: "03",
        icon: Globe,
        title: "Discover What to Cook",
        description:
            "Explore recipes from around the world and find meals that match your taste, nutrition targets, available ingredients, and time.",
        Phone: PhonePlaceholderDiscover,
    },
    {
        number: "04",
        icon: Camera,
        title: "Cook, Snap, and Track",
        description:
            "Prepare your meal, snap a photo or log it manually, and let Recip52 keep your calories, macros, and nutrients up to date.",
        Phone: PhonePlaceholderTrack,
    },
    {
        number: "05",
        icon: ChartColumn,
        title: "Understand Your Progress",
        description:
            "See how your nutrition is changing over time with simple insights into calories, protein, hydration, and the habits that matter most.",
        Phone: PhonePlaceholderInsights,
    },
    {
        number: "06",
        icon: Watch,
        title: "Keep Everything in Sync",
        description:
            "Connect your health and fitness devices so your activity and nutrition data work together and your progress stays up to date.",
        Phone: PhonePlaceholderWearable,
    },
];

function StepRow({ step, index }) {
    const isEven = index % 2 !== 0;
    const Icon = step.icon;
    const Phone = step.Phone;

    const textBlock = (
        <motion.div
            className="hiw-text-motion"
            initial={{
                opacity: 0,
                x: isEven ? 60 : -60,
            }}
            whileInView={{
                opacity: 1,
                x: 0,
            }}
            transition={{
                duration: 0.7,
                ease: "easeOut",
            }}
            viewport={{
                once: true,
                amount: 0.25,
            }}
        >
            <LiquidGlass className="hiw-text">
                <span className="hiw-step-number">
                    {step.number}
                </span>

                <div className="hiw-icon-wrap">
                    <Icon size={26} />
                </div>

                <h3>{step.title}</h3>

                <p>{step.description}</p>
            </LiquidGlass>
        </motion.div>
    );

    const phoneBlock = (
        <motion.div
            className="hiw-phone-wrap"
            initial={{
                opacity: 0,
                x: isEven ? -60 : 60,
            }}
            whileInView={{
                opacity: 1,
                x: 0,
            }}
            transition={{
                duration: 0.7,
                ease: "easeOut",
                delay: 0.1,
            }}
            viewport={{
                once: true,
                amount: 0.25,
            }}
        >
            <Phone />
        </motion.div>
    );

    return (
        <div
            className={`hiw-row ${
                isEven ? "hiw-row--reverse" : ""
            }`}
        >
            {textBlock}
            {phoneBlock}
        </div>
    );
}

function HowItWorks() {
    return (
        <section className="hiw section" id="how-it-works">
            <div className="container">
                <motion.div
                    initial={{
                        opacity: 0,
                        y: 35,
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}
                    transition={{
                        duration: 0.6,
                        ease: "easeOut",
                    }}
                    viewport={{
                        once: true,
                        amount: 0.25,
                    }}
                >
                    <SectionTitle
                        badge="HOW RECIP52 FITS INTO YOUR LIFE"
                        title={
                            <>
                                From Your Goals
                                <br />
                                <span>to Daily Progress.</span>
                            </>
                        }
                        subtitle="See how Recip52 turns a few simple inputs into a personalized routine — from deciding what to eat to understanding how you're doing."
                    />
                </motion.div>

                <div className="hiw-steps">
                    {steps.map((step, index) => (
                        <StepRow
                            key={step.number}
                            step={step}
                            index={index}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default HowItWorks;