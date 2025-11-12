// client/src/pages/home-page/HomePage.tsx
import React from "react";
const OutlineHeadings: React.FC<{ heading: string }> = ({ heading }) => {
	return <h2 style={{ borderBottom: "2px solid black" }}>{heading}</h2>;
};

export { OutlineHeadings };
