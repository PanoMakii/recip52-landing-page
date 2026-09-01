import "./LiquidGlass.css";

function LiquidGlass({
    children,
    className = "",
    as: Component = "div",
}) {
    return (
        <Component
            className={`liquid-glass ${className}`}
        >
            <span
                className="liquid-glass__effect"
                aria-hidden="true"
            />

            <span className="liquid-glass__content">
                {children}
            </span>
        </Component>
    );
}

export default LiquidGlass;