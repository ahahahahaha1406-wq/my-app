
function Header(props: { title: string }) {
    return (
        <div>
            <h1 className="header">{props.title}</h1>
        </div>
    );
}

export default Header;
