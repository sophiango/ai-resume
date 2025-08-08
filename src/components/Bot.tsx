import * as React from "react";
import ChatBot from "react-chatbotify";

interface Params {
    userInput: string;
    injectMessage: (message: string) => Promise<void>;
}

const answer_map = {
    "about": "Sophia brings a versatile tech stack including Python, Java, Node.js, React, and experience with both relational and non-relational databases like PostgreSQL, Cassandra, and Redis. \n" +
        "She is proficient in using Splunk and Grafana for observability and monitoring in production systems. Sophia values adaptability, problem-solving, collaboration, and mentorship/leadership, as highlighted in her testimonials. \n" +
        "She seeks opportunities that emphasize continuous learning, full-stack internal applications, combining automation with creativity, and applying AI/ML techniques to solve real-world problems. You can explore her portfolio for examples of her work and ask for testimonials to learn more about her impact.",
    "contact": "I'd be happy to connect you! You can reach her directly by sending an email to ngo_sophia@icloud.com.",
    "testimonial": "Sophia has been highly praised by her peers and managers for her exceptional contributions at Apple. \n" +
        "She is known for her fresh perspective, leadership in ephemeral Kubernetes deployments, automated testing, and debugging tools. \n" +
        "Sophia's ability to challenge others, elevate team performance, and bring creative solutions to complex tasks has made her a standout engineer. \n" +
        "Her reliability, attention to detail, strong communication, and collaborative skills have significantly improved processes, code quality, and release cycles. \n" +
        "She's described as dependable, innovative, and a natural leader who enhances team dynamics.",
    "milestone": "She began her academic journey in 2008 when she earned a BA in Psychology from Roger Williams University in Bristol, RI. While she enjoyed understanding human behavior, her passion for technology soon became evident. \n" +
        "In 2014, she had the opportunity to intern at Apple in Cupertino, CA, which was a pivotal experience. It was during this internship while pursuing an MS in Software Engineering at San Jose State University in San Jose, CA. She graduated in 2015.\n" +
        "After completing her master's, she returned to Apple in 2016, where she transitioned into a full-time role as a Software Engineer. \nWorking at Apple further honed her skills and deepened her expertise in tech. \n" +
        "Today, she’s proud to be part of the Vision Pro Group as a Senior Software Engineer, where she continues to grow and contribute to cutting-edge innovations.",
    "vpg": "Sophia joined after the Vision Pro launched to scale test infrastructure and ensure reliability, observability, and speed. \n" +
        "She plays a key role in preflight automation, ensuring that every build is vetted before reaching devices. \n" +
        "She built \"Rapid Deploy\", a self-serve system that automates tool deployments across labs. \n" +
        "Sophia also led the shift to virtual-first testing and collaborated on device compute migration, driving observability improvements with Grafana and streamlining operations. \n" +
        "This role is all about scaling operational excellence, automation, and monitoring.",
    "ds": "Sophia transitioned into a leadership role, guiding a hybrid team through a period of rapid change. \n" +
        "She shifted the team from reactive troubleshooting to proactive project-based execution, delivering over 10 projects in FY23. \n" +
        "She pioneered data-driven operations by building dashboards and apps, and contributed to hardware reliability, influencing budget decisions. \n" +
        "Her leadership saw the promotion of multiple engineers, including during a hiring freeze. This role reinforced her ability to lead through ambiguity while maintaining high technical standards and fostering growth.",
    "amp-dt": "As a senior IC, Sophia designed infrastructure tools and internal apps that empowered QA, support, and engineering teams. \n" +
        "Notable projects included Overdrive, a Kubernetes-based platform for testing service stack integrity, and Debugger, a web app for visualizing and triaging production data. She also developed Mercury Diagnostic and Mainstreet, a mentorship portal. \nThis role taught her how to connect technical solutions with user needs, scaling both systems and knowledge.",
    "ax": "Sophia worked on tools for Sound Recognition, an accessibility feature for hearing-impaired users, and helped integrate MFi hearing aid support into iOS, making Apple products more accessible to users with hearing needs.",
    "amp-music": "Sophia was an early contributor to Music Social's Friends feature, leading the development of key features like profiles, follow/block, and username suggestions. She followed strict TDD practices and built internal tools to improve team workflows. Sophia also created a web tool that helped pitch product ideas to executives, leading to the approval of new features.",
    "internship": "As a Software Engineer Intern at iCloud EDU (2015), Sophia built an outlier detection service using Java, Cassandra and supervised ML on Spark MLlib. She also worked at SGI (2014), migrating legacy databases from Sybase to PostgreSQL and documenting the migration process for broader use across the organization.",
    "tangerine": "Most recent, Sophia enjoys building and shipping Tangerine, which merges web development with chatbot creation, offering an engaging and dynamic platform for visitors. It was developed using TypeScript and Vite, and deployed on Vercel. The site features an interactive react-chatbotify chatbot, initially designed with a closed-domain approach, while she is expanding her knowledge by learning Rasa for advanced chatbot development and exploring generative chatbot technology through an online course."
}

