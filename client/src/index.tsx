// src/index.tsx

import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
const root = createRoot(document.getElementById("root")!);

class ErrorBoundary extends React.Component {
	constructor(props: any) {
		super(props);
		this.state = { error: null };
	}
	static getDerivedStateFromError(error: any) {
		return { error };
	}
	override componentDidCatch(error: any, info: any) {
		console.error("Error caught by boundary:", error, info);
	}
	override render() {
		if ((this.state as any).error) {
			return (
				<pre style={{ whiteSpace: "pre-wrap" }}>
					{(this.state as any).error.toString()}
				</pre>
			);
		}
		return (this.props as any).children;
	}
}

root.render(
	<ErrorBoundary>
		<StrictMode>
			<BrowserRouter>
				<App />
			</BrowserRouter>
		</StrictMode>
	</ErrorBoundary>
);
