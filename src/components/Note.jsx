export function Note(props) {

    function submitDelete(id) {
        props.onDelete(props.id)
    }

    return (
        <div className="note">
            <h1>{props.title}</h1>
            <p>{props.content}</p>
            <button onClick={submitDelete}>DELETE</button>
        </div>
    )
}