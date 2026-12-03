function Close({ name, click }) {
    return (
        <svg onClick={click} className={name} xmlns="http://www.w3.org/2000/svg" width="3em" height="3em" viewBox="0 0 24 24">
            <path d="M0 0h24v24H0z" fill="none" />
            <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
                <path style={{ stroke: "var(--color-border)" }} d="M12 2C17.5228 2 22 6.4771 22 12C22 17.5228 17.5228 22 12 22C6.4771 22 2 17.5228 2 12C2 6.4771 6.4771 2 12 2Z" />
                <path style={{ stroke: "currentColor" }} d="M9 9L15 15M15 9L9 15" />
            </g>
        </svg>
    );
}

export default Close;