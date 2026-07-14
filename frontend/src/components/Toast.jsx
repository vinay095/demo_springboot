import { useState, useEffect, useCallback } from "react";
import "../styles/toast.css";

let listeners = [];
let toastId = 0;

function emitToast(message, type = "success") {
	const id = ++toastId;
	listeners.forEach((fn) => fn({ id, message, type }));
}

export function toast(message)      { emitToast(message, "success"); }
export function toastError(message) { emitToast(message, "error"); }

export function ToastContainer() {
	const [toasts, setToasts] = useState([]);

	const addToast = useCallback((t) => {
		setToasts((prev) => [...prev, t]);
		setTimeout(() => {
		setToasts((prev) => prev.filter((x) => x.id !== t.id));
		}, 3500);
	}, []);

	useEffect(() => {
		listeners.push(addToast);
		return () => { listeners = listeners.filter((fn) => fn !== addToast); };
	}, [addToast]);

	return (
		<div className="toast-container" aria-live="polite">
		{toasts.map((t) => (
			<div key={t.id} className={`toast toast--${t.type}`}>
			<span className="toast-icon">{t.type === "success" ? "✓" : "✕"}</span>
			<span className="toast-message">{t.message}</span>
			</div>
		))}
		</div>
	);
}
