// client/src/pages/home-page/HomePage.tsx
import React from "react";
import { OutlineHeadings } from "../../components/outline-headings/OutlineHeadings";
const HomePage: React.FC = () => {
	return (
		<div>
			<section>
				<OutlineHeadings heading="About Me" />
			</section>
			<section>
				<OutlineHeadings heading="Interesting bits and bobs" />
			</section>
			<section>
				<OutlineHeadings heading="Ramblings" />
			</section>
		</div>
	);
};

export default HomePage;
