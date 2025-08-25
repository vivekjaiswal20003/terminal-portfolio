export default function Contact() {
	const contacts = [
		{
			text: "Phone number",
			value: "7976953991",
			href: "tel:7976953991",
		},
		{
			text: "Email",
			value: "vickyguddu12@gmail.com",
			href: "vickyguddu12@gmail.com",
		},
	];
	return (
		<div className="w-11/12 mx-auto">
			{contacts.map(({ text, value, href }, index) => {
				return (
					<div className="flex items-center gap-8  mt-3" key={index}>
						<h1 className="text-yellow-200 w-40">{text}</h1>
						<a href={href} className="flex-1 underline text-blue-300 ">
							{value}
						</a>
					</div>
				);
			})}
		</div>
	);
}