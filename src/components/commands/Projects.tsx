import { SiGithub } from "react-icons/si";

type Project = {
	name: string;
	description: string;
	githubUrl: string;
	liveUrl?: string;
};

const projects: Project[] = [
	{
		name: "Python fastapi backend project",
		description: "eccomerce backend written in python fastapi",
		githubUrl: "https://github.com/vivekjaiswal20003/cosmocloud-backend-challenge",
	//	liveUrl: "https://project-1.vivekjaiswal.me",
	},
	{
		name: "crud api using nodejs and postgress ",
		description: "crud api written with proper authentication and authorization in node js ",
		githubUrl: "https://github.com/vivekjaiswal20003/crud-api",
	//	liveUrl: "https://project-2.vivekjaiswal.me",
	},
    {
		name: "react and typescript project",
		description: "This project is built with react typescript and Tailwind CSS.",
		githubUrl: "https://github.com/vivekjaiswal20003/assignemnt",
	},
];

export default function Projects() {
	return (
		<div className="w-11/12 mx-auto">
			<h1 className="text-2xl text-yellow-200 mb-4">My Projects</h1>
			<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
				{projects.map((project, index) => (
					<div key={index} className="border border-gray-700 rounded-lg p-4">
						<h2 className="text-xl font-bold mb-2">{project.name}</h2>
						<p className="text-gray-400 mb-4">{project.description}</p>
						<div className="flex items-center gap-4">
							<a
								href={project.githubUrl}
								target="_blank"
								rel="noreferrer"
								className="flex items-center gap-2 text-blue-300 underline"
							>
								<SiGithub />
								GitHub
							</a>
							{/* {project.liveUrl && (
								<a
									href={project.liveUrl}
									target="_blank"
									rel="noreferrer"
									className="text-green-400 underline"
								>
									Live Demo
								</a>
							)} */}
						</div>
					</div>
				))}
			</div>
            {/* <p className="mt-4 text-gray-500">Note: These are placeholder projects. Please update them with your actual projects in `src/components/commands/Projects.tsx`.</p> */}
		</div>
	);
}
