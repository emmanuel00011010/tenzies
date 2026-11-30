export default function Button(props) {
    return (
        <button className={props.held ? "held" : null}
                onClick={props.toggle}
        >
            {props.value}
            </button>
    )
}