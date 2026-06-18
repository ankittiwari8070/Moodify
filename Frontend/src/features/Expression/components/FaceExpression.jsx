import { useEffect, useRef, useState } from "react";
import { detect, init } from "../utils/utils";

const EXPRESSION_EMOJI = {
    happy: "\u{1F604}",
    sad: "\u{1F614}",
    surprised: "\u{1F632}",
    neutral: "\u{1F610}"
}

export default function FaceExpression({ onClick = () => { }, isLoading = false }) {
    const videoRef = useRef(null);
    const landmarkerRef = useRef(null);
    const streamRef = useRef(null);

    const [ expression, setExpression ] = useState("Detecting...");

    useEffect(() => {
        let disposed = false;
        let landmarker = null;
        let mediaStream = null;

        init({ landmarkerRef, videoRef, streamRef })
            .then(() => {
                landmarker = landmarkerRef.current;
                mediaStream = streamRef.current;

                if (disposed) {
                    landmarker?.close();
                    mediaStream?.getTracks().forEach((track) => track.stop());
                }
            })
            .catch(() => {
                setExpression("Camera unavailable");
            });

        return () => {
            disposed = true;
            landmarker?.close();
            mediaStream?.getTracks().forEach((track) => track.stop());
        };
    }, []);

    async function handleClick() {
        const detectedExpression = detect({ landmarkerRef, videoRef, setExpression })

        if (detectedExpression) {
            onClick(detectedExpression)
        }
    }

    const normalizedExpression = expression.toLowerCase();
    const displayExpression = normalizedExpression === "detecting..." ? "Ready" : expression;
    const emoji = EXPRESSION_EMOJI[ normalizedExpression ] || "\u{1F642}";

    return (
        <section className="expression-capture">
            <span className="expression-capture__eyebrow">Moodify</span>
            <h2>Expression Capture</h2>

            <div className="expression-capture__preview">
                <video
                    ref={videoRef}
                    className="expression-capture__video"
                    playsInline
                />
                <div className="expression-capture__result">
                    <span className="expression-capture__emoji" aria-hidden="true">{emoji}</span>
                    <span className="expression-capture__label">Mood detected</span>
                    <strong className="expression-capture__mood">{displayExpression}</strong>
                </div>
            </div>

            <button
                className="expression-capture__button"
                onClick={handleClick}
                type="button"
                disabled={isLoading}
            >
                {isLoading ? "Finding song..." : "Detect Again"}
            </button>
        </section>
    );
}
