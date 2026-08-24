import { useEffect, useRef, useState } from "react";

function LazySection({
    children,
    rootMargin = "300px 0px",
    fallback = null,
}) {
    const [visible, setVisible] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const element = ref.current;

        if (!element) return;

        if (!("IntersectionObserver" in window)) {
            setVisible(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            {
                rootMargin,
                threshold: 0.01,
            }
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, [rootMargin]);

    return (
        <div ref={ref}>
            {visible ? children : fallback}
        </div>
    );
}

export default LazySection;
