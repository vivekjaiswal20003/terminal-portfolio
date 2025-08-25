export default function Resume() {
	return (
		<div className="w-11/12 mx-auto">
			<p className="text-lg mb-3">
				You can view or download my resume by clicking the link below.
			</p>
			<a
				href="/resume.pdf"
				target="_blank"
				rel="noreferrer"
				className="text-blue-300 underline"
			>
				Download Resume (PDF)
			</a>
            {/* <p className="mt-4 text-gray-500">Note: Please add your resume to the `public` folder and name it `resume.pdf`.</p> */}
		</div>
	);
}
