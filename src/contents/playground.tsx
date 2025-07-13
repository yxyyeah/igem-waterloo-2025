import CounterAnimation from "../components/CounterAnimation";
import FloatingTrail from "../components/floatingtrail/FloatingTrail";
import Typewriter from "../components/typewriter/Typewriter";
import TypewriterContainer from "../components/typewriter/TypewriterContainer";
import InteractiveUrinary from "../components/urinary/InteractiveUrinary";
import bacteriophage from "../../public/resource/bacteriophage.gif";

export function Playground() {
    return (
        <>
            <CounterAnimation max={4354352} durationSeconds={5} intervalMs={10} />
            <div className="bg-primary p-3 rounded w-75 text-wrap">
                <Typewriter
                text={`Clearly Define Your Project: Explain your project's goals, methodology, and expected outcomes in a clear and concise manner.
Show Your Progress: Regularly update your wiki with your team's progress, experiments, and results.
Engage Your Audience: Consider your global audience and use language that is accessible to everyone.
Human Practices & Safety: Thoroughly document your team's human practices activities and safety considerations.
Collaborate & Share: Highlight collaborations with other teams and institutions.
Have Fun and Learn! iGEM is a unique opportunity to learn, grow, and contribute to synthetic biology.`}
                speed={10}
                className="text-light fw-bold"
                />
            </div>

            <div className="w-25 bg-dark p-3 rounded mt-3">
                <InteractiveUrinary />
            </div>

            <FloatingTrail
            icon={<img src={bacteriophage} alt="bacteriophage" />}
            count={60}
            speed={100}
            size={50}
            gap={15}
            />
        </>
    );
}