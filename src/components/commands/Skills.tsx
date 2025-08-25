import ProgressBar from "../ProgressBar";
import {
	SiExpress,
	SiNodedotjs,
	SiReact,
	SiTailwindcss,
	SiTypescript,
} from "react-icons/si";

export default function Skills() {
	const listOfSkills = [
		{
			Icon: SiReact,
			//barWidth: "w-90%",
			width: "80%",
			percentageValue: "80%",
			text: "React",
		},
		{
			Icon: SiTailwindcss,
			//barWidth: "w-85%",
			width: "85%",
			percentageValue: "75%",
			text: "Tailwindcss",
		},
		{
			Icon: SiTypescript,
			//barWidth: "w-80%",
			width: "80%",
			percentageValue: "70%",
			text: "Typescript",
		},
		{
			Icon: SiExpress,
			//barWidth: "w-80%",
			width: "80%",
			percentageValue: "80%",
			text: "Express.js",
		},
		{
			Icon: SiNodedotjs,
			//barWidth: "w-85%",
			width: "85%",
			percentageValue: "85%",
			text: "Node.js",
		},
	];

	return (
		<div>
			{listOfSkills.map(({ Icon, width, percentageValue, text }, index) => {
				return (
					<ProgressBar
						Icon={Icon}
						barWidth={width}
						percentageValue={percentageValue}
						key={index}
						text={text}
					/>
				);
			})}
		</div>
	);
}