const Bot: React.FC = () => {
    const new_question_duration = 1500
    const helpOptions: string[] = ["About", "Contact", "Experience", "Testimonials", "Milestones", "Nothing else"];
    const projectOptions: string[] = ["Personal project", "VPG Infra & Auto", "Device Services", "AX", "Apple Music", "AMP Data Engineering", "Internships"];

    const custom_flow = {
        start: {
            message:
                "Hello, I am Tangerine - Sophia's assistant 👋 Welcome to her website 😊 I can help you learn about Sophia. Which topic you want to start first:",
            options: helpOptions,
            path: "process_options",
        },
        prompt_again: {
            message: "What other thing you want to learn about her?",
            options: helpOptions,
            path: "process_options",
        },
        unknown_input: {
            message:
                "Sorry, I do not understand your message 😢! If you require further assistance, you may provide feedback to Sophia so she can train me to be more capable 😊",
            options: helpOptions,
            path: "process_options",
        },
        show_team_option: {
            message: `She has a diverse portfolio, which organization you interested in learning about`,
            options: projectOptions,
            path: "process_team_options",
        },
        process_team_options: {
            transition: {duration: 0},
            path: async (params: Params): Promise<string> => {
                let detail = "";

                switch (params.userInput) {
                    case "Personal project":
                        detail = answer_map["tangerine"]
                        break;
                    case "VPG Infra & Auto":
                        detail = answer_map["vpg"]
                        break;
                    case "Device Services":
                        detail = answer_map["ds"]
                        break;
                    case "AMP Data Engineering":
                        detail = answer_map["amp-dt"]
                        break;
                    case "Apple Music":
                        detail = answer_map["amp-music"]
                        break;
                    case "AX":
                        detail = answer_map["ax"]
                        break;
                    case "Internships":
                        detail = answer_map["internship"]
                        break;
                    default:
                        return "unknown_input";
                }
                await params.injectMessage(detail);
                return "ask_if_continue_team_selection";
            }
        },
        process_options: {
            transition: {duration: 0},
            path: async (params: Params): Promise<string> => {
                let answer = "";

                if (params.userInput === "Experience") {
                    return "select_team"
                }

                switch (params.userInput) {
                    case "About":
                        answer = answer_map["about"];
                        break;
                    case "Contact":
                        answer = answer_map["contact"];
                        break;
                    case "Testimonials":
                        answer = answer_map["testimonial"];
                        break;
                    case "Milestones":
                        answer = answer_map["milestone"];
                        break;
                    case "Nothing else":
                        return "end";
                    default:
                        return "unknown_input";
                }

                await params.injectMessage(answer);
                return "repeat";
            },
        },
        repeat: {
            transition: {duration: new_question_duration},
            path: "prompt_again",
        },
        select_team: {
            transition: {duration: 0},
            path: "show_team_option",
        },
        ask_if_continue_team_selection: {
            message: "Do you want to learn about her experience in another team?",
            options: ["Yes", "No"],
            chatDisabled: true,
            path: async (params: Params): Promise<string> => {
                if (params.userInput === "Yes") {
                    return "show_team_option"
                } else {
                    return "prompt_again"
                }
            }
        },
        end: {
            message: "Thank you for letting me assist you. I hope you found what you were looking for. Bye for now 👋",
            chatDisabled: true
        },
    };

    const custom_settings = {
        chatHistory: {
            storageKey: "tangerine_bot"
        },
        header: {
            title: "Sophia's assistant"
        },
        tooltip: {
            text: "Ask me about Sophia"
        }
    }

    const custom_styles = {
        headerStyle: {
            background: '#42b0c5',
            color: '#ffffff',
            padding: '10px'

        },
        chatWindowStyle: {
            backgroundColor: '#f2f2f2',
        },
    };

    return (
        <ChatBot
            styles={custom_styles}
            themes={[{id: "simple_blue"}]}
            settings={custom_settings}
            // @ts-ignore
            flow={custom_flow}
        />
    );
};

export default Bot;
